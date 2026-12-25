import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";
import PREVIEWS from "./previews.json";

const app = new App({ name: "AI 娘主题切换", version: "1.7.1" }, {});

const uiState = {
  payload: null,
  busy: false,
  toast: null,
  toastTimer: null,
  hostTheme: "dark",
  previewMode: null, // null = follow hostTheme; "light" | "dark" = user override
  liveVeil: null, // live slider value during drag
  veilInFlight: false,
  pendingVeil: null,
  veilDebounceTimer: null,
};

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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

async function syncVeilSlider(targetPct, showDoneToast = false) {
  uiState.pendingVeil = targetPct;
  if (uiState.veilInFlight) return;
  uiState.veilInFlight = true;
  try {
    while (uiState.pendingVeil !== null) {
      const nextVal = uiState.pendingVeil;
      uiState.pendingVeil = null;
      if (uiState.payload?.state) {
        uiState.payload.state.veilPercent = nextVal;
      }
      const res = await app.callServerTool({
        name: "update_clarity_fx",
        arguments: { veilPercent: nextVal },
      });
      const sc = res?.structuredContent;
      if (sc && sc.ok !== false && uiState.pendingVeil === null) {
        uiState.payload = sc;
        if (showDoneToast && sc.toast) {
          showToast(sc.toast);
          render();
        }
      }
    }
  } catch (err) {
    showToast(`护字纱更新失败：${err?.message || err}`);
    render();
  } finally {
    uiState.veilInFlight = false;
  }
}

function resolvePreviewSrc(thumbKey, mode) {
  const bucket = PREVIEWS?.[mode] || PREVIEWS?.dark || PREVIEWS || {};
  return bucket[thumbKey] || PREVIEWS?.dark?.[thumbKey] || PREVIEWS?.[thumbKey] || "";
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

  const curVeil = Number(uiState.liveVeil ?? st.veilPercent ?? 0);
  const renderCard = (s) => {
    const isSel = s.id === st.activeSeriesId;
    const img = resolvePreviewSrc(s.thumbKey, effPreview);
    const bgSw = effPreview === "light" ? s.lightBg : s.darkBg;
    const acSw = effPreview === "light" ? s.lightAccent : s.darkAccent;
    const veilOverlay = isSel
      ? `<div id="active-thumb-veil" class="thumb-veil ${effPreview === "light" ? "is-light" : ""}" style="--veil-alpha:${(curVeil / 100).toFixed(2)}"><div class="thumb-veil-lines"><span></span><span></span><span></span></div></div>`
      : "";
    return `
      <button class="card ${isSel ? "selected" : ""}" data-series="${esc(s.id)}" ${dis}>
        <div class="thumb-wrap">
          <img class="thumb" src="${img}" alt="${esc(s.shortName)}" decoding="async" />
          ${veilOverlay}
          ${s.hasLive ? `<span class="live-pill">LIVE</span>` : ""}
          ${
            isSel
              ? `<span class="active-pill"><svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2.5 6.2 5 8.7 9.5 3.5"/></svg>当前</span>`
              : ""
          }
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
      </button>`;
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
        <div class="ctrl-group" title="仅在左侧文字阅读区叠加羽化衬底（0% 为原画直出；右侧壁纸人物区域始终 0% 零遮挡、绝不伤画质）">
          <span class="ctrl-caption">文字纱</span>
          <div class="slider-box">
            <input
              id="veil-slider"
              class="veil-range"
              type="range"
              min="0"
              max="100"
              step="5"
              value="${Number(uiState.liveVeil ?? st.veilPercent ?? 0)}"
              style="--pct:${Number(uiState.liveVeil ?? st.veilPercent ?? 0)}%"
              aria-label="左侧文字区护字底纱浓度"
            />
            <span id="veil-val" class="veil-val">${Number(uiState.liveVeil ?? st.veilPercent ?? 0)}%</span>
          </div>
        </div>

        <div class="ctrl-group">
          <span class="ctrl-caption">极光</span>
          <div class="seg" role="group" aria-label="极光星湖模式">
            <button class="${st.auroraLive ? "active" : ""}" data-aurora="true" ${dis} title="极光星湖使用 20fps 视频超分动态壁纸">动态</button>
            <button class="${!st.auroraLive ? "active" : ""}" data-aurora="false" ${dis} title="极光星湖使用 4K 静态原画壁纸">静态</button>
          </div>
        </div>

        <div class="ctrl-group">
          <span class="ctrl-caption">范围</span>
          <div class="seg" role="group" aria-label="切换范围">
            <button class="${st.syncAllActive ? "active" : ""}" data-sync="true" ${dis} title="点击卡片即刻热切当前正在使用的任意本插件主题">全局热切</button>
            <button class="${!st.syncAllActive ? "active" : ""}" data-sync="false" ${dis} title="仅更新快捷切换槽预设，保留 30 套独立角色预设">仅快捷槽</button>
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
      <span>点击任意卡片即时换肤。若当前为系统默认主题，首次请先在 Settings → Appearance → Preset 选用任一本插件主题。</span>
      <span>建议保持默认 Contrast（关闭 Strong 高对比雾幕）以展现最佳 4K 锐度。</span>
    </div>

    ${uiState.toast ? `<div class="toast">${esc(uiState.toast)}</div>` : ""}
  `;

  root.querySelectorAll("[data-series]").forEach((btn) => {
    btn.addEventListener("click", () => {
      callTool("quick_apply_character", { seriesId: btn.getAttribute("data-series") });
    });
  });

  const veilSlider = root.querySelector("#veil-slider");
  const veilValEl = root.querySelector("#veil-val");
  if (veilSlider && veilValEl) {
    veilSlider.addEventListener("input", () => {
      const v = Number(veilSlider.value);
      uiState.liveVeil = v;
      veilValEl.textContent = `${v}%`;
      veilSlider.style.setProperty("--pct", `${v}%`);
      const pvEl = root.querySelector("#active-thumb-veil");
      if (pvEl) pvEl.style.setProperty("--veil-alpha", (v / 100).toFixed(2));
      if (uiState.veilDebounceTimer) clearTimeout(uiState.veilDebounceTimer);
      uiState.veilDebounceTimer = setTimeout(() => {
        syncVeilSlider(v, false);
      }, 110);
    });
    veilSlider.addEventListener("change", () => {
      const v = Number(veilSlider.value);
      uiState.liveVeil = null;
      if (uiState.veilDebounceTimer) {
        clearTimeout(uiState.veilDebounceTimer);
        uiState.veilDebounceTimer = null;
      }
      syncVeilSlider(v, true);
    });
  }

  root.querySelectorAll("[data-aurora]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-aurora") === "true";
      if (val !== st.auroraLive) {
        callTool("update_clarity_fx", { auroraLive: val });
      }
    });
  });

  root.querySelectorAll("[data-sync]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-sync") === "true";
      if (val !== st.syncAllActive) {
        callTool("update_clarity_fx", { syncAllActive: val });
      }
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
}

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
