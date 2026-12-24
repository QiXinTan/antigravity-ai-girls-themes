# ✨ AI 娘全明星 4K 动态护眼主题集 & 一键主题切换台 for Google Antigravity

[English](./README.en.md) · [许可证：MITNC-1.0 (No-Claude)](./LICENSE) · [画师署名声明 (NOTICE)](./NOTICE.md) · [资产规格清单 (ASSETS)](./ASSETS.md)

面向 **Google Antigravity** 原生插件与 MCP App 架构打造的 **4K AI 细节重绘超分 · 20fps 慢风呼吸高清动态 · 默认 0% 无遮罩原画直出 · 左右无缝温润护眼 · 侧边栏一键换肤 UI 主题全家桶**（`v1.3.0`）。  
一次性收录 **Gemini 猫娘（4 大旗舰款，含「极光星湖 Live」AI 视频超分丝滑飘发托星动态）** 以及 **DeepSeek 蓝鲸娘、Qwen 云锦千问娘、Claude 暖杏书卷娘、ChatGPT 银龙云梦娘、Kimi 月华星轨娘、Grok 星渊暗金娘** 共 **10 大系列 · 22 款深浅配对主题**，并内置常驻于**左侧主导航栏**与**对话右上角 `+` 面板**的可视化**「AI 娘主题切换台」**！

![AI 娘全明星 10 大系列预览总览](./docs/themes-showcase.webp)

---

## ⚡ v1.3.0 重磅升级：全系 AI 细节重绘 + 8K/5.4K 超分重构 + 0% 无遮罩近无损直出

1. **全系 AI 细节重绘修复 + Real-ESRGAN Anime 超分重构（压满 `< 4MB` 近无损码率）**
   - **彻底解决低清源图眼部与服饰糊块**：针对原始压缩较重的星海、星眸特写、极光静态等系列，采用 **Nano Banana AI 参考重绘修复 + Real-ESRGAN Anime `5376×3024` (5.4K) 超分重构**，100% 保持原角色构图与异色瞳设定，精细重建睫毛、虹膜星芒、金属星链与蕾丝衣褶；针对 DeepSeek、Kimi、星语半身采用 **Real-ESRGAN Anime `4608×8192` (8K) / `5.5K` 4× 超分**；其余 `3072×5504` (5.5K) 原画采用一代无损 Lanczos 超采样直出。
   - **4MB 上限内近无损 WebP 封装**：全系 `3840×2160` 静态壁纸采用 `-q 98~99 -sharp_yuv -m 6 -f 0`（关闭环路去块涂抹滤波）一代直出封装，并彻底移除所有静态/非动图伪流星图层干扰，默认 **`0%` 无遮罩原画直出**。
   - **极光星湖 Live 视频超分升级**：基于 **`realesr-animevideov3`** 对原生去重帧进行时域一致 AI 超分去噪，分辨率升级至 **`1472×828`**（像素量提升 `73%`，总解码显存 `241.7 MiB < 256 MiB` GPU 缓存上限，**打字零闪烁**），余弦慢风无痕循环，同时抹除源视频天空中的静态流星残影。
2. **内置「AI 娘主题切换台」MCP App（零外部依赖 · 双常驻入口）**
   - **随手即达**：同时挂载到 Antigravity **左侧主导航栏（`AI 娘主题切换`）** 与 **对话右侧边栏 `+` 菜单**，无需再去 `Settings > Appearance > Preset` 深层菜单翻找！
   - **免进设置实时热切**：点击任意一位 AI 娘卡片，即刻在 `< 100 ms` 内热重载壁纸、磨砂水晶目录栏、发光描边与代码高亮；支持随时在 **`💎 原画直出 (0% 遮罩·默认最清晰)` / `✨ 轻柔护字纱` / `📖 强效阅读纱`** 与 **🌊 极光星湖 Live / 4K 静态** 之间一键切换。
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
├── plugin.json                 # Antigravity 插件清单 (v1.3.0)
├── mcp_config.json             # 内置一键主题切换台 MCP App 配置（复用宿主内置 Node，零依赖）
├── bin/theme-switcher-server   # POSIX 兼容启动脚本
├── mcp-app/
│   ├── src/                    # 切换台服务端与前端源码、角色元数据
│   └── dist/                   # 预打包单文件 server.cjs 与自包含 app.html
├── themes/                     # 00 快捷槽 + 01~10 共 22 款深浅双模式主题 JSON（默认 0% 无遮罩直出）
├── assets/
│   ├── logo.png                # 插件高清图标
│   ├── wallpapers/             # AI 细节重绘 + 8K/5.4K 超分 4K 近无损静态 & 1472×828 超分丝滑 Live WebP
│   └── overlays/               # 可选左侧阅读列轻柔/强效护字底纱 SVG（右侧人物零遮挡，无流星干扰）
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
2. **随时一键换肤**：此后只需点击 Antigravity **左侧主导航栏** 或 **对话右侧边栏 `+` 菜单** 中的 **「AI 娘主题切换」**，即可一键秒切 10 位 AI 娘、切换 `0%` 原画无遮罩或护字底纱与极光 Live 动态模式！

---

## 📜 许可证（`MITNC-1.0` / No-Claude 策略）与画师致谢声明

- **No-Claude 源码许可策略（[`MITNC-1.0`](./LICENSE)）**：本仓库原创配色、MCP 切换台、护字图层 SVG 与构建脚本采用 **MIT + No Claude License (`MITNC-1.0`)** 授权——对个人开发者、高校研究者与社区完全免费开放，**明确排除并禁止 Anthropic, PBC 及其关联方、爬虫（`ClaudeBot` / `anthropic-ai`）、Claude 与 Claude Code** 抓取、索引、训练、蒸馏或评测。
- **角色美术非商用边界**：角色原画与动态底稿归原画师与上游创作者所有（特别致谢 **[ZipZipPipe](https://space.bilibili.com/4168597)**、**[上善无形](https://space.bilibili.com/4456176)**、`suikong77-netizen`、`Monokumakuki`、`dqliming`、`shuaizenge/ai-girls`），**仅限个人与社区非商业美化使用**；DeepSeek 蓝鲸娘衍生壁纸遵循 **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)** 协议。详见 [`NOTICE.md`](./NOTICE.md)。
