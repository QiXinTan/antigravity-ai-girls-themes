import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const dir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(dir, "dist");
fs.mkdirSync(distDir, { recursive: true });

// 1. Bundle MCP stdio server into a single zero-dependency CJS file (mcp-app/dist/server.cjs)
await esbuild.build({
  entryPoints: [path.join(dir, "src", "server.mjs")],
  bundle: true,
  platform: "node",
  target: "node18",
  format: "cjs",
  outfile: path.join(distDir, "server.cjs"),
  minify: false,
  logLevel: "info",
});

// 2. Bundle frontend app + @modelcontextprotocol/ext-apps + base64 previews into single-file HTML (mcp-app/dist/app.html)
const uiBundle = await esbuild.build({
  entryPoints: [path.join(dir, "src", "app.js")],
  bundle: true,
  platform: "browser",
  target: "es2022",
  format: "esm",
  write: false,
  minify: true,
});

const jsCode = uiBundle.outputFiles[0].text;
const tpl = fs.readFileSync(path.join(dir, "src", "template.html"), "utf8");
// Escape "</script" inside bundled JS just in case
const safeJs = jsCode.replace(/<\/script/gi, "<\\/script");
const finalHtml = tpl.replace("<!--__INLINE_SCRIPT__-->", `<script type="module">\n${safeJs}\n</script>`);
const outHtmlPath = path.join(distDir, "app.html");
fs.writeFileSync(outHtmlPath, finalHtml, "utf8");

const srvKb = (fs.statSync(path.join(distDir, "server.cjs")).size / 1024).toFixed(1);
const htmlKb = (fs.statSync(outHtmlPath).size / 1024).toFixed(1);
console.log(`Built dist/server.cjs (${srvKb} KiB) & dist/app.html (${htmlKb} KiB)`);
