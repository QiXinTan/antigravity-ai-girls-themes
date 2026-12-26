#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import CATALOG from "./catalog.json" with { type: "json" };

const PLUGIN_VERSION = "1.8.0";
const APP_URI = "ui://ai-girls-themes/switcher.html";
const APP_MIME = "text/html;profile=mcp-app";
const QUICK_SLOT_LABEL = "✨ AI 娘 · 快捷切换槽";
const LEGACY_SERIES_MAP = {
  "06-qwen-qianwen": "11-qwen-qianwen",
  "08-qwen-qianwen": "11-qwen-qianwen",
  "09-qwen-qianwen": "11-qwen-qianwen",
  "07-claude-literary": "12-claude-literary",
  "09-claude-literary": "12-claude-literary",
  "10-claude-literary": "12-claude-literary",
  "08-chatgpt-dragon": "13-chatgpt-dragon",
  "10-chatgpt-dragon": "13-chatgpt-dragon",
  "11-chatgpt-dragon": "13-chatgpt-dragon",
  "09-kimi-moonshot": "14-kimi-moonshot",
  "11-kimi-moonshot": "14-kimi-moonshot",
  "12-kimi-moonshot": "14-kimi-moonshot",
  "10-grok-horizon": "15-grok-horizon",
  "12-grok-horizon": "15-grok-horizon",
  "13-grok-horizon": "15-grok-horizon",
};

function resolveSelfDir() {
  if (typeof __dirname === "string" && __dirname.length > 0) return __dirname;
  return process.cwd();
}

function parseArg(prefix) {
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith(prefix)) {
      const v = arg.slice(prefix.length).trim();
      if (v) return path.resolve(v);
    }
  }
  return null;
}

function resolvePluginRoot() {
  const fromArg = parseArg("--plugin_root=");
  if (fromArg) return fromArg;
  let cur = resolveSelfDir();
  for (let i = 0; i < 5; i++) {
    if (fs.existsSync(path.join(cur, "plugin.json"))) return cur;
    const parent = path.dirname(cur);
    if (parent === cur) break;
    cur = parent;
  }
  return path.resolve(resolveSelfDir(), "../..");
}

const PLUGIN_ROOT = resolvePluginRoot();
const DATA_DIR = parseArg("--data_dir=") || path.join(PLUGIN_ROOT, "mcp-app", ".data");
const STATE_PATH = path.join(DATA_DIR, "switcher_state.json");
const SERIES = CATALOG.series;
const SERIES_IDS = SERIES.map((s) => s.id);

const DEFAULT_STATE = {
  activeSeriesId: "01-gemini-starsea",
  wallpaperPercent: 100, // 20..100 wallpaper opacity / prominence (100 = max vivid 4K!)
  veilPercent: 0, // 0..100 smooth band-free reading-column veil (0 = raw 4K straight out!)
  auroraLive: true,
  syncAllActive: true,
  updatedAt: null,
};

function normalizeVeilPercent(raw) {
  if (typeof raw?.veilPercent === "number" && Number.isFinite(raw.veilPercent)) {
    return Math.max(0, Math.min(100, Math.round(raw.veilPercent)));
  }
  if (raw?.clarityTier === "veil") return 35;
  if (raw?.clarityTier === "read") return 75;
  return 0;
}

function normalizeWallpaperPercent(raw) {
  if (typeof raw?.wallpaperPercent === "number" && Number.isFinite(raw.wallpaperPercent)) {
    return Math.max(20, Math.min(100, Math.round(raw.wallpaperPercent)));
  }
  return 100;
}

function loadState() {
  try {
    if (!fs.existsSync(STATE_PATH)) return { ...DEFAULT_STATE };
    const raw = JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
    const mappedId = LEGACY_SERIES_MAP[raw?.activeSeriesId] || raw?.activeSeriesId;
    return {
      activeSeriesId: SERIES_IDS.includes(mappedId) ? mappedId : DEFAULT_STATE.activeSeriesId,
      wallpaperPercent: normalizeWallpaperPercent(raw),
      veilPercent: normalizeVeilPercent(raw),
      auroraLive: typeof raw?.auroraLive === "boolean" ? raw.auroraLive : DEFAULT_STATE.auroraLive,
      syncAllActive: typeof raw?.syncAllActive === "boolean" ? raw.syncAllActive : DEFAULT_STATE.syncAllActive,
      updatedAt: raw?.updatedAt || null,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState(st) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const next = { ...st, updatedAt: new Date().toISOString() };
  const tmp = `${STATE_PATH}.tmp.${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(next, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, STATE_PATH);
  return next;
}

// Exact seeds.background colors per family — ZERO vertical stripes, ZERO uneven white jumps!
const VEIL_BG_COLORS = {
  gemini:   { dark: "#15172B", light: "#F4F2F4" },
  aurora:   { dark: "#131D33", light: "#EDF1F7" },
  deepseek: { dark: "#0E192E", light: "#EEF4FA" },
  qwen:     { dark: "#171938", light: "#F3F2F7" },
  claude:   { dark: "#201A17", light: "#F6F1E9" },
  gpt:      { dark: "#111F1C", light: "#EFF6F3" },
  kimi:     { dark: "#14192B", light: "#F2F4F8" },
  grok:     { dark: "#17161B", light: "#F5F3EC" },
};

function renderUniformVeilSvg(bgHex, veilPercent) {
  const t = Math.max(0.01, Math.min(1, veilPercent / 100));
  const s1 = (0.45 * t).toFixed(3);
  const s2 = (0.86 * t).toFixed(3);
  const s3 = (0.86 * t).toFixed(3);
  const s4 = (0.48 * t).toFixed(3);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" preserveAspectRatio="none">
  <defs>
    <linearGradient id="rv" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${bgHex}" stop-opacity="0" />
      <stop offset="14%" stop-color="${bgHex}" stop-opacity="${s1}" />
      <stop offset="28%" stop-color="${bgHex}" stop-opacity="${s2}" />
      <stop offset="72%" stop-color="${bgHex}" stop-opacity="${s3}" />
      <stop offset="88%" stop-color="${bgHex}" stop-opacity="${s4}" />
      <stop offset="100%" stop-color="${bgHex}" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="1200" height="900" fill="url(#rv)" />
</svg>\n`;
}

function writeTextAtomic(filePath, content) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = path.join(dir, `.tmp.${path.basename(filePath)}.${process.pid}`);
  fs.writeFileSync(tmp, content, "utf8");
  fs.renameSync(tmp, filePath);
}

function writeJsonAtomic(filePath, obj) {
  writeTextAtomic(filePath, JSON.stringify(obj, null, 2) + "\n");
}

function buildThemePayload(tid, label, mode, seriesEntry, state) {
  const mdata = seriesEntry[mode];
  const useLive = seriesEntry.hasLive ? state.auroraLive : true;
  const chatSrc = useLive ? mdata.chat : (mdata.staticAlt || mdata.chat);
  const wpPct = Math.max(20, Math.min(100, Math.round(Number(state.wallpaperPercent) || 100)));
  const wpOp = Number((wpPct / 100).toFixed(2));
  const wallpapers = {
    home: { src: mdata.home, rendering: "auto", opacity: wpOp },
    chat: { src: chatSrc, rendering: "auto", opacity: wpOp },
  };
  const vp = Math.max(0, Math.min(100, Math.round(Number(state.veilPercent) || 0)));
  if (vp > 0) {
    wallpapers.chatColumn = {
      src: `assets/overlays/read-${seriesEntry.family}-${mode}.svg`,
      rendering: "auto",
      opacity: Number((0.99 + vp * 0.0001).toFixed(4)),
    };
  }
  return {
    id: tid,
    label,
    mode,
    seeds: mdata.seeds,
    syntax: mdata.syntax,
    wallpapers,
  };
}

function applyStateToThemes(state) {
  const themesDir = path.join(PLUGIN_ROOT, "themes");
  const overlaysDir = path.join(PLUGIN_ROOT, "assets", "overlays");
  const chosen = SERIES.find((s) => s.id === state.activeSeriesId) || SERIES[0];
  const vp = Math.max(0, Math.min(100, Math.round(Number(state.veilPercent) || 0)));

  if (vp > 0) {
    for (const [fam, cols] of Object.entries(VEIL_BG_COLORS)) {
      for (const mode of ["dark", "light"]) {
        // Use the chosen series's exact background hex when syncing active family so ΔRGB === 0!
        const exactHex =
          state.syncAllActive && chosen.family === fam
            ? chosen[mode].seeds.background
            : cols[mode];
        const svgPath = path.join(overlaysDir, `read-${fam}-${mode}.svg`);
        writeTextAtomic(svgPath, renderUniformVeilSvg(exactHex, vp));
      }
    }
  }

  for (const mode of ["dark", "light"]) {
    const tid = `00-quick-switch-${mode}`;
    const obj = buildThemePayload(tid, QUICK_SLOT_LABEL, mode, chosen, state);
    writeJsonAtomic(path.join(themesDir, `${tid}.json`), obj);
  }

  for (const s of SERIES) {
    const targetSeries = state.syncAllActive ? chosen : s;
    for (const mode of ["dark", "light"]) {
      const tid = `${s.id}-${mode}`;
      const obj = buildThemePayload(tid, s.label, mode, targetSeries, state);
      writeJsonAtomic(path.join(themesDir, `${tid}.json`), obj);
    }
  }

  try {
    const manifestPath = path.join(PLUGIN_ROOT, "plugin.json");
    if (fs.existsSync(manifestPath)) {
      const rawManifest = fs.readFileSync(manifestPath, "utf8");
      const tmpManifest = `${manifestPath}.tmp.${process.pid}`;
      fs.writeFileSync(tmpManifest, rawManifest, "utf8");
      fs.renameSync(tmpManifest, manifestPath);
    }
  } catch {
    // ignore manifest touch error
  }
}

// Parse exact pixel dimensions from a WebP header (VP8X / VP8L / VP8) with zero external dependencies
function parseWebpDimensions(buf) {
  if (!buf || buf.length < 30 || buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") {
    return { width: 3840, height: 2160, animated: false };
  }
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X" && buf.length >= 30) {
    const flags = buf[20];
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height, animated: Boolean(flags & 0x02) };
  }
  if (chunk === "VP8 " && buf.length >= 30) {
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height, animated: false };
  }
  if (chunk === "VP8L" && buf.length >= 25) {
    const bits = buf.readUInt32LE(21);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return { width, height, animated: false };
  }
  return { width: 3840, height: 2160, animated: false };
}

function buildClientPayload(state) {
  return {
    ok: true,
    pluginVersion: PLUGIN_VERSION,
    quickSlotLabel: QUICK_SLOT_LABEL,
    state,
    series: SERIES.map((s) => ({
      id: s.id,
      thumbKey: s.thumbKey,
      label: s.label,
      shortName: s.shortName,
      tag: s.tag,
      subtitle: s.subtitle,
      family: s.family,
      isChibi: Boolean(s.isChibi),
      hasLive: Boolean(s.hasLive),
      darkAccent: s.dark.seeds.primary,
      darkBg: s.dark.seeds.background,
      lightAccent: s.light.seeds.primary,
      lightBg: s.light.seeds.background,
    })),
  };
}

function readAppHtml() {
  const p = process.env.AI_GIRLS_SWITCHER_HTML || path.join(PLUGIN_ROOT, "mcp-app", "dist", "app.html");
  if (!fs.existsSync(p)) {
    throw new Error(`找不到主题切换台 HTML: ${p}`);
  }
  return fs.readFileSync(p, "utf8");
}

const TOOLS = [
  {
    name: "open_theme_switcher",
    title: "AI 娘主题切换",
    description:
      "打开「AI 娘全明星 · 一键主题切换台」可视化面板（常驻于左侧主导航栏与右侧 + 面板），一键热切 15 款 AI 娘 4K 超分与 Q 版萌团主题、双滑轨无极调节壁纸浓度与均匀文字护字纱、并支持任意卡片一键查看 4K 原图与 1:1 细节放大。",
    inputSchema: {
      type: "object",
      properties: {
        seriesId: {
          type: "string",
          description: "可选：打开面板的同时立即切换到指定角色系列 ID",
          enum: SERIES_IDS,
        },
      },
      additionalProperties: false,
    },
    annotations: {
      title: "AI 娘主题切换",
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
      },
      "com.google.antigravity/ui": {
        entrypoints: [
          {
            type: "aux_pane",
            title: "AI 娘主题切换",
            hideFloatingComposer: true,
          },
          {
            type: "global",
            title: "AI 娘主题切换",
          },
        ],
      },
    },
  },
  {
    name: "get_switcher_state",
    title: "读取主题切换台状态",
    description: "供切换台前端读取当前激活的 AI 娘角色、壁纸浓度、文字护字纱与动效开关。",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    _meta: { ui: { visibility: ["app"] } },
  },
  {
    name: "get_full_wallpaper",
    title: "读取 4K 完整原图",
    description: "供切换台前端按需读取指定角色系列的 4K 完整原图（深色/浅色或 Live 动态原图），用于灯箱全屏与 1:1 细节检视。",
    inputSchema: {
      type: "object",
      properties: {
        seriesId: { type: "string", enum: SERIES_IDS },
        mode: { type: "string", enum: ["dark", "light"] },
        preferLive: { type: "boolean" },
      },
      required: ["seriesId"],
      additionalProperties: false,
    },
    _meta: { ui: { visibility: ["app"] } },
  },
  {
    name: "quick_apply_character",
    title: "一键切换 AI 娘主题",
    description: "供切换台前端一键热切到指定 AI 娘角色壁纸与全套毛玻璃目录栏/代码高亮配色。",
    inputSchema: {
      type: "object",
      properties: {
        seriesId: { type: "string", enum: SERIES_IDS },
        syncAllActive: { type: "boolean" },
      },
      required: ["seriesId"],
      additionalProperties: false,
    },
    _meta: { ui: { visibility: ["app"] } },
  },
  {
    name: "update_clarity_fx",
    title: "无极调节壁纸浓度、均匀文字纱与极光 Live 动效",
    description: "供切换台双滑轨无极调节壁纸浓度（20%-100%）与同色系均匀羽化文字纱（0%-100%），以及切换极光动态/4K静态模式。",
    inputSchema: {
      type: "object",
      properties: {
        wallpaperPercent: { type: "number", minimum: 20, maximum: 100 },
        veilPercent: { type: "number", minimum: 0, maximum: 100 },
        clarityTier: { type: "string", enum: ["pure", "veil", "read"] },
        auroraLive: { type: "boolean" },
        syncAllActive: { type: "boolean" },
      },
      additionalProperties: false,
    },
    _meta: { ui: { visibility: ["app"] } },
  },
  {
    name: "reset_all_presets",
    title: "恢复 30 套独立角色预设",
    description: "将 01-15 共 30 套深浅主题恢复为各自独立的角色立绘，仅保留「✨ AI 娘 · 快捷切换槽」作为单槽切换。",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    _meta: { ui: { visibility: ["app"] } },
  },
];

const server = new Server(
  { name: "ai-girls-theme-switcher", version: PLUGIN_VERSION },
  { capabilities: { tools: {}, resources: {} } }
);

server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: APP_URI,
      name: "AI 娘主题切换台",
      description: "15 大 AI 娘主题（含 4 款 Q 版萌团）一键热切、双滑轨调光与 4K 原图检视面板",
      mimeType: APP_MIME,
      _meta: {
        ui: { prefersBorder: false },
        "com.google.antigravity/ui": { appOrigin: "agy-mcp-app" },
      },
    },
  ],
}));

server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri !== APP_URI) {
    throw new Error(`未知 UI 资源: ${req.params.uri}`);
  }
  return {
    contents: [
      {
        uri: APP_URI,
        mimeType: APP_MIME,
        text: readAppHtml(),
        _meta: {
          ui: { prefersBorder: false },
          "com.google.antigravity/ui": { appOrigin: "agy-mcp-app" },
        },
      },
    ],
  };
});

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const { name, arguments: rawArgs } = req.params;
  const args = rawArgs && typeof rawArgs === "object" ? rawArgs : {};

  try {
    let st = loadState();

    if (name === "open_theme_switcher") {
      if (typeof args.seriesId === "string" && SERIES_IDS.includes(args.seriesId)) {
        st.activeSeriesId = args.seriesId;
        st = saveState(st);
        applyStateToThemes(st);
      }
      const chosen = SERIES.find((s) => s.id === st.activeSeriesId) || SERIES[0];
      const payload = buildClientPayload(st);
      return {
        content: [
          {
            type: "text",
            text: `已打开「AI 娘主题切换台」（v${PLUGIN_VERSION}）。当前角色：${chosen.label}；壁纸浓度：${st.wallpaperPercent}%；文字护字纱：${st.veilPercent}%；极光模式：${st.auroraLive ? "Live 动态" : "4K 静态"}。`,
          },
        ],
        structuredContent: payload,
      };
    }

    if (name === "get_switcher_state") {
      return {
        content: [{ type: "text", text: "ok" }],
        structuredContent: buildClientPayload(st),
      };
    }

    if (name === "get_full_wallpaper") {
      const target = SERIES.find((s) => s.id === args.seriesId);
      if (!target) throw new Error(`未知角色系列: ${args.seriesId}`);
      const mode = args.mode === "light" ? "light" : "dark";
      const mdata = target[mode];
      const useLive = Boolean(target.hasLive && args.preferLive);
      const relSrc = useLive ? mdata.chat : (mdata.staticAlt || mdata.home);
      const absPath = path.resolve(PLUGIN_ROOT, relSrc);
      if (!absPath.startsWith(PLUGIN_ROOT) || !fs.existsSync(absPath)) {
        throw new Error(`找不到原图文件: ${relSrc}`);
      }
      const buf = fs.readFileSync(absPath);
      const dim = parseWebpDimensions(buf);
      return {
        content: [{ type: "text", text: `${target.label} (${mode}, ${dim.width}x${dim.height})` }],
        structuredContent: {
          ok: true,
          seriesId: target.id,
          label: target.label,
          shortName: target.shortName,
          mode,
          hasLive: Boolean(target.hasLive),
          isLive: useLive,
          relSrc,
          fileUri: pathToFileURL(absPath).href,
          width: dim.width,
          height: dim.height,
          bytes: buf.length,
          dataUrl: `data:image/webp;base64,${buf.toString("base64")}`,
        },
      };
    }

    if (name === "quick_apply_character") {
      if (!SERIES_IDS.includes(args.seriesId)) {
        throw new Error(`未知角色系列: ${args.seriesId}`);
      }
      st.activeSeriesId = args.seriesId;
      if (typeof args.syncAllActive === "boolean") {
        st.syncAllActive = args.syncAllActive;
      }
      st = saveState(st);
      applyStateToThemes(st);
      const chosen = SERIES.find((s) => s.id === st.activeSeriesId) || SERIES[0];
      return {
        content: [{ type: "text", text: `已一键切换至 ${chosen.label}` }],
        structuredContent: {
          ...buildClientPayload(st),
          toast: st.syncAllActive
            ? `已切换至「${chosen.shortName}」`
            : `已更新快捷槽为「${chosen.shortName}」`,
        },
      };
    }

    if (name === "update_clarity_fx") {
      if (typeof args.wallpaperPercent === "number" && Number.isFinite(args.wallpaperPercent)) {
        st.wallpaperPercent = Math.max(20, Math.min(100, Math.round(args.wallpaperPercent)));
      }
      if (typeof args.veilPercent === "number" && Number.isFinite(args.veilPercent)) {
        st.veilPercent = Math.max(0, Math.min(100, Math.round(args.veilPercent)));
      } else if (["pure", "veil", "read"].includes(args.clarityTier)) {
        st.veilPercent = args.clarityTier === "pure" ? 0 : args.clarityTier === "veil" ? 35 : 75;
      }
      if (typeof args.auroraLive === "boolean") {
        st.auroraLive = args.auroraLive;
      }
      if (typeof args.syncAllActive === "boolean") {
        st.syncAllActive = args.syncAllActive;
      }
      st = saveState(st);
      applyStateToThemes(st);
      const veilTxt = st.veilPercent === 0 ? "0% 原画直出" : `${st.veilPercent}%`;
      return {
        content: [{ type: "text", text: `已更新壁纸 ${st.wallpaperPercent}% · 文字纱 ${veilTxt}` }],
        structuredContent: {
          ...buildClientPayload(st),
          toast: `壁纸 ${st.wallpaperPercent}% · 文字纱 ${veilTxt}`,
        },
      };
    }

    if (name === "reset_all_presets") {
      st.syncAllActive = false;
      st = saveState(st);
      applyStateToThemes(st);
      return {
        content: [{ type: "text", text: "已恢复 30 套独立角色预设" }],
        structuredContent: {
          ...buildClientPayload(st),
          toast: "已恢复 30 套独立角色预设",
        },
      };
    }

    throw new Error(`未知工具: ${name}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      isError: true,
      content: [{ type: "text", text: msg }],
      structuredContent: { ok: false, error: msg },
    };
  }
});

const transport = new StdioServerTransport();
server.connect(transport).catch((err) => {
  console.error("[ai-girls-theme-switcher] fatal:", err);
  process.exit(1);
});
