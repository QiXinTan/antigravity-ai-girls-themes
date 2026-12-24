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
  target: "es2020",
  format: "iife",
  write: false,
  minify: true,
});

const jsCode = uiBundle.outputFiles[0].text;
// Smoke-check compiled JS syntax before inlining
new Function(jsCode);

const tpl = fs.readFileSync(path.join(dir, "src", "template.html"), "utf8");
// Escape "</script" inside bundled JS and MUST use a function replacer () => ...
// so String.prototype.replace never expands "$&", "$`", "$'", or "$$" inside minified JS!
const safeJs = jsCode.replace(/<\/script/gi, "<\\/script");
const finalHtml = tpl.replace("<!--__INLINE_SCRIPT__-->", () => `<script>\n${safeJs}\n</script>`);
if (finalHtml.includes("<!--__INLINE_SCRIPT__-->")) {
  throw new Error("Template replacement failed: placeholder still present in app.html");
}
const inlineMatch = finalHtml.match(/<script>\n([\s\S]*)\n<\/script>/);
if (!inlineMatch) {
  throw new Error("Failed to locate inlined <script> in built app.html");
}
// Verify the exact inlined script inside finalHtml parses without SyntaxError
new Function(inlineMatch[1]);
const outHtmlPath = path.join(distDir, "app.html");
fs.writeFileSync(outHtmlPath, finalHtml, "utf8");

const srvKb = (fs.statSync(path.join(distDir, "server.cjs")).size / 1024).toFixed(1);
const htmlKb = (fs.statSync(outHtmlPath).size / 1024).toFixed(1);
console.log(`Built dist/server.cjs (${srvKb} KiB) & dist/app.html (${htmlKb} KiB)`);
