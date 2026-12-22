# Asset map · what is on the site and where it came from

This map covers only files that are actually referenced by the three English pages. Everything was derived from the supplied pack; the original ZIP is untouched.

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

## Factory photography

| Site file (`assets/images/factory/`) | What it shows | Source image and crop |
| --- | --- | --- |
| `factory-line-tall.jpg` | Clean crop of a surface-mount line; displays and nameplates are outside the frame | `05-公司-工厂-认证/图片/GKG-G5贴片产线与Dell控制台.jpg`, crop `(2350, 120, 3600, 2140)` |
| `factory-line-wide.jpg` | Clean crop of the same line for wide banners | Same source, crop `(2250, 1120, 3648, 2432)` |
| `factory-operator.jpg` | Operator in a clean assembly area; no visible branding | `05-公司-工厂-认证/图片/GKG与YS24贴片产线双人工位.jpg`, crop `(430, 0, 801, 565)` |

No raw factory photographs are referenced by the site. Only these three reviewed crops in `assets/images/factory/` are used. The blur/grain treatment is applied in CSS.

## Deliberately excluded from the new site

- All source logo files and logo variants (colour, white and wordmark versions).
- Certificate badge icons, certificate scans and other certification artwork. Certifications are plain text labels only.
- Customer / partner portfolio photographs that visibly carried another company’s logo or product name (e.g. the Khadas, StarHub, Allwinner and INTERRA-branded images). They are not used anywhere in the active site.
- Any source-authored Chinese copy. All visible copy on the new pages is written in English.

The old Passport Bazaar site, including its own assets and tests, is preserved separately under `archive/passport-bazaar/` and is not referenced by the new pages.

## Typography

All typefaces are self-hosted WOFF2 files with their license texts under `assets/fonts/licenses/`.

| Direction | Display | Body | Labels / data |
| --- | --- | --- | --- |
| A · Precision Journal | Newsreader (roman + italic) | Manrope | IBM Plex Mono |
| B · Night Fab | Bebas Neue | Space Grotesk | IBM Plex Mono |
| C · Blueprint | Syne | DM Sans | IBM Plex Mono |
| Portal | Newsreader | DM Sans | IBM Plex Mono |

## Other assets

- `assets/favicon.svg` — a new neutral geometric “N” mark created for this build. It is not derived from any source logo.
- `docs/screenshots/` — screenshots captured from the finished pages for the comparison portal and documentation. They show the site itself, not source artwork.
- `styles/base.css`, `styles/editorial.css`, `styles/night-fab.css`, `styles/blueprint.css`, `styles/portal.css` — all CSS is hand-written for this project. No CSS framework is loaded.
- `scripts/app.js` — shared vanilla JavaScript: inline SVG icon sprite, reveal/counter effects, accessible tabs, capability accordion helpers, Board Room switcher, build filter/search, shared product dialog, mobile navigation and the demonstrative RFQ form. No third-party runtime libraries.

## Brand note

The supplied copy is about a real manufacturing operation in Fuyong, Shenzhen. Because the source’s brand identity had to be removed, the pages use **NORTHTRACE** as an invented, neutral presentation brand with a plain text wordmark, and `hello@northtrace.example` as a placeholder email. The `.example` address and concept RFQ form are placeholders: the form validates and confirms in the browser but does **not** transmit data. Replace the brand, email and form endpoint with verified details before any real publication. The figures and capability statements are retained from the supplied copy; they should be re-checked by the business before launch.
