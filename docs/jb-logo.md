# JB/ 标志设计说明 · 第二版

## 这次调整的方向

第一版是“方盒 + 厚重手绘字 + 旋转贴纸”，它很响，但与 Night Fab 原有的编辑式版面不够统一。第二版把它收回到站点自己的视觉语言里：

- **同一套展示字体**：JB 直接使用与 `POWER AT THE BOARD.`、`NORTHTRACE` 相同的 Bebas Neue 比例与笔画，不再另造一套厚重的几何字。
- **把站点的斜线变成签名**：`JB` 后面接一条铜橙色 `/`。站点里到处都是 `PCBA / SZ`、`FIG. 08 / ARM + CELLULAR / REV. X`、`Shenzhen / Fuyong` 这样的斜线分隔；现在这条斜线进入了标志，成为可识别的品牌记号。
- **去掉方盒与贴纸旋转**：header / footer 里是纯净的字标组合，首屏是直接落在版面网格与光晕上的大字 `JB/`。不抢标题，也不遮挡电路板主体。
- **组合关系**：`JB/` 是徽记（酸绿字母 + 铜橙斜线），`NORTHTRACE` 是文字品牌名。两者共用基线，meta `PCBA / SZ` 用站点现有的 IBM Plex Mono 小字。
- **应用图标**：为了 favicon 与主屏幕图标而保留的方形图标只使用深墨底 + 酸绿 `JB` + 铜橙 `/`，没有粗描边、没有圆点、没有切角。

![JB/ identity sheet](</D:/网站/docs/screenshots/jb-logo-sheet.png>)

## 文件清单

### 主徽记

| 文件 | 用途 |
| --- | --- |
| [jb-mark.svg](</D:/网站/assets/brand/jb-mark.svg>) | **首选**：透明底，酸绿 `JB` + 铜橙 `/`；viewBox 318.84 × 225.20 |
| [jb-mark-bone.svg](</D:/网站/assets/brand/jb-mark-bone.svg>) | 米白 `JB` + 铜橙 `/`，用于深色底或照片之上 |
| [jb-mark-ink.svg](</D:/网站/assets/brand/jb-mark-ink.svg>) | 近黑 `JB` + 铜橙 `/`，用于浅色底 |
| [jb-mark-mono-light.svg](</D:/网站/assets/brand/jb-mark-mono-light.svg>) | 单色米白版，用于单色深底场景 |
| [jb-mark-mono-ink.svg](</D:/网站/assets/brand/jb-mark-mono-ink.svg>) | 单色近黑版，用于单色浅底 / 印刷 |
| [jb-mark-1024.png](</D:/网站/assets/brand/jb-mark-1024.png>) · [jb-mark-512.png](</D:/网站/assets/brand/jb-mark-512.png>) | 透明底 PNG 导出；可用于演示、文档与深底头像 |

### 组合标（JB/ + NORTHTRACE）

| 文件 | 用途 |
| --- | --- |
| [jb-lockup-dark.svg](</D:/网站/assets/brand/jb-lockup-dark.svg>) | 深色底组合标：酸绿 JB + 铜橙斜线 + 米白 NORTHTRACE + 酸绿 PCBA / SZ；文字已转轮廓 |
| [jb-lockup-light.svg](</D:/网站/assets/brand/jb-lockup-light.svg>) | 浅色底组合标：近黑 JB + 铜橙斜线 + 近黑 NORTHTRACE + 深绿 PCBA / SZ；文字已转轮廓 |

组合标中的 NORTHTRACE 与 PCBA / SZ 使用站点现有授权字体（Bebas Neue、IBM Plex Mono）转成矢量轮廓，不依赖访问端字体。主徽记本身是同样结构的独立矢量，可用于不需要文字组合的场合。

### 图标

| 文件 | 用途 |
| --- | --- |
| [jb-icon.svg](</D:/网站/assets/brand/jb-icon.svg>) | 方形图标：墨黑底 + 酸绿 JB + 铜橙斜线；用作 [favicon.svg](</D:/网站/assets/favicon.svg>) 与主屏幕图标的源文件 |
| [jb-icon-1024.png](</D:/网站/assets/brand/jb-icon-1024.png>) · [jb-icon-512.png](</D:/网站/assets/brand/jb-icon-512.png>) | 方形图标 PNG 导出 |
| [apple-touch-icon.png](</D:/网站/assets/apple-touch-icon.png>) | 180×180 iOS 主屏幕图标 |

### 总览

[jb-logo-sheet.png](</D:/网站/docs/screenshots/jb-logo-sheet.png>) — 主徽记、深/浅组合标、应用图标、色板与变体总览。

## 色彩

| 名称 | 色值 | 角色 |
| --- | --- | --- |
| Acid | `#C8F53F` | JB 字母；沿用 Night Fab 酸绿 |
| Copper | `#FF7B47` | 斜线 `/`；与站点重点色、标签和章节标记一致 |
| Ink | `#070C0A` | 浅色底上的 JB 字母、图标底板与主墨色 |
| Bone | `#F1F4ED` | 深底上的 NORTHTRACE 与单色版 |
| Deep green | `#435A17` | 浅底组合标的小字 meta |

## 使用规范

- **首选**：`JB/` 透明底主徽记，酸绿字母 + 铜橙斜线。深色页面上至少保留 **24px** 的徽记高度；header / footer 建议直接使用组合标。
- **留白**：四周至少保留 `0.25 × 徽记高度` 的空白。不要让斜线碰到 NORTHTRACE 或其他文字。
- **保持原样**：不改变 JB 的字体比例、不加重描边、不加渐变、不旋转、不把 `/` 换成别的符号或颜色。斜线是这版标志的核心记忆点。
- **背景**：深色底用 `jb-mark.svg` 或 `jb-lockup-dark.svg`；浅色底用 `jb-mark-ink.svg` 或 `jb-lockup-light.svg`。不要在复杂中间调照片上直接放小号字标；照片上只能使用足够大的 `jb-mark-bone.svg` 并确保对比。
- **最小尺寸**：主徽记建议不小于 24px 高；方形图标在 16px favicon 下仍保留 `JB/` 的读感。印刷请用 SVG 或 1024px PNG。

## 站点应用

- **六个页面的 header**：组合标在左；徽记高度桌面 44px（≤1180px 为 40px，≤700px 为 36px，≤430px 为 34px），NORTHTRACE 用 1.56rem 的 Bebas Neue，`PCBA / SZ` 用 7.5px IBM Plex Mono；窄屏隐藏 meta。当前 header 仍保留原来的 NORTHTRACE 文字品牌，只是把图形标记换成了更轻盈的 `JB/`。
- **六个页面的 footer**：放大的组合标，徽记高度 76px（窄屏依次为 60 / 52 / 46px），NORTHTRACE 用 2.35rem（窄屏依次为 2.05 / 1.85 / 1.7rem）。
- **首页首屏**：`nf-hero__seal` 是透明底 `JB/` 字标，不旋转、不铺底色，宽度 `clamp(128px, 11vw, 160px)`（1440px 时约 158px；≤940px 为 128px，≤700px 为 122px，≤430px 为 110px）。它是 `aria-hidden` 装饰元素，不参与可访问名称。
- **浏览器**：favicon 与 apple-touch-icon 使用方形 `jb-icon.svg`。
- 本版标志是本次重新绘制的原创设计，只使用站点现有授权字体与 Night Fab 色板；未使用资料包中的任何源 LOGO、证书图形或第三方商标。
