import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";
import PREVIEWS from "./previews.json";

const app = new App({ name: "AI 娘主题切换台", version: "1.2.4" }, {});

const uiState = {
  payload: null,
  busy: false,
  toast: null,
  toastTimer: null,
  hostTheme: "dark",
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
  }, 2600);
}

function ingest(data) {
  if (!data || data.ok === false) {
    if (data?.error) showToast(`⚠️ ${data.error}`);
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
    showToast(`⚠️ 调用失败：${err?.message || err}`);
  } finally {
    uiState.busy = false;
    render();
  }
}

function render() {
  const root = document.getElementById("app");
  if (!root) return;
  const p = uiState.payload;
  if (!p) {
    root.innerHTML = `<div class="hero"><h1>✨ 正在连接 AI 娘主题切换台…</h1><p class="sub">正在读取 10 大角色系列与清晰度配置</p></div>`;
    return;
  }

  const st = p.state;
  const active = p.series.find((s) => s.id === st.activeSeriesId) || p.series[0];
  const dis = uiState.busy ? "disabled" : "";

  const cardsHtml = p.series
    .map((s) => {
      const isSel = s.id === st.activeSeriesId;
      const img = PREVIEWS[s.thumbKey] || "";
      return `
      <button class="card ${isSel ? "selected" : ""}" data-series="${esc(s.id)}" ${dis}>
        <img class="thumb" src="${img}" alt="${esc(s.shortName)}" />
        <span class="tag-chip">${esc(s.tag)}</span>
        ${isSel ? `<span class="active-chip">当前使用</span>` : ""}
        <div class="card-body">
          <div class="card-title">
            <span>${esc(s.shortName)}</span>
            <span class="swatches">
              <span class="sw" style="background:${esc(s.darkBg)}" title="深色底色"></span>
              <span class="sw" style="background:${esc(s.darkAccent)}" title="重点色"></span>
              <span class="sw" style="background:${esc(s.lightBg)}" title="浅色护眼底色"></span>
            </span>
          </div>
          <div class="card-desc">${esc(s.subtitle)}</div>
        </div>
      </button>`;
    })
    .join("");

  root.innerHTML = `
    <div class="hero">
      <div class="hero-top">
        <div class="title-row">
          <h1>✨ AI 娘全明星 · 一键主题切换台</h1>
          <span class="badge">v${esc(p.pluginVersion)} · 10 角色 4K</span>
        </div>
        <button class="pill" data-action="reset" ${dis} title="恢复 10 系列 20 套各自独立的预设">↺ 恢复 20 套独立预设</button>
      </div>
      <p class="sub">
        当前激活：<strong>${esc(active.label)}</strong> · 点击下方任意角色卡片即可<strong>免进设置实时换肤</strong>（左侧边栏与对话右上角 <code>+</code> 均可随时呼出本面板）。
      </p>
    </div>

    <div class="ctrl-bar">
      <div class="ctrl-row">
        <span class="ctrl-label">🔍 画面清晰度</span>
        <div class="seg">
          <button class="pill ${st.clarityTier === "pure" ? "active" : ""}" data-tier="pure" ${dis}>💎 原画直出 (0% 遮罩·最锐利)</button>
          <button class="pill ${st.clarityTier === "veil" ? "active" : ""}" data-tier="veil" ${dis}>✨ 清透高锐 (人物零雾感)</button>
          <button class="pill ${st.clarityTier === "read" ? "active" : ""}" data-tier="read" ${dis}>📖 护字增强</button>
        </div>
      </div>

      <div class="ctrl-row">
        <span class="ctrl-label">🌠 动态与流星</span>
        <div class="seg">
          <button class="pill ${st.meteors ? "active" : ""}" data-toggle="meteors" ${dis}>
            ${st.meteors ? "🌠 微流星：已开启" : "🌙 微流星：已关闭"}
          </button>
          <button class="pill ${st.auroraLive ? "active" : ""}" data-toggle="auroraLive" ${dis}>
            ${st.auroraLive ? "🌊 极光星湖：丝滑飘发 Live" : "🖼️ 极光星湖：4K 原画静态"}
          </button>
        </div>
      </div>

      <div class="ctrl-row">
        <span class="ctrl-label">⚡ 切换模式</span>
        <div class="seg">
          <button class="pill ${st.syncAllActive ? "active" : ""}" data-sync="true" ${dis}>⚡ 全局即时热切（当前任意本插件主题秒生效）</button>
          <button class="pill ${!st.syncAllActive ? "active" : ""}" data-sync="false" ${dis}>📌 仅更新「${esc(p.quickSlotLabel)}」</button>
        </div>
      </div>
    </div>

    <div class="grid">${cardsHtml}</div>

    <div class="tip">
      💡 <strong>使用与超清小贴士：</strong>① 若当前仍处于系统内置 <em>Default</em> 主题，首次请先在 <strong>Settings &gt; Appearance &gt; Preset</strong> 中选用任一本插件主题（推荐「<strong>${esc(p.quickSlotLabel)}</strong>」），此后在本面板点击任意角色卡片即可零延迟实时换肤。② 若在 <strong>Settings &gt; Appearance &gt; Contrast</strong> 开启了 <em>Strong（高对比度）</em>，AGY 会强制叠加 55% 纯色雾幕，建议保持默认对比度以获得原画级锐度。
    </div>

    ${uiState.toast ? `<div class="toast">${esc(uiState.toast)}</div>` : ""}
  `;

  root.querySelectorAll("[data-series]").forEach((btn) => {
    btn.addEventListener("click", () => {
      callTool("quick_apply_character", { seriesId: btn.getAttribute("data-series") });
    });
  });

  root.querySelectorAll("[data-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      callTool("update_clarity_fx", { clarityTier: btn.getAttribute("data-tier") });
    });
  });

  root.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-toggle");
      callTool("update_clarity_fx", { [k]: !st[k] });
    });
  });

  root.querySelectorAll("[data-sync]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-sync") === "true";
      callTool("update_clarity_fx", { syncAllActive: val });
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
      root.innerHTML = `<div class="hero"><h1>⚠️ 主题切换台连接异常</h1><p class="sub">${esc(err?.message || String(err))}</p></div>`;
    }
  }
})();
