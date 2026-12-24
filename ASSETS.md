# 内置壁纸与图层资产技术规格清单 (Bundled Assets Inventory)

所有壁纸统一存放于 `assets/wallpapers/`（严格满足 Antigravity `<= 4 MiB` 单文件上限），三挡阅读列护字与纯矢量微流星层统一存放于 `assets/overlays/`（均 `<= 512 KiB`）。完整画师署名与授权出处请查阅 [`NOTICE.md`](./NOTICE.md)。

| 系列 | 壁纸文件 (`assets/wallpapers/`) | 分辨率与渲染架构 | 三挡清晰度与微流星层 (`assets/overlays/`) |
| :--- | :--- | :--- | :--- |
| **01 · Gemini 猫娘 · 星海** | `starcat_A_{dark,light}_4k.webp` | `3840×2160` 4K USM 锐化 · 左右无缝暖珍珠护眼底 (`#F4F2F4` / `#15172B`) | `{pure,veil,read}-gemini-{dark,light}.svg` |
| **02 · Gemini 猫娘 · 星眸特写** | `starcat_B_{dark,light}_4k.webp` | `3840×2160` 4K USM 锐化 · 左右无缝暖珍珠护眼底 (`#F4F2F4` / `#15172B`) | `{pure,veil,read}-gemini-{dark,light}.svg` |
| **03 · Gemini 猫娘 · 极光星湖 Live** | `aurora_{dark,light}_live.webp`<br>`aurora_{dark,light}_static.webp` | **Live**：`1120×630` 76 帧 **`20 FPS` 余弦慢风呼吸无痕循环**（剔除源视频重复抽帧，`< 205 MiB` GPU 缓存不闪不卡，左缘宽幅柔和衔接侧边栏）<br>**Static**：`3840×2160` 真 4K 首页/静态原画 | `{pure,veil,read}-aurora-{dark,light}.svg` |
| **04 · Gemini 猫娘 · 星语半身** | `gemini_wink_{dark,light}_static.webp` | `3840×2160` 4K USM 锐化 · 左右无缝暖珍珠护眼底 | `{pure,veil,read}-gemini-{dark,light}.svg` |
| **05 · DeepSeek · 沧溟蓝鲸娘** | `deepseek_{dark,light}_4k.webp` | `3840×2160` True 4K（5.5K 原图精抠，`CC BY-NC-SA 4.0`） | `{pure,veil,read}-deepseek-{dark,light}.svg` |
| **06 · Qwen · 云锦千问娘** | `qwen_{dark,light}_4k.webp` | `3840×2160` True 4K（5.5K 原图精抠 · 素绢护眼底 `#F3F2F7`） | `{pure,veil,read}-qwen-{dark,light}.svg` |
| **07 · Claude · 暖杏书卷娘** | `claude_{dark,light}_4k.webp` | `3840×2160` True 4K（5.5K 原图精抠 · 暖杏羊皮纸底 `#F6F1E9`） | `{pure,veil,read}-claude-{dark,light}.svg` |
| **08 · ChatGPT · 银龙云梦娘** | `gpt_{dark,light}_4k.webp` | `3840×2160` True 4K（5.5K 原图精抠 · 柔瓷薄荷底 `#EFF6F3`） | `{pure,veil,read}-gpt-{dark,light}.svg` |
| **09 · Kimi · 月华星轨娘** | `kimi_{dark,light}_4k.webp` | `3840×2160` True 4K（5.5K 原图精抠 · 月光丝白底 `#F2F4F8`） | `{pure,veil,read}-kimi-{dark,light}.svg` |
| **10 · Grok · 星渊暗金娘** | `grok_{dark,light}_4k.webp` | `3840×2160` True 4K（5.5K 原图精抠 · 暖象牙底 `#F5F3EC`） | `{pure,veil,read}-grok-{dark,light}.svg` |
