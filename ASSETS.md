# 内置壁纸与图层资产技术规格清单 (Bundled Assets Inventory · v1.3.0)

所有壁纸统一存放于 `assets/wallpapers/`（严格在 Antigravity `<= 4 MiB` 单文件上限内压满 `-q 98~99 -sharp_yuv -f 0` 近无损色度码率），全系默认 **`0%` 无遮罩原画直出**（无任何静态/矢量伪流星叠加）；可选护字底纱（仅左侧阅读列轻柔衬底、右侧人物零遮挡）存放于 `assets/overlays/`。完整画师署名与授权出处请查阅 [`NOTICE.md`](./NOTICE.md)。

| 系列 | 壁纸文件 (`assets/wallpapers/`) | AI 重绘超分与高码率 4K 渲染架构 | 可选阅读列护字底纱 (`assets/overlays/`) |
| :--- | :--- | :--- | :--- |
| **01 · Gemini 猫娘 · 星海** | `starcat_A_{dark,light}_4k.webp` | **Nano Banana AI 细节重绘修复 + Real-ESRGAN Anime `5.4K -> 4K` 超采样**（彻底消除原 184KB 源图眼部与礼服压缩糊块，`-q 98~99` 近无损封装） | `{veil,read}-gemini-{dark,light}.svg`（默认关闭） |
| **02 · Gemini 猫娘 · 星眸特写** | `starcat_B_{dark,light}_4k.webp` | **Nano Banana AI 近景重绘修复 + Real-ESRGAN Anime `5.4K -> 4K` 超采样**（重构异色瞳虹膜星芒与袖口蕾丝锐利线条） | `{veil,read}-gemini-{dark,light}.svg`（默认关闭） |
| **03 · Gemini 猫娘 · 极光星湖 Live** | `aurora_{dark,light}_live.webp`<br>`aurora_{dark,light}_static.webp` | **Live**：**`realesr-animevideov3` 视频超分**去噪增强（升采样至高清无闪烁帧序列，余弦慢风呼吸循环，`< 250 MiB` GPU 缓存打字零闪烁）<br>**Static**：**Nano Banana + Real-ESRGAN `5.4K -> 4K`** 真 4K 原画（已抹除背景静态流星残影） | `{veil,read}-aurora-{dark,light}.svg`（默认关闭） |
| **04 · Gemini 猫娘 · 星语半身** | `gemini_wink_{dark,light}_static.webp` | **Real-ESRGAN Anime `5.5K` 4× 超分抗锯齿** -> `3840×2160` 真 4K 暖珍珠护眼底 | `{veil,read}-gemini-{dark,light}.svg`（默认关闭） |
| **05 · DeepSeek · 沧溟蓝鲸娘** | `deepseek_{dark,light}_4k.webp` | **Real-ESRGAN Anime `4608×8192` (8K) 4× 超分** -> `3840×2160` 2.5× 超采样近无损封装（`CC BY-NC-SA 4.0`） | `{veil,read}-deepseek-{dark,light}.svg`（默认关闭） |
| **06 · Qwen · 云锦千问娘** | `qwen_{dark,light}_4k.webp` | **原生 `3072×5504` (5.5K) 一代无损直出** -> `3840×2160` `-q 98~99 -f 0` 高码率封装 | `{veil,read}-qwen-{dark,light}.svg`（默认关闭） |
| **07 · Claude · 暖杏书卷娘** | `claude_{dark,light}_4k.webp` | **原生 `3072×5504` (5.5K) 一代无损直出**（精准镂空橙发环内白底、完整保留百褶裙高光） -> `3840×2160` 近无损封装 | `{veil,read}-claude-{dark,light}.svg`（默认关闭） |
| **08 · ChatGPT · 银龙云梦娘** | `gpt_{dark,light}_4k.webp` | **原生 `3072×5504` (5.5K) 一代无损直出** -> `3840×2160` `-q 98~99 -f 0` 高码率封装 | `{veil,read}-gpt-{dark,light}.svg`（默认关闭） |
| **09 · Kimi · 月华星轨娘** | `kimi_{dark,light}_4k.webp` | **Real-ESRGAN Anime `4608×8192` (8K) 4× 超分** -> `3840×2160` 2.5× 超采样近无损封装 | `{veil,read}-kimi-{dark,light}.svg`（默认关闭） |
| **10 · Grok · 星渊暗金娘** | `grok_{dark,light}_4k.webp` | **原生 `3072×5504` (5.5K) 一代无损直出** -> `3840×2160` `-q 98~99 -f 0` 高码率封装 | `{veil,read}-grok-{dark,light}.svg`（默认关闭） |
