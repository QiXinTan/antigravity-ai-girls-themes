# ✨ AI 娘全明星 4K 动态护眼主题集 & 一键主题切换台 for Google Antigravity

[English](./README.en.md) · [许可证：MITNC-1.0 (No-Claude)](./LICENSE) · [画师署名与致谢声明 (NOTICE)](./NOTICE.md) · [资产规格清单 (ASSETS)](./ASSETS.md)

面向 **Google Antigravity** 原生插件与 MCP App 架构打造的 **4K AI 画师精绘超分 · Q 版大头萌团专区 · 壁纸浓度与同色均匀文字纱双滑轨 · 4K 原图 1:1 检视灯箱 · 20fps 慢风呼吸高清动态 · 左右无缝温润护眼 · 侧边栏一键换肤 UI 主题满配全家桶**（`v1.8.1` · 满配 **32 / 32 款深浅主题**）。  
一次性集齐 **「Q 版萌团系列（4 款：Gemini Q版猫猫 / DeepSeek Q版吃大白饭 / Qwen Q版千问团 / Kimi Q版月华团）」** 与 **「正比旗舰系列（Gemini 猫娘 × 3 / DeepSeek 蓝鲸娘 × 3 / Qwen / Claude / ChatGPT / Kimi / Grok）」** 共 **15 大系列 · 32 款深浅配对主题**，内置常驻**左侧主导航栏**与**对话右上角 `+` 面板**的可视化**「AI 娘主题切换台」**！

![AI 娘全明星 15 大系列（含 4 款 Q 版萌团）预览总览](./docs/themes-showcase.webp)

---

## ⚡ v1.8.1 核心亮点

1. **全系 15 款浅色 4K 与 52 帧极光星湖 Live 鲜明度满配对齐**
   - 补齐 `03 · Gemini 猫娘 · 极光星湖 Live` 浅色动态壁纸（`aurora_light_live.webp`）至 `v1.8.0` Rich-Light 鲜明度与 `#EDF1F7` 无斑平滑左渐隐标准（52 帧余弦呼吸循环，与浅色 4K 静图色调一致，清除残留静态流星划痕）。
2. **「壁纸浓度 `20%–100%`」+「逐系列精确同色均匀文字纱 `0%–100%`」双滑轨**
   - 护字纱升级为逐系列独立 SVG（`read-<seriesId>-{dark,light}.svg`），无论「全局热切」或「仅快捷槽 / 重置预设」模式，所有 15 套系列文字纱底色均与各自 `seeds.background` 精确零色差（`ΔRGB = 0`），并清理全部旧版冗余 `veil-*.svg`。
3. **切换台交互稳定性加固 + 卡片一键「查看 4K 原图」全屏灯箱（支持 1:1 像素放大检视）**
   - 修复双滑轨独立防抖计时、快速切换原图深浅/Live 时的并发响应顺序竞争、`原图` 按钮键盘回车/空格误触切肤等问题；点击任意角色卡片右下角 **`原图`**，按需加载完整无裁切 `3840×2160` 4K（或 Live 动态）原画，支持**深浅原图秒切**、**点击 1:1 原像素放大看细节**、**侧栏直接打开原文件**与**灯箱内一键应用主题**。
4. **置顶「Q 版萌团专区（4 大角色二头身包子脸）」+ 四分区满行切换台（32/32 满配主题）**

> 💡 **AGY 系统渲染清晰度提示**：请确保 **Settings > Appearance > Contrast** 保持默认（不要开启 *Strong 高对比度*，否则宿主会在整个对话壁纸上方强制叠加 `55%` 纯色雾幕）。

---

## 🎨 收录主题一览（15 大角色系列 + 快捷切换槽 = 32 款满配主题）

| 序号 | 预设名称 (`Preset Label`) | 风格定位 | 深色主底 (Dark) | 明亮护眼主底 (Light) |
| :---: | :--- | :---: | :--- | :--- |
| **00** | **✨ AI 娘 · 快捷切换槽** | 动态绑定 | 随切换台实时幻化 | 随切换台实时幻化 |
| **01** | **Gemini 猫娘 · 星海** | 正比立绘 | 星夜紫靛 `#15172B` | 暖珍珠白 `#F4F2F4` |
| **02** | **Gemini 猫娘 · 星眸特写** | AI 精绘特写 | 星夜紫靛 `#15172B` | 暖珍珠白 `#F4F2F4` |
| **03** | **Gemini 猫娘 · 极光星湖 Live** | 20fps 动态 | 极光夜湖 `#131D33` | 冰川柔白 `#EDF1F7` |
| **04** | **Gemini 猫娘 · Q版星语** | **Q 版萌团** | 星夜紫靛 `#15172B` | 暖珍珠白 `#F4F2F4` |
| **05** | **DeepSeek · 沧溟蓝鲸娘** | 正比立绘 | 沧溟深海 `#0E192E` | 海盐冰雾 `#EEF4FA` |
| **06** | **DeepSeek · 鲸语手账娘** | 正比立绘 | 冰海青岩 `#0D1B2A` | 冰薄荷白 `#EDF5F7` |
| **07** | **DeepSeek · 星渊鲸歌** | AI 精绘特写 | 星渊靛蓝 `#0E172D` | 星海柔白 `#EEF3FA` |
| **08** | **DeepSeek · Q版干饭鱼** | **Q 版萌团** | 深海暖夜 `#0E182B` | 暖瓷海盐 `#F2F5F8` |
| **09** | **Qwen · Q版千问团** | **Q 版萌团** | 云锦靛紫 `#171938` | 素绢柔白 `#F3F2F7` |
| **10** | **Kimi · Q版月华团** | **Q 版萌团** | 月影银靛 `#14192B` | 月光丝白 `#F2F4F8` |
| **11** | **Qwen · 云锦千问娘** | 正比立绘 | 云锦靛紫 `#171938` | 素绢柔白 `#F3F2F7` |
| **12** | **Claude · 暖杏书卷娘** | 正比立绘 | 书房暖咖 `#201A17` | 暖羊皮纸 `#F6F1E9` |
| **13** | **ChatGPT · 银龙云梦娘** | 正比立绘 | 曜石翠玉 `#111F1C` | 薄荷柔瓷 `#EFF6F3` |
| **14** | **Kimi · 月华星轨娘** | 正比立绘 | 月影银靛 `#14192B` | 月光丝白 `#F2F4F8` |
| **15** | **Grok · 星渊暗金娘** | 正比立绘 | 视界曜黑 `#17161B` | 暖象牙白 `#F5F3EC` |

---

## 🚀 一键安装与快捷换肤指南

```bash
git clone https://github.com/QiXinTan/antigravity-ai-girls-themes.git
cd antigravity-ai-girls-themes
./install.sh          # Windows PowerShell 请运行: .\install.ps1
```

1. **首次启用**：在 **Customizations -> AI 娘全明星 4K 动态护眼主题集**（或 `Settings > Appearance > Preset`）点击任意一套主题（推荐 **✨ AI 娘 · 快捷切换槽**）的 **Apply**。
2. **随时一键换肤与双滑轨护字**：点击 Antigravity **左侧主导航栏** 或 **对话右侧边栏 `+` 菜单** 中的 **「AI 娘主题切换」**，即可一键秒切全套 15 款主题，并拖动顶部 **`壁纸 20%–100%` + `文字纱 0%–100%` 双滑轨**无损调节壁纸浓度与同色均匀文字阅读衬底！

---

## 🙏 创作者致谢与开源合规声明 (Acknowledgments & License)

本仓库谨向以下原案画师、上游创作者与开源社区项目致以诚挚感谢（逐项出处、链接与许可核验详见 [`NOTICE.md`](./NOTICE.md)）：

- **[ZipZipPipe（`@zipzip`）](https://space.bilibili.com/4168597)**（[Pixiv #18604994](https://www.pixiv.net/users/18604994)）：创作并开放分享了 Gemini 猫娘、DeepSeek 女仆鲸鱼娘、Qwen 云锦千问娘、Claude 暖杏书卷娘、ChatGPT 银龙娘、Kimi 月华星轨娘、Grok 星渊暗金娘全系列角色形象与二创许可声明（[BV1bARXBYEZz](https://www.bilibili.com/video/BV1bARXBYEZz/)）。
- **[上善无形（上善）](https://space.bilibili.com/4456176)**（[Pixiv #62155430](https://www.pixiv.net/users/62155430)）：原创鲸鱼娘角色设定原案（「溟月」）。本仓库收录的全部 4 套 DeepSeek 蓝鲸娘主题（`05`~`08`）均严格遵循 **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)** 协议，同时署名 **上善无形** 与 **ZipZipPipe** 并以相同方式非商业共享。
- **[`suikong77-netizen`](https://github.com/suikong77-netizen/aurora-catgirl-wallpaper)**：公开分享 `03` 极光星湖 Live 动态壁纸上游底稿。
- **[`Monokumakuki`](https://github.com/Monokumakuki/Antigravity-Star-Suite)** 与 **[`dqliming`](https://github.com/dqliming/antigravity-starlight-suite)**：Antigravity 星光猫娘早期社区主题与 `04` Q 版猫猫半身立绘整理参考。
- **[`shuaizenge/ai-girls`](https://github.com/shuaizenge/ai-girls)** 与 **[梗鲸 (`aigengtu.com`)](https://aigengtu.com/refs)**：角色高清原档归档、合规溯源核验与社区补充 Q 版三视图参考。
- **[`xinntao/Real-ESRGAN`](https://github.com/xinntao/Real-ESRGAN)** 与 **[`@modelcontextprotocol/ext-apps`](https://github.com/modelcontextprotocol/ext-apps)**：开源动漫超分模型与 MCP App SDK 支持。

### 📜 双层许可边界（`MITNC-1.0` No-Claude 策略 + 美术非商用保护）
- **原创工程源码（[`MITNC-1.0`](./LICENSE)）**：本仓库原创配色、MCP 切换台、阅读列羽化 SVG 与构建脚本采用 **MIT + No Claude License (`MITNC-1.0`)** 开源——对社区免费开放，**明确排除并禁止 Anthropic, PBC 及其关联方、爬虫（`ClaudeBot` / `anthropic-ai`）、Claude 与 Claude Code** 抓取、训练、蒸馏或使用。
- **角色美术资产非商用红线**：所有角色立绘与衍生壁纸著作权归原画师所有，**仅限个人与社区免费非商业桌面美化，严禁任何商业售卖、付费分发或商业捆绑**。
