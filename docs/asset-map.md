# Asset map · what is on the site and where it came from

This map covers the assets of the final **Night Fab** website (the chosen Direction B). Everything was derived from the supplied pack; the original ZIP is untouched.

## Product cutouts

All product images are WebP with transparent backgrounds, produced by `scripts/process-images.py` from the corresponding source JPGs. Background removal flood-fills only white regions connected to the image border, so light components inside a board are kept.

| Site file (`assets/images/products/`) | English product name | Source image inside the material pack |
| --- | --- | --- |
| `industrial-controller.webp` | Industrial Control Board | `01-工业控制/图片/AN87C196CA18工业控制绿板.jpg` |
| `motor-driver.webp` | Motor Driver Power Stage | `01-工业控制/图片/RoboTiCan-TCR2电机驱动板VNH2SP30.jpg` |
| `rs485-interface.webp` | RS-485 Interface Board | `01-工业控制/图片/RS485通信接口绿板裸板.jpg` |
| `arm-cellular-board.webp` | ARM Control & Cellular Board | `01-工业控制/图片/TI-AM3359与SIM900A黑工控板.jpg` |
| `cellular-iot-node.webp` | Cellular IoT Node | `02-通信与物联网/图片/GSM-A6与STM32物联网绿板.jpg` |
| `gps-telemetry.webp` | GPS & SD Telemetry Module | `02-通信与物联网/图片/带GPS与SD卡槽通信模块PCB.jpg` |
| `antenna-array.webp` | Four-Element Microstrip Antenna Array | `02-通信与物联网/图片/四单元微带贴片天线阵列.jpg` |
| `audio-amplifier.webp` | Stereo Audio Amplifier Board | `03-消费电子与音频/图片/AudioScape-760-v2音频板侧视.jpg` |
| `octagonal-led-board.webp` | Octagonal LED Evaluation Board | `03-消费电子与音频/图片/黑色八边形曼陀罗图案开发板.jpg` |
| `optical-dac-board.webp` | Optical-to-Analog Converter Board | `04-通用PCB工艺/图片/Darell-Tan光转模拟转换器pcb-v1.jpg` |
| `five-mask-set.webp` | Five-Color Solder Mask Set | `04-通用PCB工艺/图片/五色阻焊同款裸板扇形展示.jpg` |
| `flex-interconnect.webp` | Flexible Printed Circuit | `04-通用PCB工艺/图片/橙色异形FPC软板.jpg` |
| `rigid-flex-board.webp` | Rigid-Flex Interconnect Board | `04-通用PCB工艺/图片/绿板软硬结合板FPC互联.jpg` |
| `multilayer-stack.webp` | Multilayer Production Stack | `04-通用PCB工艺/图片/一摞绿色裸板侧视.jpg` |

Notes:

- English product names and descriptions are editorially written labels for the visual references; they describe the visible board type. They are not manufacturer part numbers or performance guarantees. The small print in each product dialog says so explicitly.
- Tiny component markings and connector silkscreen on the photographed boards are incidental physical details, not company branding, certification graphics or logo files.
- The “photo library” products are presented as **reference builds**, not as named customer case studies.
- **All 14 cutouts are now in the main Board Room list** (expanded from 8). They also supply the “More reference builds” suggestions inside each product dialog.

## Factory photography

| Site file (`assets/images/factory/`) | What it shows | Source image and crop |
| --- | --- | --- |
| `factory-line-tall.jpg` | Clean crop of a surface-mount line; displays and nameplates are outside the frame | `05-公司-工厂-认证/图片/GKG-G5贴片产线与Dell控制台.jpg`, crop `(2350, 120, 3600, 2140)` |
| `factory-line-wide.jpg` | Clean crop of the same line for wide banners | Same source, crop `(2250, 1120, 3648, 2432)` |
| `factory-operator.jpg` | Operator in a clean assembly area; no visible branding | `05-公司-工厂-认证/图片/GKG与YS24贴片产线双人工位.jpg`, crop `(430, 0, 801, 565)` |

Three reviewed greyscale-treated crops above are on the homepage/factory page; CSS supplies the desaturation and grain. Four additional **colour** factory photographs were added in the page-expansion pass:

| Site file (`assets/images/factory/`) | What it shows | Source image |
| --- | --- | --- |
| `factory-oven-glow.webp` | PCB panels in an amber-lit process machine | `07-更多工厂实拍/1_HOME(确认版)_轮播车间图_IMG_6544_-_万能看图王.webp` |
| `factory-panel-line.webp` | Green panels crossing a wet process line | `07-更多工厂实拍/1_HOME(确认版)_轮播车间图_IMG_6672_-_万能看图王.webp` |
| `factory-aging-test.webp` | Red-lit aging/burn-in racks with a technician | `07-更多工厂实拍/1_HOME_轮播车间图_PCBA主要生产流程_PCBA-Aging_Test.webp` |
| `factory-array-stack.webp` | Tall stacks of finished green boards in racks | `07-更多工厂实拍/1_HOME_轮播车间图_PCBA主要生产流程_PCBA-Array.webp` |

These are re-encoded WebP copies of the supplied photographs, not retouched composites. They were reviewed at full size for prominent company logos/nameplates; no source company logo is used. Raw factory originals remain only in the material pack, not in the deployed site.

## Colour board photographs (added in the expansion pass)

These ten large colour photographs live under `assets/images/colour/`. The first seven form the “Colour Index” gallery on the homepage; the last three appear in the Finish library on `capabilities.html`. They were processed by `scripts/process-colour-images.py` (Pillow, WebP quality 88) from the `06-更多产品实拍` folder of the original pack.

| Site file (`assets/images/colour/`) | Where it appears | Source image inside the material pack |
| --- | --- | --- |
| `red-solder-mask.webp` | Homepage · Colour Index C/01 | `06-更多产品实拍/网站参考_PCB_DSC02494.webp` |
| `blue-solder-mask.webp` | Homepage · Colour Index C/02 | `06-更多产品实拍/网站参考_PCB_DSC02500.webp` |
| `gold-on-green-array.webp` | Homepage · Colour Index C/03 | `06-更多产品实拍/定制客户提供资料模板_(3)_定制客户提供资料模板_3.主推产品_IMG_0660.webp` |
| `amber-flex.webp` | Homepage · Colour Index C/04 | `06-更多产品实拍/新版网页_原图_DSC00215.webp` |
| `multi-mask-stack.webp` | Homepage · Colour Index C/05 | `06-更多产品实拍/新版网页_原图_DSC00231.webp` |
| `white-solder-mask.webp` | Homepage · Colour Index C/06 | `06-更多产品实拍/网站参考_PCB_DSC02490.webp` |
| `black-gold-panel.webp` | Homepage · Colour Index C/07 | `06-更多产品实拍/网站参考_PCB_DSC02488.webp` |
| `gold-rf-pads.webp` | Capabilities · Finish library 01 | `06-更多产品实拍/新版网页_原图_DSC00203.webp` |
| `green-mask-panel.webp` | Capabilities · Finish library 02 | `06-更多产品实拍/网站参考_PCB_DSC02479.webp` |
| `high-density-gold.webp` | Capabilities · Finish library 03 | `06-更多产品实拍/定制客户提供资料模板_(3)_定制客户提供资料模板_3.主推产品_IMG_0658.webp` |

Alt text and visible captions describe what is shown (red/blue/white/black solder mask, amber flex, gold-coloured pads) rather than claiming a specific production finish from a photograph. The site notes that colours/finishes are visual examples and that the fabrication drawing controls.

## Deliberately excluded from the new site

- All source logo files and logo variants (colour, white and wordmark versions).
- Certificate badge icons, certificate scans and other certification artwork. Certifications are plain text labels only.
- Customer / partner portfolio photographs that visibly carried another company’s logo or product name (e.g. the Khadas, StarHub, Allwinner and INTERRA-branded images). They are not used anywhere in the active site.
- Any source-authored Chinese copy. All visible copy on the new pages is written in English.

The old Passport Bazaar site, including its own assets and tests, is preserved separately under `archive/passport-bazaar/` and is not referenced by the final site. The pre-choice comparison version (portal, Direction A and Direction C, their styles and old tests) is preserved locally under `archive/three-directions/`; neither archive folder is deployed to GitHub Pages.

## Typography

All typefaces are self-hosted WOFF2 files with their license texts under `assets/fonts/licenses/`.

| Role | Typeface | Files in `assets/fonts/` |
| --- | --- | --- |
| Display | Bebas Neue | `bebas-neue-*.woff2` |
| Body | Space Grotesk | `space-grotesk-*.woff2` |
| Labels / data | IBM Plex Mono | `ibm-plex-mono-*.woff2` |

The final page loads only these three families. The font files for the archived directions (Newsreader, Manrope, Syne, DM Sans) are still shipped under `assets/fonts/` with their licenses so the local archive can be restored without re-downloading anything.

## Other assets

- **JB/ monogram (second pass)** — the first boxed/sticker mark was replaced with a tighter typographic identity in the site's own voice: Bebas Neue `JB` in acid green followed by a copper slash that echoes the site’s existing `/` separators. It uses outlines from the site's already-licensed Bebas Neue and IBM Plex Mono files. Primary files: `assets/brand/jb-mark.svg` (transparent acid + copper), `jb-mark-bone.svg`, `jb-mark-ink.svg`, `jb-mark-mono-light.svg`, `jb-mark-mono-ink.svg`, lockups `jb-lockup-dark.svg` / `jb-lockup-light.svg`, transparent PNGs `jb-mark-1024.png` / `jb-mark-512.png`, and square app-icon source `jb-icon.svg` with `jb-icon-1024.png` / `jb-icon-512.png`. No source logo, third-party mark or unlicensed font is used. Full rationale and usage rules: `docs/jb-logo.md`.
- `assets/favicon.svg` — the square JB/ app icon (replaces the earlier neutral “N” and the first-pass boxed mark); `assets/apple-touch-icon.png` is the 180×180 export of that icon.
- `docs/screenshots/` — current Night Fab homepage at desktop/mobile sizes, its product dialog, `home-colour.png` (Colour Index gallery), and `jb-logo-sheet.png` (JB identity sheet). They show the site and the new original artwork, not source artwork.
- `styles/base.css`, `styles/night-fab.css` — all active CSS is hand-written for this project. No CSS framework is loaded. `night-fab.css` now includes the JB mark sizes, hover treatment, hero seal and footer lockup. The archived CSS for Directions A/C lives only under `archive/three-directions/styles/`.
- `scripts/app.js` — vanilla JavaScript for the final Night Fab page: inline SVG icon sprite, reveal/counter effects, accessible capability tabs, 14-item Board Room switcher, shared product dialog, Colour Index lightbox dialog, mobile navigation and the live email-delivery RFQ form (FormSubmit AJAX with a no-JS POST fallback). No third-party runtime libraries are loaded. The file also retains the code paths for the archived directions so the local archive keeps working.

## Brand note

The supplied copy is about a real manufacturing operation in Fuyong, Shenzhen. Because the source’s brand identity had to be removed, the final site uses **NORTHTRACE** as an invented, neutral presentation brand. It now appears beside the original **JB/** monogram as a combination mark: 44px-high mark in the desktop header (34–44px responsive), 76px in the footer, and a transparent, unrotated homepage-hero wordmark up to 160px, plus a square JB/ favicon and apple-touch-icon. The site email was changed from the `.example` placeholder to `18340426@qq.com`. All six inquiry forms follow the supplied `sxd25-询盘接入-只需要填写名字.md` contract: on each valid submission they (1) send the inquiry via FormSubmit AJAX to the QQ inbox and (2) POST `{source:"云汉", name, email, company, message, site_url, page, _honey}` to the class inquiry endpoint `https://inquiry-proxy.cpu152650311.workers.dev/inquiry`. The form uses only name, email, company and message; no `mailto:` links remain on the pages. The recipient must click the one-time FormSubmit activation link sent to that mailbox before email copies are forwarded. The figures and capability statements are retained from the supplied copy; they should be re-checked by the business before launch.
