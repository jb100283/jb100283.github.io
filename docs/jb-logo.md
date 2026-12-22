# JB 标志设计说明

## 概念：焊盘上的字母徽记

JB 是站点新的强识别徽记，延续 **Night Fab** 的酸绿、近黑、铜橙和硬朗展示字。它不是把现成字体放进方框，而是用粗笔画 **手工构造的 J 与 B**：

- **J** 的长竖笔从上方落下，在左下角收成弯钩，像一条转到焊盘的走线。
- **B** 由直立的左竖笔和两只碗形组成，黑白交界干净，在较小尺寸下仍能读出。
- 底板沿用印刷电路板（PCB）的**焊盘 / die-cut 拼板**语言：酸绿方块切掉右上与左下两个角，形成辨识度很高的轮廓。
- 右上角的**铜橙圆点**是整枚标志的“过孔 / 注册点”。它是唯一的小暖色点缀，面积很小，但让整枚徽记更有工艺感。
- 主徽记使用纯色、无渐变、无阴影、无细线；UI 中只使用 CSS 做轻微旋转和投影，让徽记像贴在板子/展台上的标签。

标志与 **NORTHTRACE** 的关系是组合品牌：**JB 是徽记，NORTHTRACE 仍是文字品牌名**。两者同时出现在 header / footer。如果以后需要把 JB 变成全新主品牌、替换 NORTHTRACE 站名，可以在这个徽记基础上做第二阶段改名。

## 文件清单

### 图标

| 文件 | 用途 |
| --- | --- |
| [jb-mark.svg](</D:/网站/assets/brand/jb-mark.svg>) | **首选主徽记**：酸绿底板 + 近黑 JB + 铜橙圆点，512×512 viewBox |
| [jb-mark-1024.png](</D:/网站/assets/brand/jb-mark-1024.png>) · [jb-mark-512.png](</D:/网站/assets/brand/jb-mark-512.png>) | 透明背景的 PNG 导出；适合头像、文档与演示 |
| [jb-mark-dark.svg](</D:/网站/assets/brand/jb-mark-dark.svg>) | 深底反向版：近黑底板 + 酸绿描边/字母；在深色与浅色底都能用 |
| [jb-mark-ink.svg](</D:/网站/assets/brand/jb-mark-ink.svg>) | 单色近黑版（透明底），用于浅色纸张、印章或单色印刷 |
| [jb-mark-mono-light.svg](</D:/网站/assets/brand/jb-mark-mono-light.svg>) | 单色米白版（透明底），用于深色背景 |
| [favicon.svg](</D:/网站/assets/favicon.svg>) | 浏览器 favicon，使用主徽记 |
| [apple-touch-icon.png](</D:/网站/assets/apple-touch-icon.png>) | 180×180 iOS 主屏幕图标 |

### 组合标

| 文件 | 用途 |
| --- | --- |
| [jb-lockup-dark.svg](</D:/网站/assets/brand/jb-lockup-dark.svg>) | 深色背景横向组合：主徽记 + NORTHTRACE 文字轮廓 + PCBA / SZ |
| [jb-lockup-light.svg](</D:/网站/assets/brand/jb-lockup-light.svg>) | 浅色背景横向组合：主徽记 + 近黑文字 + 深绿小字 |

组合标中的 **NORTHTRACE** 和 **PCBA / SZ** 均已转为矢量轮廓，不依赖访问者电脑上有无安装 Bebas Neue / IBM Plex Mono。组合标内的文字来自站点现有授权字体，主徽记本身是独立于字体的几何绘制。

### 预览

![JB identity sheet](</D:/网站/docs/screenshots/jb-logo-sheet.png>)

## 色彩

| 名称 | 色值 | 角色 |
| --- | --- | --- |
| Acid | `#C8F53F` | 主底板；Night Fab 的识别色 |
| Ink | `#070C0A` | JB 字母与主文字 |
| Bone | `#F1F4ED` | 深底上的组合标文字 |
| Copper | `#FF7B47` | 右上角过孔圆点；只做点睛 |

浅色底组合标的小字使用压深的 `#435A17`，保证可读性。主徽记本身不需要额外变体来适配背景。

## 使用规范

- **首选**：酸绿主徽记，单独使用或搭配 `NORTHTRACE` 使用都成立。深色站点上不要让徽记太小：建议不小于 **24px**；header 当前为 50px（窄屏自适应到 36px），footer 为 68px，首页首屏是最大 150px 的旋转“贴纸”（1440px 宽时约 137px）。
- **留白**：徽记四周至少保留约 **1/8 底板边长**的空白；不要贴住其他文字或图片边缘。站点中主徽记与文字之间保留 10px 以上间距。
- **不要**：拉伸、压扁、改字母比例、加描边、加渐变、把铜橙圆点改成其他颜色、把字母改成别的字体，或把酸绿徽记放在复杂的中间调照片上。主徽记靠纯色高对比工作。
- **旋转**：首屏贴纸允许轻微顺时针/逆时针旋转（站点用 `-7deg`），但 header / footer 保持水平；不要任意旋转超过 12°。
- **最小尺寸**：16px favicon 下只保留整体轮廓与 JB 的读感，圆点会变得很小，这是预期；正式印刷或大屏展示请使用 SVG 或 1024 PNG。

## 站点应用

- **六个页面的 header**：主徽记 50px 高 + NORTHTRACE 文字标 + PCBA / SZ；600px 左右视口下自动缩小，移动端保持清晰。
- **首页首屏**：`nf-hero__seal` 宽度 `clamp(118px, 9.5vw, 150px)`（1440px 宽时约 137px；≤700px 为 112px，≤430px 为 100px）的旋转贴纸，叠放在 ARM 控制板与酸绿光晕上方，属于装饰元素，不干扰页面可访问名称。
- **六个页面 footer**：放大版主徽记 68px + NORTHTRACE，作为品牌落款。
- **浏览器**：favicon 与 apple-touch-icon 已替换为 JB 主徽记。
- 徽记是这次新增的原创设计，未使用资料包中的任何源公司 logo、证书图形或商标素材。
