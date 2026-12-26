# ✨ AI-Girls All-Stars 4K AI-Restored Themes & 1-Click Switcher for Google Antigravity

[简体中文](./README.md) · [License: MITNC-1.0 (No-Claude)](./LICENSE) · [Attribution & Acknowledgments (NOTICE)](./NOTICE.md) · [Assets Inventory](./ASSETS.md)

A **True 4K AI-Studio-Redrawn & Super-Resolved (`3840×2160` near-lossless `<= 4 MiB`) · Q-Version Chibi Mochi Collection · Dual Sliders (Wallpaper Intensity `20%–100%` + Uniform Text Veil `0%–100%`) · On-Demand 4K Original Lightbox (`1:1` Zoom) · Built-in 1-Click Sidebar Theme Switcher Suite** (`v1.8.1` · full **32 / 32 themes** capacity) for **Google Antigravity**.  
Includes **15 signature series (32 paired Dark + Light themes)**: a dedicated **4-card Q-Version Chibi Mochi Row** (**Gemini Chibi Catgirl**, **DeepSeek Chibi Whale-Maid Eating White Rice**, **Qwen Chibi Brocade**, and **Kimi Chibi Moon**) alongside **11 full-proportion flagship series** (**Gemini × 3**, **DeepSeek × 3**, **Qwen**, **Claude**, **ChatGPT**, **Kimi**, and **Grok**).

![AI-Girls All-Stars 15-Series Showcase](./docs/themes-showcase.webp)

---

## ⚡ Highlights in v1.8.1

- **Aurora Light Live 52-Frame Rich-Light Sync**: Rebuilt `aurora_light_live.webp` (`1472×828`, 52 cosine-eased frames) from the `realesr-animevideov3` 4K masters using the exact `v1.8.0` Rich-Light LUT, `#EDF1F7` silky left fade, and static meteor-streak healing so Chat Live matches Home 4K Static seamlessly.
- **Exact Per-Series Uniform Text Veils (`read-<seriesId>-{dark,light}.svg`)**: Replaced family-shared veils (and removed 16 orphaned legacy `veil-*.svg` files) with 30 exact per-series SVGs guaranteeing `ΔRGB = 0` against every series's `seeds.background` in both global and independent preset modes.
- **Hardened Switcher Dual Sliders & 4K Lightbox (`原图`)**: Independent debounce timers for `壁纸 20%–100%` and `文字纱 0%–100%`, request-ID guarding for rapid Dark/Light/Live lightbox toggles, stable Live toggle toolbar, busy-state guard on in-lightbox Apply, and fixed keyboard bubbling on the card `原图` button.

---

## 🚀 Quick Install

```bash
git clone https://github.com/QiXinTan/antigravity-ai-girls-themes.git
cd antigravity-ai-girls-themes
./install.sh          # On Windows PowerShell: .\install.ps1
```

Apply any theme once (e.g. **✨ AI 娘 · 快捷切换槽**), then click **AI 娘主题切换** in the Left Sidebar or Side Pane `+` menu anytime to switch characters or drag the dual `壁纸` (`20%–100%`) & `文字纱` (`0%–100%`) sliders!

---

## 🙏 Acknowledgments & Licensing

Special thanks to the original artists and open-source contributors (see [`NOTICE.md`](./NOTICE.md) for full provenance links):
- **[ZipZipPipe (`@zipzip`)](https://space.bilibili.com/4168597)** ([Pixiv #18604994](https://www.pixiv.net/users/18604994)) — AI-Girls character designs, illustrations, and open fan-creation declaration ([BV1bARXBYEZz](https://www.bilibili.com/video/BV1bARXBYEZz/)).
- **[上善无形 (Shangshan Wuxing)](https://space.bilibili.com/4456176)** ([Pixiv #62155430](https://www.pixiv.net/users/62155430)) — Original whale-girl OC concept ("Mingyue"). All 4 DeepSeek Whale-Maid theme pairs (`05`–`08`) are shared non-commercially under **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)** attributing both **上善无形** and **ZipZipPipe**.
- **[`suikong77-netizen`](https://github.com/suikong77-netizen/aurora-catgirl-wallpaper)** (Aurora Live dynamic loop upstream), **[`Monokumakuki`](https://github.com/Monokumakuki/Antigravity-Star-Suite)** & **[`dqliming`](https://github.com/dqliming/antigravity-starlight-suite)** (early Antigravity Star-Suite & chibi catgirl bust curation), **[`shuaizenge/ai-girls`](https://github.com/shuaizenge/ai-girls)** & **[Aigengtu (`梗鲸`)](https://aigengtu.com/refs)** (provenance archive & community chibi turnaround reference), and **[`xinntao/Real-ESRGAN`](https://github.com/xinntao/Real-ESRGAN)** / **[`@modelcontextprotocol/ext-apps`](https://github.com/modelcontextprotocol/ext-apps)**.
- Original code, color tokens, MCP Switcher, and SVG layers are licensed under **[`MITNC-1.0` (MIT + No Claude)](./LICENSE)**; character artworks remain the property of their respective artists for **strictly non-commercial personal/community use**.
