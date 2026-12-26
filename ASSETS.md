# 内置壁纸与图层资产技术规格清单 (Bundled Assets Inventory · v1.8.1)

所有壁纸统一存放于 `assets/wallpapers/`（严格在 Antigravity `<= 4 MiB` 单文件上限内压满 `-q 98~99 -sharp_yuv -f 0` 近无损色度码率；全系浅色壁纸含 `aurora_light_live.webp` 已完成护肤级中调鲜明度预补偿与左画布无斑均匀化），全套共 **15 大角色系列 + 快捷切换槽 = 32 款满配深浅主题**，支持切换台 **`壁纸 20%–100%` 与 `文字纱 0%–100%` 双滑轨调节**（逐系列独立 `ΔRGB = 0` 同色羽化 SVG）及 **按需查看 4K 完整原图**。完整画师署名、致谢与授权出处请查阅 [`NOTICE.md`](./NOTICE.md)。

| 系列 | 壁纸文件 (`assets/wallpapers/`) | AI 画师精绘超分与高码率 4K 渲染架构 | 可选护字底纱 (`assets/overlays/`) |
| :--- | :--- | :--- | :--- |
| **01 · Gemini 猫娘 · 星海** | `starcat_A_{dark,light}_4k.webp` | **Nano Banana AI 细节重绘修复 + Real-ESRGAN Anime `5.4K -> 4K` 超采样** | `read-01-gemini-starsea-{dark,light}.svg` |
| **02 · Gemini 猫娘 · 星眸特写** | `starcat_B_{dark,light}_4k.webp` | **AI 画师商业级赛璐珞线条精绘 + Real-ESRGAN Anime `5.4K -> 4K` 超采样** | `read-02-gemini-closeup-{dark,light}.svg` |
| **03 · Gemini 猫娘 · 极光星湖 Live** | `aurora_{dark,light}_live.webp`<br>`aurora_{dark,light}_static.webp` | **Live**：`realesr-animevideov3` 视频超分（`1472×828` 52 帧余弦慢风呼吸循环，深浅双版均同步 Rich-Light 鲜明度与静态流星修复，打字零闪烁）<br>**Static**：`5.4K -> 4K` 原画 | `read-03-gemini-aurora-live-{dark,light}.svg` |
| **04 · Gemini 猫娘 · Q版星语** | `gemini_wink_{dark,light}_static.webp` | **Q版大头包子脸 · Real-ESRGAN Anime `5.5K` 4× 超分抗锯齿** -> `3840×2160` 真 4K | `read-04-gemini-wink-live-{dark,light}.svg` |
| **05 · DeepSeek · 沧溟蓝鲸娘** | `deepseek_{dark,light}_4k.webp` | **Real-ESRGAN Anime `4608×8192` (8K) 4× 超分** -> `3840×2160` 近无损封装（`CC BY-NC-SA 4.0`） | `read-05-deepseek-whale-{dark,light}.svg` |
| **06 · DeepSeek · 鲸语手账娘** | `deepseek_memo_{dark,light}_4k.webp` | **Real-ESRGAN Anime `6144×11008` (6.1K) 4× 超分** -> `3840×2160` 近无损封装（`CC BY-NC-SA 4.0`） | `read-06-deepseek-memo-{dark,light}.svg` |
| **07 · DeepSeek · 星渊鲸歌** | `deepseek_starwhale_{dark,light}_4k.webp` | **Nano Banana AI 画师近景精绘 + Real-ESRGAN Anime `5.4K -> 4K` 超采样**（`CC BY-NC-SA 4.0`） | `read-07-deepseek-starwhale-{dark,light}.svg` |
| **08 · DeepSeek · Q版干饭鱼** | `deepseek_rice_{dark,light}_4k.webp` | **`v1.6.0` 全新 Q 版重制：二头身大头包子脸狂炫青花鲸纹大碗白米饭 + Real-ESRGAN `4K` 超采样精抠**（`CC BY-NC-SA 4.0`） | `read-08-deepseek-rice-{dark,light}.svg` |
| **09 · Qwen · Q版千问团** | `qwen_chibi_{dark,light}_4k.webp` | **`v1.6.0` 新增 Q 版：二头身大头包子脸云锦执扇团子 + Real-ESRGAN `4K` 超采样精抠** | `read-09-qwen-chibi-{dark,light}.svg` |
| **10 · Kimi · Q版月华团** | `kimi_chibi_{dark,light}_4k.webp` | **`v1.6.0` 新增 Q 版：二头身大头包子脸抱月星轨团子 + Real-ESRGAN `4K` 超采样精抠** | `read-10-kimi-chibi-{dark,light}.svg` |
| **11 · Qwen · 云锦千问娘** | `qwen_{dark,light}_4k.webp` | **原生 `3072×5504` (5.5K) 一代无损直出** -> `3840×2160` `-q 98~99 -f 0` 高码率封装 | `read-11-qwen-qianwen-{dark,light}.svg` |
| **12 · Claude · 暖杏书卷娘** | `claude_{dark,light}_4k.webp` | **原生 `3072×5504` (5.5K) 一代无损直出**（精准镂空橙发环内白底） -> `3840×2160` 近无损封装 | `read-12-claude-literary-{dark,light}.svg` |
| **13 · ChatGPT · 银龙云梦娘** | `gpt_{dark,light}_4k.webp` | **原生 `3072×5504` (5.5K) 一代无损直出** -> `3840×2160` `-q 98~99 -f 0` 高码率封装 | `read-13-chatgpt-dragon-{dark,light}.svg` |
| **14 · Kimi · 月华星轨娘** | `kimi_{dark,light}_4k.webp` | **Real-ESRGAN Anime `4608×8192` (8K) 4× 超分** -> `3840×2160` 2.5× 超采样近无损封装 | `read-14-kimi-moonshot-{dark,light}.svg` |
| **15 · Grok · 星渊暗金娘** | `grok_{dark,light}_4k.webp` | **原生 `3072×5504` (5.5K) 一代无损直出** -> `3840×2160` `-q 98~99 -f 0` 高码率封装 | `read-15-grok-horizon-{dark,light}.svg` |
