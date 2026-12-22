# NORTHTRACE · 一个 PCB 制造故事，三种英文网站风格

根据 `深信大-素材包-20261222.zip` 中的文案与图片，重写并制作了三套**完整、可交互、响应式的英文网站方向**。三套版共用同一份事实与图片资产，但排版、字体、配色、节奏与核心交互完全不同；另有一个中性的对比入口页，方便并排挑选。

**已部署到 GitHub Pages：**

- **在线入口 / 方向对比**：https://jb100283.github.io/
- **A · Precision Journal（杂志编辑风）**：https://jb100283.github.io/editorial.html
- **B · Night Fab（暗夜工业风）**：https://jb100283.github.io/night-fab.html
- **C · Blueprint（明亮蓝图工程师风）**：https://jb100283.github.io/blueprint.html
- **GitHub 源码仓库**：https://github.com/jb100283/jb100283.github.io

本地预览（`npm start` 后）：`http://127.0.0.1:4173/`。公开仓库只包含站点运行文件、字体/图片资产、测试与文档；原始素材包、旧站归档 `archive/`、`_work/` 与 `node_modules/` 仅保留在本地，不随公开仓库发布。下文目录树是本地完整交付结构。

> 品牌说明：因为必须去掉来源 LOGO，三套页面统一使用为本次演示新造的中性文字商标 **NORTHTRACE**，没有图形标志，也不是来源方的真实品牌。邮箱 `hello@northtrace.example` 和询价表单均为占位演示，表单不会发送数据。上线前请替换为经确认的品牌名、邮箱与表单接收端。

---

## 三种方向

| | A · Precision Journal | B · Night Fab | C · Blueprint |
| --- | --- | --- | --- |
| 气质 | 暖调纸感、杂志叙事、克制优雅 | 暗夜黑底、酸性荧光绿、强对比、工业力量感 | 白底坐标纸、钴蓝、工程标注，理性精确 |
| 字体 | Newsreader + Manrope + IBM Plex Mono | Bebas Neue + Space Grotesk + IBM Plex Mono | Syne + DM Sans + IBM Plex Mono |
| 主色 | 象牙纸 `#F3EDE2` · 铁锈红 `#B83A1F` · 森林绿 `#153C34` | 墨黑 `#070C0A` · 酸性绿 `#C8F53F` · 铜橙 `#FF7B47` | 纸白 `#F7FAF8` · 钴蓝 `#0E47F2` · 信号黄 `#FFD43B` · PCB 绿 |
| 版式 | 非对称编辑式网格、相框式产品摄影、衬线斜体章节标题 | 大字号海报式首屏、网格舞台、硬朗数据条与分区 | 线框、1px 规格表、蓝图网格与标注、方形按钮/偏移投影 |
| 核心交互 | 能力手风琴章节（`details`）；作品档案弹窗 | 四项能力 Tab（支持方向键）；“Board Room” 作品切换器（支持方向键） | 能力 Tab；作品**分类筛选 + 实时搜索**、计数、空状态与重置 |
| 适合 | 重视工艺、故事与品牌质感的高端定位 | 想显得更快、更大胆、更有攻击性的挑战者品牌 | 采购、硬件工程师、RFP 驱动的规格型受众 |

三套均包含：首屏、能力/规格、代表作品、行业应用、质量与测试、工厂与历程、询价表单、页脚。三套的导航、产品弹窗、移动菜单和无障碍焦点逻辑共用 `scripts/app.js`，但视觉与信息结构各自独立。

### 共用内容与数据

`data.js` 是唯一的内容来源（`window.NORTHTRACE`）：

- 4 大能力组 × 6 项规格：Fabrication、SMT & Assembly、Materials、Inspection；
- 6 个行业：Industrial Control、Telecom & 5G、IoT & Wireless、Consumer Electronics、Automotive、Medical；
- 5 步流程、6 道质量关卡、7 个发展里程碑、4 行工厂数据；
- 14 个产品素材条目（三种方向分别选取 9 / 8 / 9 个作展示）；
- 认证仅为纯文字标签（ISO 9001:2015、IATF 16949、ISO 14001:2015、UL 796、IPC Class 2/3、RoHS & REACH），没有任何证书图标或奖章图片。

### 可交互部分

- **产品弹窗**：点击任意作品卡片 → 打开项目说明 → 可切换“More reference builds” → 点“Discuss a build like this”自动关闭弹窗、滚动到表单并预填产品名与需求。
- **询价表单**：姓名、工作邮箱、能力、需求的必填与格式校验，错误摘要与字段提示、成功面板、重置；仅在浏览器内演示，不发请求。
- **移动导航**：打开/关闭、点击链接后关闭、Esc 关闭并归还焦点；在 390 / 375 / 320 px 宽度无横向溢出。
- **能力切换**：B、C 的 Tab 支持鼠标、`ArrowLeft/Right/Home/End`；移动端选中的 Tab 会自动滚入视野。
- **Blueprint 索引**：分类 + 搜索可组合；结果计数实时更新；无结果时显示空状态，可一键重置。
- **动效降级**：`prefers-reduced-motion: reduce` 时滚动显现、计数器、跑马灯和悬停位移均静止为最终状态。

---

## 本地运行

要求：Node.js ≥ 20；如果运行自动化测试，需要本机安装 Microsoft Edge 或 Google Chrome。

```powershell
cd D:\网站
npm start
# 打开 http://127.0.0.1:4173/
```

`npm start` 只需要 Node 内置模块，**没有运行时 npm 依赖**。静态服务器默认只绑定 `127.0.0.1:4173`；可设置环境变量 `HOST` / `PORT`。

也可以直接双击 `index.html` 预览，但为了字体加载、CSP 与跟真实站点一致，建议使用本地服务器。部署到任何静态托管时，把下列内容放到站点根目录即可：`index.html`、`editorial.html`、`night-fab.html`、`blueprint.html`、`data.js`、`styles/`、`scripts/app.js`、`assets/`、`docs/screenshots/`。**测试、`node_modules`、`_work` 不需要上线**。

### 自动化测试

```powershell
npm ci                  # 仅安装测试用的两个开发依赖，并运行一次即可
npm test                # 交互测试 + axe 无障碍审计
npm run test:interactions
npm run test:a11y
```

测试使用 `playwright-core` 驱动本机 Edge/Chrome，不会下载浏览器。默认先启动 `npm start`，测试访问 `http://127.0.0.1:4173/`。可用 `SITE_URL`、`BROWSER_PATH` 覆盖地址和浏览器路径。

当前已通过（本地预览与 GitHub Pages 线上地址均已复测）：

- **交互测试：27 / 27 通过，0 运行时错误**。覆盖三种方向的 Tab/手风琴/筛选搜索/弹窗与关联条目切换/表单校验与成功重置/移动导航，以及三套页面和对比入口在 390、375、320 px 下的横向溢出检查与 reduced-motion 检查。
- **axe-core 4.14.1（WCAG 2 A/AA + 2.1 AA + best-practice）：17 个审计状态，0 违规**。状态包含对比入口（桌面/移动）、三套首页（桌面/移动）、各方向产品弹窗（桌面/移动）与移动菜单。
- **线上部署验证**：GitHub Pages 构建状态 `built`，站点、三种方向及引用到的 39 个页面/资产 URL 均返回 HTTP 200；线上交互测试 27/27、axe 17 个状态 0 违规。
- 桌面 1440×1000 与移动 390×844 已逐屏截图目检；三套主页首屏与弹窗截图位于 `docs/screenshots/`。

> 以上是自动化结果与设计审查结论；正式上线前仍应由站点所有者复核文案事实、表单接收方式、隐私说明与品牌使用权。

---

## 目录

```text
D:\网站
├─ index.html                 三种方向的对比入口（中性画廊，不属于 A/B/C 任何一套）
├─ editorial.html             A · Precision Journal
├─ night-fab.html             B · Night Fab
├─ blueprint.html             C · Blueprint
├─ data.js                    window.NORTHTRACE：全部共用文案、规格与 14 个作品
├─ styles/
│  ├─ base.css                重置、设计变量、按钮、表单、弹窗、toast、动效降级
│  ├─ editorial.css           A 主题
│  ├─ night-fab.css           B 主题
│  ├─ blueprint.css           C 主题
│  └─ portal.css              对比入口样式
├─ scripts/
│  ├─ app.js                  共享交互（Tab、手风琴、筛选、弹窗、表单、移动导航、SVG sprite）
│  └─ process-images.py       从素材生成抠图的脚本（需要 Pillow + numpy；用法：python scripts/process-images.py <解压后的素材目录>）
├─ assets/
│  ├─ fonts/                  7 套自托管可变字体 + 7 份 OFL/许可文本
│  ├─ images/products/        14 张透明底 WebP 产品图
│  ├─ images/factory/         3 张去除可见标识后的工厂裁切图
│  └─ favicon.svg             本次新绘的几何 “N” 站点图标
├─ docs/
│  ├─ asset-map.md            每张图片对应素材原图、裁切范围与排除项说明
│  └─ screenshots/            成品主页（桌面/移动）与产品弹窗截图
├─ tests/
│  ├─ interactions.mjs        Playwright 交互/响应式/reduced-motion 测试
│  └─ accessibility.mjs       axe-core 审计
├─ archive/passport-bazaar/   之前那版 Passport Bazaar 文化站（完整保留，不被新站引用）
├─ server.js                  零依赖静态预览服务器
├─ package.json / package-lock.json
└─ 深信大-素材包-20261222.zip 原始素材包（未改动）
```

---

## 内容、LOGO 与图片处理

### 去 LOGO 的做法

1. **完全不引用**素材包里的 LOGO 文件、品牌字样素材、证书图标、证书扫描件、带明显他方标识的客户案例图；这些文件在成品站中没有副本。
2. 新站所有品牌出现处统一改为中性文字商标 **NORTHTRACE**（纯文字，无图形标），Hero、页头、页脚、弹窗和页面 title 一致。
3. 14 张产品图用 `scripts/process-images.py` 抠掉白底，保留透明通道；图上的极小器件丝印/实物标识属于产品实物细节，不是来源公司 LOGO。
4. 工厂图只使用 3 张裁切图：裁切范围刻意避开有 GKG、Dell 等品牌屏幕和铭牌的区域，再用 CSS 降饱和/微调对比与叠加颗粒。未直接引用任何完整素材工厂图。
5. 旧站 `archive/passport-bazaar/` 原样保留作历史归档，新站不链接、不引用它；新站根路径与旧站无关。
6. 英文文案是根据素材包 `文案.md` 及各目录说明**重新撰写/改写**的，不是逐句机翻；图片下的产品名/简介是为适配照片素材而写的参照说明，不宣称是具名客户案例或性能承诺。

更细到文件一级的原图对应关系、裁切坐标与排除清单见 **[docs/asset-map.md](docs/asset-map.md)**。

### 需要保留的声明

- `NORTHTRACE` 是演示用中性品牌，不代表素材来源公司的真实品牌。
- 所有数字与能力表述（45,000 m²、600+ 人、32 层、12 oz、80k CPH、9 条 SMT / 4 条 DIP、98.7%、99.2%、60+ 国家、500,000+ 件等）来自所给素材或其英文改写；正式上线前请企业自行核实最新口径。
- 认证只作为文字陈述保留，不代表本项目获得任何认证，也不构成认证机构背书。
- 字体许可与来源见 `assets/fonts/licenses/` 与 `docs/asset-map.md`。

---

## 设计/技术要点

- 纯静态 HTML + CSS + 原生 JavaScript，无框架、无运行时依赖、无第三方跟踪。
- 7 套字体全部自托管 WOFF2（Newsreader、Manrope、Bebas Neue、Space Grotesk、Syne、DM Sans、IBM Plex Mono），不请求 Google Fonts。
- `scripts/app.js` 为每个主题注入内联 SVG sprite，图标不依赖图标库。
- 语义化地标：每页 `main`、header/nav/footer 与带标签的 `aside`；跳转链接、焦点可见环、`aria-expanded`、`aria-controls`、`aria-selected`、Tab 的 roving `tabindex`、弹窗 `aria-modal` + 焦点回收。
- 三套页面首屏配色对比度均经 axe 检查；原先偏亮的铁锈红与夜场次级文字已调深至 WCAG AA。
- `server.js` 带 CSP、`X-Content-Type-Options` 等基础响应头；仅用于本地预览与静态托管参考。
- 对比入口 `index.html` 为中性设计，不复用 A/B/C 任何一套主题，确保看到的是“三个不同方向”，而不是三套皮肤外加一个偏向某一方的首页。

---

## 已验证的结论（摘要）

| 项目 | 结果 |
| --- | --- |
| 交互用例 | 27 通过 / 0 失败 |
| 运行时错误（console / pageerror） | 0 |
| 横向溢出检查（三套 + 入口 × 390 / 375 / 320px） | 通过 |
| axe WCAG 2 A/AA + 2.1 AA + best-practice | 17 状态，0 违规 |
| reduced-motion 三套首页 | 通过（状态为最终静态呈现） |
| 图片加载失败 | 0 |
| 首屏截图 | 桌面 1440×1000 与移动 390×844 均已目检 |

原始 ZIP `深信大-素材包-20261222.zip` 保持原样，未修改、未重新打包。临时构建目录 `_work/`、中间截图与 `node_modules/` 已清理；重新运行测试只需 `npm ci`。
