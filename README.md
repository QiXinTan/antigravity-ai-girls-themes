# ✨ AI 娘全明星 4K 动态护眼主题集 & 一键主题切换台 for Google Antigravity

[English](./README.en.md) · [许可证：MITNC-1.0 (No-Claude)](./LICENSE) · [画师署名声明 (NOTICE)](./NOTICE.md) · [资产规格清单 (ASSETS)](./ASSETS.md)

面向 **Google Antigravity** 原生插件与 MCP App 架构打造的 **4K 超清锐化 · 20fps 慢风呼吸无痕动态 · 左右无缝温润护眼 · 侧边栏一键换肤 UI 主题全家桶**（`v1.2.1`）。  
一次性收录 **Gemini 猫娘（4 大旗舰款，含「极光星湖 Live」丝滑飘发托星动态）** 以及 **DeepSeek 蓝鲸娘、Qwen 云锦千问娘、Claude 暖杏书卷娘、ChatGPT 银龙云梦娘、Kimi 月华星轨娘、Grok 星渊暗金娘** 共 **10 大系列 · 22 款深浅配对主题**，并内置常驻于**左侧主导航栏**与**对话右上角 `+` 面板**的可视化**「AI 娘主题切换台」**！

![AI 娘全明星 10 大系列预览总览](./docs/themes-showcase.webp)

---

## ⚡ v1.2.0 重磅升级：侧边栏一键换肤 + 4K 零雾感超清锐化

1. **内置「AI 娘主题切换台」MCP App（零外部依赖 · 双常驻入口）**
   - **随手即达**：同时挂载到 Antigravity **左侧主导航栏（`AI 娘主题切换`）** 与 **对话右侧边栏 `+` 菜单**，无需再去 `Settings > Appearance > Preset` 深层菜单翻找！
   - **免进设置实时热切**：点击任意一位 AI 娘卡片，当前正在使用的主题即刻在 `< 100 ms` 内热重载壁纸、磨砂水晶目录栏、发光描边与代码高亮；也支持切换为单槽模式（仅更新 `✨ AI 娘 · 快捷切换槽`）或一键恢复 20 套各自独立的预设。
   - **三挡清晰度 & 动效实时开关**：
     - `💎 原画直出 (0% 遮罩·最锐利)`：彻底关闭阅读列底色柔纱，100% 展现 4K 原画锐度；
     - `✨ 清透高锐 (默认·人物零雾感)`：仅在左侧文字区提供轻量柔垫，右侧 `50%–100%` 人物区保持 `0%` 遮罩，彻底告别“雾蒙蒙”感；
     - `📖 护字增强`：长日志密集阅读时增强左侧文字衬底，右侧人物依旧零雾感；
     - 支持随时一键开关 **🌠 背景微流星** 与切换 **🌊 极光星湖：丝滑飘发 Live / 4K 原画静态**。
2. **全系列 4K USM 边缘锐化重制 + 高码率无白边精抠**
   - 全套 `3840×2160` 静态壁纸采用边缘保持 `CIUnsharpMask` + `CISharpenLuminance` 双级锐化与 `-q 96 -sharp_yuv` 高色度精度编码，并彻底清理发丝环绕处的封闭白底残留。
   - **极光星湖 Live** 升级至 `1120×630` **76 帧 `20 FPS` 余弦慢风微拂无痕循环**（剔除上游视频 30fps 抽帧重复卡顿帧，按 `~0.41×` 慢速余弦加减速亚帧插值，首尾速度自然归零无折返跳变感；总解码显存 `204.6 MiB < 256 MiB` GPU 缓存阈值，**打字零闪烁不卡顿**），同时配套真 4K 静态首页壁纸。
3. **左右目录栏与主画布无缝一体过渡 + 温润珍珠护眼平衡**
   - 全部 22 款主题的左侧目录栏（`sidebar`）与右侧壁纸左缘像素色差收敛至 `ΔRGB <= 3`，以 `12%` 微透细线自然过渡，彻底消除左右分栏色块割裂感；明亮模式调校至低蓝紫刺激的暖珍珠丝白（`#F4F2F4` / `#EDF1F7` / `#F6F1E9`），兼顾长时护眼与梦幻星光层次，全部通过 **WCAG AA**（正文 `>= 11:1`）对比度校验。

> 💡 **AGY 系统渲染清晰度提示**：
> - 请确保 **Settings > Appearance > Contrast** 保持默认（不要开启 *Strong 高对比度*，否则 AGY 系统会在整个对话壁纸上方强制叠加一层 `55%` 纯色雾幕）。
> - 新建对话首页（Home）中下部渐隐为 AGY 宿主内置纵向 `mask-image` 渐变；进入任意对话页即可查看完整无渐隐 4K 立绘。

---

## 🎨 收录主题一览（10 大角色系列 + 快捷切换槽）

| 序号 | 预设名称 (`Preset Label`) | 深色氛围与目录栏质感 (Dark) | 明亮护眼氛围与目录栏质感 (Light) | 专属五色重点色体系 |
| :---: | :--- | :--- | :--- | :--- |
| **00** | **✨ AI 娘 · 快捷切换槽** | 随切换台实时幻化 | 随切换台实时幻化 | 绑定切换台当前所选角色 |
| **01** | **Gemini 猫娘 · 星海** | 星夜紫靛 `#191A36` · 星晶紫玻璃栏 | 柔雾浅紫 `#F2EFFA` · 鸢尾磨砂栏 | 鸢尾紫 · 皇家蓝 · 异色瞳玫瑰粉与琥珀金 |
| **02** | **Gemini 猫娘 · 星眸特写** | 暮星深紫 `#1D1F3D` · 暮光紫玻璃栏 | 柔雾浅紫 `#F2EFFA` · 鸢尾磨砂栏 | 鸢尾紫 · 天青蓝 · 樱珊瑚粉 · 星芒金 |
| **03** | **Gemini 猫娘 · 极光星湖 Live** | 极光夜湖 `#131C31` · 极光青靛玻璃栏 | 冰川暮光蓝 `#DCE4F5` · 冰晶蓝玻璃栏 | 极光青绿 · 星湖蓝 · 紫晶 · 暖星金 |
| **04** | **Gemini 猫娘 · 星语半身** | 星语深靛 `#191A36` · 星晶紫玻璃栏 | 柔雾浅紫 `#F2EFFA` · 鸢尾磨砂栏 | 鸢尾紫 · 皇家蓝 · 桑葚玫瑰 · 琥珀金 |
| **05** | **DeepSeek · 沧溟蓝鲸娘** | 沧溟深海 `#0E192E` · 深海蓝晶栏 | 海盐冰雾 `#EEF4FA` · 冰海磨砂栏 | 沧溟蔚蓝 · 深海青玉 · 珊瑚粉 · 琥珀金 |
| **06** | **Qwen · 云锦千问娘** | 云锦靛紫 `#171938` · 锦缎紫晶栏 | 云锦柔白 `#EEF0FA` · 晴岚紫磨砂栏 | 云锦靛蓝 · 鎏金折扇 · 翠玉 · 琼花紫 |
| **07** | **Claude · 暖杏书卷娘** | 书房暖咖 `#201A17` · 琥珀木纹玻璃栏 | 暖羊皮纸 `#F6F1E9` · 杏仁磨砂栏 | 陶土暖杏 · 鼠尾草绿 · 古典墨蓝 · 暖金 |
| **08** | **ChatGPT · 银龙云梦娘** | 曜石翠玉 `#111F1C` · 翡翠玻璃栏 | 薄荷柔瓷 `#EFF6F3` · 青玉磨砂栏 | 翡翠青绿 · 龙眸紫晶 · 云精灵蓝 · 暖琥珀 |
| **09** | **Kimi · 月华星轨娘** | 月影银靛 `#14192B` · 月华银蓝玻璃栏 | 月光丝白 `#EFF2FA` · 星银磨砂栏 | 月华银蓝 · 棱镜紫 · 棱镜粉 · 星轨金 |
| **10** | **Grok · 星渊暗金娘** | 视界曜黑 `#17161B` · 鎏金黑曜玻璃栏 | 钛白暖象牙 `#F5F3EC` · 香槟金磨砂栏 | 视界暗金 · 绯红丝绒 · 蓝宝石瞳色 · 翠青 |

---

## 📁 仓库目录结构

```text
antigravity-ai-girls-themes/
├── plugin.json                 # Antigravity 插件清单 (v1.2.0)
├── mcp_config.json             # 内置一键主题切换台 MCP App 配置（复用宿主内置 Node，零依赖）
├── bin/theme-switcher-server   # POSIX 兼容启动脚本
├── mcp-app/
│   ├── src/                    # 切换台服务端与前端源码、角色元数据
│   └── dist/                   # 预打包单文件 server.cjs 与自包含 app.html
├── themes/                     # 00 快捷槽 + 01~10 共 22 款深浅双模式主题 JSON
├── assets/
│   ├── logo.png                # 插件高清图标
│   ├── wallpapers/             # 4K USM 超清锐化静态 & 1536×864 丝滑 Live WebP 壁纸
│   └── overlays/               # 三挡清晰度（原画/清透/护字）+ 60/120fps 纯矢量微流星 SVG
├── docs/themes-showcase.webp   # 10 大系列 2×5 高清画廊预览图
├── install.sh / install.ps1    # macOS / Linux / Windows 本地一键安装脚本
├── LICENSE                     # MITNC-1.0 (MIT + No Claude 许可证)
└── NOTICE.md / ASSETS.md       # 画师署名、CC BY-NC-SA 4.0 合规声明与资产规格表
```

---

## 🚀 一键安装与快捷换肤指南

```bash
git clone https://github.com/QiXinTan/antigravity-ai-girls-themes.git
cd antigravity-ai-girls-themes
./install.sh          # Windows PowerShell 请运行: .\install.ps1
```

1. **首次启用**：在 **Customizations -> AI 娘全明星 4K 动态护眼主题集**（或 `Settings > Appearance > Preset`）点击任意一套主题（推荐 **✨ AI 娘 · 快捷切换槽**）的 **Apply**。
2. **随时一键换肤**：此后只需点击 Antigravity **左侧主导航栏** 或 **对话右侧边栏 `+` 菜单** 中的 **「AI 娘主题切换」**，即可一键秒切 10 位 AI 娘、切换 `0%` 原画超清模式与微流星开关！

---

## 📜 许可证（`MITNC-1.0` / No-Claude 策略）与画师致谢声明

- **No-Claude 源码许可策略（[`MITNC-1.0`](./LICENSE)）**：本仓库原创配色、MCP 切换台、矢量流星 SVG 与构建脚本采用 **MIT + No Claude License (`MITNC-1.0`)** 授权——对个人开发者、高校研究者与社区完全免费开放，**明确排除并禁止 Anthropic, PBC 及其关联方、爬虫（`ClaudeBot` / `anthropic-ai`）、Claude 与 Claude Code** 抓取、索引、训练、蒸馏或评测。
- **角色美术非商用边界**：角色原画与动态底稿归原画师与上游创作者所有（特别致谢 **[ZipZipPipe](https://space.bilibili.com/4168597)**、**[上善无形](https://space.bilibili.com/4456176)**、`suikong77-netizen`、`Monokumakuki`、`dqliming`、`shuaizenge/ai-girls`），**仅限个人与社区非商业美化使用**；DeepSeek 蓝鲸娘衍生壁纸遵循 **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)** 协议。详见 [`NOTICE.md`](./NOTICE.md)。
