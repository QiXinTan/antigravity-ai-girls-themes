import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";
import { z } from "zod";
import PREVIEWS from "./previews.json";

const app = new App({ name: "AI 娘主题切换", version: "1.8.1" }, {});

const uiState = {
  payload: null,
  busy: false,
  toast: null,
  toastTimer: null,
  hostTheme: "dark",
  previewMode: null, // null = follow hostTheme; "light" | "dark" = user override
  liveWp: null,
  liveVeil: null,
  fxInFlight: false,
  pendingFx: null,
  wpTimer: null,
  veilTimer: null,
  lightbox: null, // { seriesId, mode, preferLive, hasLive, reqId, loading, zoomed, data, error }
  lightboxReqId: 0,
};

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtSize(bytes) {
  if (!bytes) return "";
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
}

function showToast(msg) {
  if (!msg) return;
  uiState.toast = msg;
  if (uiState.toastTimer) clearTimeout(uiState.toastTimer);
  uiState.toastTimer = setTimeout(() => {
    uiState.toast = null;
    render();
  }, 2400);
}

function ingest(data) {
  if (!data || data.ok === false) {
    if (data?.error) showToast(data.error);
    render();
    return;
  }
  uiState.payload = data;
  if (data.toast) showToast(data.toast);
  render();
}

async function callTool(name, args = {}) {
  if (uiState.busy) return;
  uiState.busy = true;
  render();
  try {
    const res = await app.callServerTool({ name, arguments: args });
    ingest(res?.structuredContent);
  } catch (err) {
    showToast(`调用失败：${err?.message || err}`);
  } finally {
    uiState.busy = false;
    render();
  }
}

async function syncFxSliders(patch, showDoneToast = false) {
  uiState.pendingFx = { ...(uiState.pendingFx || {}), ...patch };
  if (uiState.fxInFlight) return;
  uiState.fxInFlight = true;
  try {
    while (uiState.pendingFx !== null) {
      const nextPatch = uiState.pendingFx;
      uiState.pendingFx = null;
      if (uiState.payload?.state) {
        if (typeof nextPatch.wallpaperPercent === "number") {
          uiState.payload.state.wallpaperPercent = nextPatch.wallpaperPercent;
        }
        if (typeof nextPatch.veilPercent === "number") {
          uiState.payload.state.veilPercent = nextPatch.veilPercent;
        }
      }
      const res = await app.callServerTool({
        name: "update_clarity_fx",
        arguments: nextPatch,
      });
      const sc = res?.structuredContent;
      if (sc && sc.ok !== false && uiState.pendingFx === null) {
        uiState.payload = sc;
        if (showDoneToast && sc.toast) {
          showToast(sc.toast);
          render();
        }
      }
    }
  } catch (err) {
    showToast(`参数更新失败：${err?.message || err}`);
    render();
  } finally {
    uiState.fxInFlight = false;
  }
}

async function openOriginalLightbox(seriesId, mode, preferLive = false) {
  const reqId = ++uiState.lightboxReqId;
  const seriesMeta = uiState.payload?.series?.find((s) => s.id === seriesId);
  uiState.lightbox = {
    seriesId,
    mode,
    preferLive,
    hasLive: Boolean(seriesMeta?.hasLive),
    reqId,
    loading: true,
    zoomed: false,
    data: null,
    error: null,
  };
  render();
  try {
    const res = await app.callServerTool({
      name: "get_full_wallpaper",
      arguments: { seriesId, mode, preferLive },
    });
    const sc = res?.structuredContent;
    if (!uiState.lightbox || uiState.lightbox.reqId !== reqId) {
      return;
    }
    if (!sc || sc.ok === false) {
      uiState.lightbox.loading = false;
      uiState.lightbox.error = sc?.error || "加载 4K 原图失败";
    } else {
      uiState.lightbox.loading = false;
      uiState.lightbox.hasLive = Boolean(sc.hasLive);
      uiState.lightbox.data = sc;
    }
  } catch (err) {
    if (uiState.lightbox && uiState.lightbox.reqId === reqId) {
      uiState.lightbox.loading = false;
      uiState.lightbox.error = err?.message || String(err);
    }
  }
  if (uiState.lightbox && uiState.lightbox.reqId === reqId) {
    render();
  }
}

async function openFileInAuxPane(fileUri) {
  if (!fileUri) return;
  try {
    const result = await app.request(
      {
        method: "com.google.antigravity/toggle-aux-pane",
        params: { tabType: "fileView", uri: fileUri },
      },
      z.object({ isError: z.boolean().optional() }).passthrough()
    );
    if (result?.isError) {
      showToast("当前为全屏视图，请直接在灯箱点击画面 1:1 放大查看原图");
      render();
    } else {
      showToast("已在右侧边栏打开 4K 原图文件");
      render();
    }
  } catch {
    showToast("请直接点击画面 1:1 放大检视 4K 原图细节");
    render();
  }
}

function resolvePreviewSrc(thumbKey, mode) {
  const bucket = PREVIEWS?.[mode] || PREVIEWS?.dark || PREVIEWS || {};
  return bucket[thumbKey] || PREVIEWS?.dark?.[thumbKey] || PREVIEWS?.[thumbKey] || "";
}

function renderLightboxHtml(lb) {
  if (!lb) return "";
  const d = lb.data;
  const title = d?.label || "正在读取 4K 原图…";
  const dimText = d
    ? `${d.width} × ${d.height}${d.isLive ? " LIVE" : " 4K"} · ${fmtSize(d.bytes)}`
    : "读取中…";
  return `
    <div class="lb-backdrop" id="lb-backdrop" role="dialog" aria-modal="true" aria-label="4K 原图查看器">
      <div class="lb-bar">
        <div class="lb-meta">
          <span class="lb-title">${esc(title)}</span>
          <span class="lb-badge">${esc(dimText)}</span>
        </div>
        <div class="lb-actions">
          <button class="lb-btn ${lb.mode === "light" ? "active" : ""}" data-lb-mode="light">浅色原图</button>
          <button class="lb-btn ${lb.mode === "dark" ? "active" : ""}" data-lb-mode="dark">深色原图</button>
          ${
            lb.hasLive || d?.hasLive
              ? `<button class="lb-btn ${lb.preferLive ? "active" : ""}" data-lb-live="toggle">${lb.preferLive ? "切 4K 静图" : "看 Live 动图"}</button>`
              : ""
          }
          <button class="lb-btn ${lb.zoomed ? "active" : ""}" data-lb-zoom="toggle">${lb.zoomed ? "适应窗口" : "1:1 看细节"}</button>
          ${d?.fileUri ? `<button class="lb-btn" data-lb-file="${esc(d.fileUri)}">侧栏打开文件</button>` : ""}
          <button class="lb-btn primary" data-lb-apply="${esc(lb.seriesId)}" ${uiState.busy ? "disabled" : ""}>应用此主题</button>
          <button class="lb-btn" data-lb-close="1">关闭 (Esc)</button>
        </div>
      </div>
      <div class="lb-stage ${lb.zoomed ? "zoomed" : ""}" id="lb-stage">
        ${
          lb.loading
            ? `<div class="lb-loading">正在加载完整 4K 原图…</div>`
            : lb.error
              ? `<div class="lb-loading">${esc(lb.error)}</div>`
              : `<img class="lb-img" id="lb-img" src="${d.dataUrl}" alt="${esc(title)}" title="${lb.zoomed ? "点击还原适应窗口" : "点击 1:1 放大检视细节"}" />`
        }
      </div>
    </div>`;
}

function render() {
  const root = document.getElementById("app");
  if (!root) return;
  const p = uiState.payload;
  if (!p) {
    root.innerHTML = `
      <div class="topbar">
        <div class="brand">
          <h1>AI 娘主题</h1>
          <span class="current-status">正在连接切换服务…</span>
        </div>
      </div>`;
    return;
  }

  const st = p.state;
  const active = p.series.find((s) => s.id === st.activeSeriesId) || p.series[0];
  const dis = uiState.busy ? "disabled" : "";
  const effPreview = uiState.previewMode || uiState.hostTheme || "dark";
  const curWp = Number(uiState.liveWp ?? st.wallpaperPercent ?? 100);
  const curVeil = Number(uiState.liveVeil ?? st.veilPercent ?? 0);
  const wpFillPct = ((curWp - 20) / 80) * 100;

  const renderCard = (s) => {
    const isSel = s.id === st.activeSeriesId;
    const img = resolvePreviewSrc(s.thumbKey, effPreview);
    const bgSw = effPreview === "light" ? s.lightBg : s.darkBg;
    const acSw = effPreview === "light" ? s.lightAccent : s.darkAccent;
    const thumbStyle = isSel ? `style="opacity:${(curWp / 100).toFixed(2)}"` : "";
    const veilOverlay = isSel
      ? `<div id="active-thumb-veil" class="thumb-veil" style="--veil-alpha:${(curVeil / 100).toFixed(2)}"></div>`
      : "";
    return `
      <div class="card ${isSel ? "selected" : ""} ${uiState.busy ? "busy" : ""}" role="button" tabindex="0" data-series="${esc(s.id)}">
        <div class="thumb-wrap" style="--card-bg-base:${esc(bgSw)}">
          <img class="thumb" ${isSel ? 'id="active-thumb-img"' : ""} ${thumbStyle} src="${img}" alt="${esc(s.shortName)}" decoding="async" />
          ${veilOverlay}
          ${s.hasLive ? `<span class="live-pill">LIVE</span>` : ""}
          ${
            isSel
              ? `<span class="active-pill"><svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2.5 6.2 5 8.7 9.5 3.5"/></svg>当前</span>`
              : ""
          }
          <button type="button" class="orig-btn" data-view-orig="${esc(s.id)}" title="查看完整 4K 原图与 1:1 细节">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="10 2 14 2 14 6"/><polyline points="6 14 2 14 2 10"/><line x1="14" y1="2" x2="9.5" y2="6.5"/><line x1="2" y1="14" x2="6.5" y2="9.5"/></svg>
            原图
          </button>
        </div>
        <div class="card-body">
          <div class="card-title">
            <span class="card-name">${esc(s.shortName)}</span>
            <span class="swatches">
              <span class="sw" style="background:${esc(bgSw)}" title="背景主色"></span>
              <span class="sw" style="background:${esc(acSw)}" title="强调重点色"></span>
            </span>
          </div>
          <div class="card-desc">${esc(s.subtitle)}</div>
        </div>
      </div>`;
  };

  const chibiList = p.series.filter((s) => s.isChibi);
  const geminiList = p.series.filter((s) => !s.isChibi && (s.family === "gemini" || s.family === "aurora"));
  const deepseekList = p.series.filter((s) => !s.isChibi && s.family === "deepseek");
  const otherList = p.series.filter((s) => !s.isChibi && s.family !== "gemini" && s.family !== "aurora" && s.family !== "deepseek");

  const sectionsHtml = `
    <div class="sections">
      <div class="sec">
        <div class="sec-head"><span>Q 版萌团系列</span><span class="sec-count">${chibiList.length}</span><span class="sec-line"></span></div>
        <div class="grid-4">${chibiList.map(renderCard).join("")}</div>
      </div>
      <div class="sec">
        <div class="sec-head"><span>Gemini 猫娘系列</span><span class="sec-count">${geminiList.length}</span><span class="sec-line"></span></div>
        <div class="grid-3">${geminiList.map(renderCard).join("")}</div>
      </div>
      <div class="sec">
        <div class="sec-head"><span>DeepSeek 蓝鲸娘系列</span><span class="sec-count">${deepseekList.length}</span><span class="sec-line"></span></div>
        <div class="grid-3">${deepseekList.map(renderCard).join("")}</div>
      </div>
      <div class="sec">
        <div class="sec-head"><span>全明星旗舰系列</span><span class="sec-count">${otherList.length}</span><span class="sec-line"></span></div>
        <div class="grid-5">${otherList.map(renderCard).join("")}</div>
      </div>
    </div>`;

  root.innerHTML = `
    <div class="topbar">
      <div class="brand">
        <h1>AI 娘主题</h1>
        <span class="ver">v${esc(p.pluginVersion)}</span>
        <span class="current-status">当前：<strong>${esc(active.label)}</strong></span>
      </div>

      <div class="controls">
        <div class="ctrl-group" title="调节壁纸人物浓度（20%–100%，100% 为最鲜明 4K 效果；系统内置高对比度会额外淡化壁纸，建议在外观设置保持默认 Contrast）">
          <span class="ctrl-caption">壁纸</span>
          <div class="slider-box">
            <input
              id="wp-slider"
              class="range-input"
              type="range"
              min="20"
              max="100"
              step="5"
              value="${curWp}"
              style="--pct:${wpFillPct.toFixed(1)}%"
              aria-label="壁纸浓度"
            />
            <span id="wp-val" class="range-val">${curWp}%</span>
          </div>
        </div>

        <div class="ctrl-group" title="同色系平滑羽化阅读护字纱（0%–100%，无竖纹无色差，在文字重叠人物边缘时柔和护字）">
          <span class="ctrl-caption">文字纱</span>
          <div class="slider-box">
            <input
              id="veil-slider"
              class="range-input"
              type="range"
              min="0"
              max="100"
              step="5"
              value="${curVeil}"
              style="--pct:${curVeil}%"
              aria-label="文字护字纱浓度"
            />
            <span id="veil-val" class="range-val">${curVeil}%</span>
          </div>
        </div>

        <div class="ctrl-group">
          <span class="ctrl-caption">极光</span>
          <div class="seg" role="group" aria-label="极光星湖模式">
            <button class="${st.auroraLive ? "active" : ""}" data-aurora="true" ${dis}>动态</button>
            <button class="${!st.auroraLive ? "active" : ""}" data-aurora="false" ${dis}>静态</button>
          </div>
        </div>

        <div class="ctrl-group">
          <span class="ctrl-caption">范围</span>
          <div class="seg" role="group" aria-label="切换范围">
            <button class="${st.syncAllActive ? "active" : ""}" data-sync="true" ${dis}>全局热切</button>
            <button class="${!st.syncAllActive ? "active" : ""}" data-sync="false" ${dis}>仅快捷槽</button>
          </div>
        </div>

        <div class="ctrl-group">
          <span class="ctrl-caption">预览</span>
          <div class="seg" role="group" aria-label="预览明暗">
            <button class="${effPreview === "light" ? "active" : ""}" data-preview="light">浅色</button>
            <button class="${effPreview === "dark" ? "active" : ""}" data-preview="dark">深色</button>
          </div>
        </div>

        <button class="ghost-btn" data-action="reset" ${dis} title="将 01-15 共 30 套主题恢复为各自独立的角色预设">重置预设</button>
      </div>
    </div>

    ${sectionsHtml}

    <div class="footer-note">
      <span>点击卡片即时换肤，点击右下角「原图」可全屏检视 4K 完整原画（支持 1:1 放大）。</span>
      <span>若壁纸偏淡，请确保 Settings → Appearance → Contrast 保持默认（勿开启 Strong）。</span>
    </div>

    ${renderLightboxHtml(uiState.lightbox)}
    ${uiState.toast ? `<div class="toast">${esc(uiState.toast)}</div>` : ""}
  `;

  // Card apply clicks
  root.querySelectorAll("[data-series]").forEach((card) => {
    const activate = () => {
      if (uiState.busy) return;
      callTool("quick_apply_character", { seriesId: card.getAttribute("data-series") });
    };
    card.addEventListener("click", activate);
    card.addEventListener("keydown", (e) => {
      if (e.target && e.target.closest && e.target.closest("[data-view-orig]")) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  // View 4K original button clicks (stopPropagation so it doesn't switch theme!)
  root.querySelectorAll("[data-view-orig]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const sid = btn.getAttribute("data-view-orig");
      openOriginalLightbox(sid, effPreview, false);
    });
  });

  // Wallpaper prominence slider (20%–100%)
  const wpSlider = root.querySelector("#wp-slider");
  const wpValEl = root.querySelector("#wp-val");
  if (wpSlider && wpValEl) {
    wpSlider.addEventListener("input", () => {
      const v = Number(wpSlider.value);
      uiState.liveWp = v;
      if (uiState.payload?.state) uiState.payload.state.wallpaperPercent = v;
      wpValEl.textContent = `${v}%`;
      wpSlider.style.setProperty("--pct", `${(((v - 20) / 80) * 100).toFixed(1)}%`);
      const imgEl = root.querySelector("#active-thumb-img");
      if (imgEl) imgEl.style.opacity = (v / 100).toFixed(2);
      if (uiState.wpTimer) clearTimeout(uiState.wpTimer);
      uiState.wpTimer = setTimeout(() => {
        uiState.wpTimer = null;
        syncFxSliders({ wallpaperPercent: v }, false);
      }, 110);
    });
    wpSlider.addEventListener("change", () => {
      const v = Number(wpSlider.value);
      if (uiState.payload?.state) uiState.payload.state.wallpaperPercent = v;
      uiState.liveWp = null;
      if (uiState.wpTimer) { clearTimeout(uiState.wpTimer); uiState.wpTimer = null; }
      syncFxSliders({ wallpaperPercent: v }, true);
    });
  }

  // Uniform text-veil slider (0%–100%)
  const veilSlider = root.querySelector("#veil-slider");
  const veilValEl = root.querySelector("#veil-val");
  if (veilSlider && veilValEl) {
    veilSlider.addEventListener("input", () => {
      const v = Number(veilSlider.value);
      uiState.liveVeil = v;
      if (uiState.payload?.state) uiState.payload.state.veilPercent = v;
      veilValEl.textContent = `${v}%`;
      veilSlider.style.setProperty("--pct", `${v}%`);
      const pvEl = root.querySelector("#active-thumb-veil");
      if (pvEl) pvEl.style.setProperty("--veil-alpha", (v / 100).toFixed(2));
      if (uiState.veilTimer) clearTimeout(uiState.veilTimer);
      uiState.veilTimer = setTimeout(() => {
        uiState.veilTimer = null;
        syncFxSliders({ veilPercent: v }, false);
      }, 110);
    });
    veilSlider.addEventListener("change", () => {
      const v = Number(veilSlider.value);
      if (uiState.payload?.state) uiState.payload.state.veilPercent = v;
      uiState.liveVeil = null;
      if (uiState.veilTimer) { clearTimeout(uiState.veilTimer); uiState.veilTimer = null; }
      syncFxSliders({ veilPercent: v }, true);
    });
  }

  root.querySelectorAll("[data-aurora]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-aurora") === "true";
      if (val !== st.auroraLive) callTool("update_clarity_fx", { auroraLive: val });
    });
  });

  root.querySelectorAll("[data-sync]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-sync") === "true";
      if (val !== st.syncAllActive) callTool("update_clarity_fx", { syncAllActive: val });
    });
  });

  root.querySelectorAll("[data-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.previewMode = btn.getAttribute("data-preview");
      render();
    });
  });

  const resetBtn = root.querySelector('[data-action="reset"]');
  if (resetBtn) {
    resetBtn.addEventListener("click", () => callTool("reset_all_presets", {}));
  }

  // Lightbox bindings
  if (uiState.lightbox) {
    const closeLb = () => { uiState.lightbox = null; render(); };
    const bd = root.querySelector("#lb-backdrop");
    if (bd) {
      bd.addEventListener("click", (e) => {
        if (e.target === bd || e.target.id === "lb-stage") closeLb();
      });
    }
    const closeBtn = root.querySelector("[data-lb-close]");
    if (closeBtn) closeBtn.addEventListener("click", closeLb);

    root.querySelectorAll("[data-lb-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const m = btn.getAttribute("data-lb-mode");
        if (m !== uiState.lightbox.mode) {
          openOriginalLightbox(uiState.lightbox.seriesId, m, uiState.lightbox.preferLive);
        }
      });
    });

    const liveBtn = root.querySelector("[data-lb-live]");
    if (liveBtn) {
      liveBtn.addEventListener("click", () => {
        openOriginalLightbox(uiState.lightbox.seriesId, uiState.lightbox.mode, !uiState.lightbox.preferLive);
      });
    }

    const toggleZoom = () => {
      if (!uiState.lightbox) return;
      uiState.lightbox.zoomed = !uiState.lightbox.zoomed;
      render();
    };
    const zoomBtn = root.querySelector("[data-lb-zoom]");
    if (zoomBtn) zoomBtn.addEventListener("click", toggleZoom);
    const lbImg = root.querySelector("#lb-img");
    if (lbImg) lbImg.addEventListener("click", toggleZoom);

    const fileBtn = root.querySelector("[data-lb-file]");
    if (fileBtn) {
      fileBtn.addEventListener("click", () => openFileInAuxPane(fileBtn.getAttribute("data-lb-file")));
    }

    const applyBtn = root.querySelector("[data-lb-apply]");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        if (uiState.busy) return;
        const sid = applyBtn.getAttribute("data-lb-apply");
        uiState.lightbox = null;
        callTool("quick_apply_character", { seriesId: sid });
      });
    }
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && uiState.lightbox) {
    uiState.lightbox = null;
    render();
  }
});

app.ontoolinput = () => render();
app.ontoolresult = (res) => ingest(res?.structuredContent);
app.onhostcontextchanged = (ctx) => {
  if (ctx?.theme) {
    uiState.hostTheme = ctx.theme;
    document.documentElement.setAttribute("data-theme", ctx.theme);
    applyDocumentTheme(ctx.theme);
    if (!uiState.previewMode) render();
  }
  if (ctx?.styles?.variables) {
    applyHostStyleVariables(ctx.styles.variables);
  }
};

render();

(async () => {
  try {
    await app.connect();
    const ctx = app.getHostContext();
    if (ctx?.theme) {
      uiState.hostTheme = ctx.theme;
      document.documentElement.setAttribute("data-theme", ctx.theme);
      applyDocumentTheme(ctx.theme);
    }
    if (ctx?.styles?.variables) {
      applyHostStyleVariables(ctx.styles.variables);
    }
    if (!uiState.payload) {
      await callTool("get_switcher_state", {});
    }
  } catch (err) {
    const root = document.getElementById("app");
    if (root) {
      root.innerHTML = `<div class="topbar"><div class="brand"><h1>主题切换连接异常</h1><span class="current-status">${esc(err?.message || String(err))}</span></div></div>`;
    }
  }
})();
