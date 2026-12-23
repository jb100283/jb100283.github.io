# JB × NORTHTRACE · Night Fab

**已上线：https://jb100283.github.io/**  
源码仓库：https://github.com/jb100283/jb100283.github.io  
本地预览（`npm start` 后）：http://127.0.0.1:4173/

在一个 PCB 制造故事的三种英文提案中，最终选定 **B · Night Fab**。现在根首页就是这套暗夜工业风页面；原来的 A/B/C 切换条、Edition B 标注、对比入口以及页脚的 Editions 栏已去掉，替换为地点/认证信息栏与 Contact 页脚，使它成为一套完整、可对外使用的官网首页，而不是设计提案展示页。

**导航栏的五个栏目现在各自是独立页面**：Capabilities、Builds、Industries、Quality、Factory。桌面导航、移动导航和页脚 Explore 链接都指向各自的 HTML 页面；每个页面有独立 URL、标题、面包屑、当前导航高亮和表单，首页保留完整概览。

**内容扩充：**首页新增 **Colour Index**——7 张资料包彩图作为大图，点击可开灯箱并切换；五个栏目页各自增加新的内容区块（Finish library、Reading a build file、Environment-fit matrix、The record、The floor in colour + Line card），Board Room 从 8 个扩展到全部 14 个产品素材。

**标志第二版：**上一版粗重的方盒徽记已撤下。新版是沿用站点 Bebas Neue 展示字形的 **JB/** 字标：酸绿 `JB` + 铜橙斜线，与 `PCBA / SZ`、`FIG. 08 / …` 的斜线分隔语言一致。已用于六个页面的 header / footer、首页首屏的透明大字（不旋转、不铺底色）、favicon 与 apple-touch-icon。设计、文件清单和使用规范见 [docs/jb-logo.md](docs/jb-logo.md)。

Night Fab 用墨黑底、酸性荧光绿、铜橙与大字号的 Bebas Neue 做成一块“通电的板”：32 层、12 oz、80,000 CPH 这些数字成为画面的主角，再用克制的等宽字体标签和线框把工业感收住。其余两套方案与对比入口已完整归档到本地 `archive/three-directions/`，不会出现在公开网站上。

> 品牌说明：来源 LOGO 已全部去除。站点使用本次新造的 **NORTHTRACE** 文字商标，现与本轮原创的 **JB/** 字标组成 **JB × NORTHTRACE** 品牌组合。邮箱已更新为 `18340426@qq.com`；询价表单按 sxd25 文档同时提交到 FormSubmit（发到该邮箱）和班级统一询盘系统（`source=云汉`）。首次投递前需在 QQ 邮箱点击 FormSubmit 发送的一次性激活链接。

---

## 页面结构

| 导航 | 页面文件 | 地址 | 页面主体 |
| --- | --- | --- | --- |
| Home | `index.html` | https://jb100283.github.io/ | 完整品牌首页：Hero、数据、**7 张彩图大图图库（可开灯箱）**、能力概览、14 个作品、行业、质量、工厂、询价 |
| Capabilities | `capabilities.html` | https://jb100283.github.io/capabilities.html | 四项能力 Tab + 每项 6 格规格 + **Finish library 三张彩色板图** |
| Builds | `builds.html` | https://jb100283.github.io/builds.html | The Board Room **14 个作品**切换器 + 产品弹窗 + **Reading a build file 三步指南** + 询价 |
| Industries | `industries.html` | https://jb100283.github.io/industries.html | 6 个行业应用卡片 + **Environment-fit 六行矩阵**（板子面对什么 / 工艺如何回应） |
| Quality | `quality.html` | https://jb100283.github.io/quality.html | 质量主张、100% SPI/AOI/3× 检验、6 道质量关卡、工厂照片 + **The record 四张证据卡片** |
| Factory | `factory.html` | https://jb100283.github.io/factory.html | 45,000 m² 园区、工厂数据、发展历程、5 步流程 + **四张彩色车间大图 + Line card** |

每个栏目页都复用了同一套 topbar、固定页头、面包屑（Home / 当前页）、询价区与页脚；当前栏目在桌面导航、移动菜单和页脚中均有 `aria-current="page"` 与酸绿色高亮。`builds.html` 的产品弹窗预填会滚动到该页面自己的询价表单，不离开当前页面。

### 首页区块

| 区块 | 内容与特点 |
| --- | --- |
| 顶栏 | Fuyong, Shenzhen · 22.67°N / 113.82°E · ISO 9001:2015 / IATF 16949 |
| 首屏 | “Power at the board.” 超大标题、酸绿色光晕、ARM 控制板抠图、标注、扫描线、信息跑马灯 |
| 数据条 | 32 层 / 80,000 CPH / 800 万点/日 / 99.2% 准时交付，进入视口时数字滚动 |
| Colour Index | **新增**：7 张来自资料包的彩色电路板实拍大图；红、蓝、金绿、琥珀软板、多彩叠板、白阻焊、黑金七种视觉；点击开大图灯箱，可上一张/下一张或方向键切换 |
| Capabilities | 四项能力 Tab：Fabrication、SMT & Assembly、Materials、Inspection；每项 6 格规格，支持方向键、Home/End |
| The Board Room | **14 个作品**切换器：左列编号索引，右侧大图 + 简介 + 标签；支持上下方向键，可打开完整项目弹窗 |
| Industries | 6 个行业应用卡片，悬停高亮 |
| Quality | 100% SPI、100% AOI、3× 独立检验、6 道质量关卡、工厂局部照片 |
| The Floor | 45,000 m² 园区宽幅工厂图、4 项工厂数据、发展历程、5 步制造流程 |
| Quote | 询价表单：姓名、邮箱、公司、项目简述（sxd25 接入只用 name / email / company / message）；实时校验、双路异步提交（QQ 邮箱 + 班级统一询盘系统）、发送中/失败提示、成功状态、重置 |
| 页脚 | Explore / Contact / Credentials 三栏 + 品牌说明，Back to top |

### 交互与无障碍

- **共享产品弹窗**：点击任意作品或 Board Room 的 “Open the build file” → 显示规格与应用 → More reference builds 可原地切换（来自完整 14 张产品素材库）→ “Discuss a build like this” 预填当前页面的询价表单并滚动到报价区。
- **Colour Index 灯箱**：首页 7 张大图可点击打开原生 `<dialog>`；支持上一张/下一张按钮、`ArrowLeft` / `ArrowRight`、Esc 关闭、背景点击关闭；关闭后焦点回到触发它的图片按钮。
- **表单（sxd25 接入）**：表单保留姓名、邮箱、公司（可选）、项目简述四个字段；必填校验、邮箱格式校验、聚焦第一个错误字段。有效提交同时做两件事：① FormSubmit AJAX 向 `18340426@qq.com` 发邮件（主题 `网站询盘 · 姓名`）；② JSON POST 到班级统一询盘系统 `https://inquiry-proxy.cpu152650311.workers.dev/inquiry`，`source` 固定为 `云汉`，并带上 `site_url`、`page`、`honey` 等字段。提交时禁用按钮、显示 Sending...；两路完成后按班级系统返回显示成功面板（精确文案 `Thank you — your inquiry has been received.`）或失败信息，并保留填写内容；成功后显示带姓名的成功面板与重置。表单带 honeypot 蜜罐字段，页面不再有 `mailto:` 链接，邮箱只以纯文本显示；保留 no-JS 时提交到 FormSubmit 的原生 POST 回退。
- **跨页面导航**：点击导航项进入对应独立 URL 并高亮当前栏目；页脚 Explore 与品牌文字链回首页；移动菜单列出五个页面链接，点击后完成页面跳转。
- **移动端**：导航开合、链接/按钮点击后自动关闭、Esc 关闭并归还焦点；六个页面在 390 / 375 / 320 px 均无横向溢出。
- **Tab**：支持鼠标点击与 `ArrowLeft/Right/Up/Down`、`Home/End`；移动端选中的 Tab 自动滚入视野，初始化时不再触发页面自动滚动。
- **动效降级**：`prefers-reduced-motion: reduce` 下显现动画、计数器、跑马灯与悬停位移静止为最终状态。
- **无障碍**：语义地标、skip link、可见焦点、`aria-expanded` / `aria-selected` / `aria-pressed`、弹窗 `aria-modal` 与焦点回归；配对比度调深的次级文字与酸绿强调色。

---

## 运行与测试

要求：Node.js ≥ 20；运行自动化测试还需要本机 Edge 或 Chrome。

```powershell
cd D:\网站
npm start                 # http://127.0.0.1:4173/
npm ci                    # 仅两个开发依赖：playwright-core、axe-core
npm test                  # 交互测试 + axe 无障碍审计
```

`npm start` 不需要运行时 npm 依赖，只需要 Node 内置模块；默认只绑定 `127.0.0.1:4173`，可设置 `HOST` / `PORT`。测试默认访问本地 `http://127.0.0.1:4173/`，可设置 `SITE_URL`（例如 `https://jb100283.github.io/`）对线上复测，或用 `BROWSER_PATH` 指定浏览器路径。

当前测试结果（本地与 GitHub Pages 线上地址均已通过）：

- **交互 / 响应式 / reduced-motion：17 / 17 通过，0 运行时错误**。覆盖首页结构、**JB 徽记在 header / footer / 首屏加载与品牌可访问名称**、**Colour Index 七图灯箱（点击、下一张/上一张、方向键、Esc、焦点归还）**、能力 Tab、14 项 Board Room 点击与方向键、产品弹窗切换与 RFQ 预填、表单校验、拦截并校验 FormSubmit 邮件请求与班级系统请求（含 `source=云汉` 与字段完整性）、成功/重置与失败状态、页面无 `mailto:` 链接、Esc 关闭并归还焦点、五个导航目标页的独立标题/面包屑/当前项/新增内容、点击导航跳转、Builds 页弹窗与 RFQ、移动端初始不跳滚动、移动菜单跨页跳转、六页 × 390/375/320 无横向溢出、reduced-motion。
- **axe-core 4.14.1（WCAG 2 A/AA + 2.1 AA + best-practice）：17 个审计状态，0 违规**。状态：六个页面 × 桌面/移动共 12 个初始状态，首页桌面/移动产品弹窗 + 彩色灯箱共 4 个状态，加首页移动导航 1 个状态。栏目页使用 `sr-only` 的 h1 + 章节 h2，保持正确的标题层级。
- 桌面 1440×1000 与移动 390×844 已截图目检；图片加载失败为 0。
- GitHub Pages 已启用并强制 HTTPS；加入询盘接入后的线上复测与本地一致：六个页面全部返回 HTTP 200，交互 17/17、axe 17 个状态 0 违规（测试对线上网络瞬时重置做了有限的加载重试）。
- **询盘真实端点验证：**FormSubmit 邮箱端点已从线上页面真实请求，返回 `{"success":"true","message":"The form was submitted successfully."}`（HTTP 200 / CORS 通过；本机到 FormSubmit 约 49 秒，因此请求超时设为 90 秒并启用 keepalive；邮件是否进入 QQ 收件箱以邮箱为准）。班级统一询盘系统已用 `Name=TEST-01`、`Message=TEST from 云汉`、`source=云汉` 做真实 POST：HTTP 200，返回 `{"success":true,"message":"询盘已收到，我们会尽快回复！","debug":{"google_sheets":true,...}}`。本机网络访问 `workers.dev` 超时，这条测试由 GitHub Actions runner 发出并取回回执；浏览器端同一 payload 和成功/失败分支由自动化 mock 测试覆盖。

> 以上是自动化与人工检查结论；正式上线前仍应由站点所有者核实文案数字、表单接收端、隐私说明与品牌使用。

---

## 目录

```text
D:\网站
├─ index.html                 最终首页（Night Fab，根路径）
├─ capabilities.html          导航 01 · 能力矩阵
├─ builds.html                导航 02 · The Board Room
├─ industries.html            导航 03 · 行业应用
├─ quality.html               导航 04 · 质量与测试
├─ factory.html               导航 05 · 工厂与流程
├─ data.js                    window.NORTHTRACE：共用文案、4 组能力 × 6 规格、6 行业、
│                             6 质量关卡、5 步流程、7 里程碑、14 个产品素材条目
├─ styles/
│  ├─ base.css                重置、变量、按钮、表单、弹窗、reveal、reduced-motion
│  └─ night-fab.css           最终主题样式（含 JB 徽记在 header / footer / 首屏的应用）
├─ scripts/
│  ├─ app.js                  Tab、Board Room、弹窗、表单、移动导航、sprite、计数/显现
│  ├─ process-images.py       14 张抠图 + 3 张工厂裁切图生成脚本（Pillow + numpy）
│  └─ process-colour-images.py 彩图图库 + 4 张彩色车间图的来源、重编码脚本（Pillow）
├─ assets/
│  ├─ favicon.svg             JB/ 方形图标 SVG favicon
│  ├─ apple-touch-icon.png    180×180 JB 主屏幕图标
│  ├─ brand/                  JB 徽记 SVG / PNG 与深浅底横向组合标
│  ├─ fonts/                  Bebas Neue / Space Grotesk / IBM Plex Mono 为现行使用；
│  │                          其余归档主题字体与全部 OFL 许可文本一并保留
│  └─ images/
│     ├─ products/            14 张透明底 WebP 产品图（全部进入 Board Room + 弹窗关联）
│     ├─ colour/              10 张彩色电路板大图（首页 7 张 + Finish library 3 张）
│     └─ factory/             3 张已去除可见标识的旧裁切图 + 4 张新增彩色车间图
├─ docs/
│  ├─ asset-map.md            图片来源、裁切坐标、排除项
│  ├─ jb-logo.md              JB 标志概念、文件清单、色值与使用规范
│  └─ screenshots/            home-desktop.png · home-mobile.png · home-dialog.png · home-colour.png · jb-logo-sheet.png
├─ tests/
│  ├─ interactions.mjs        Playwright 交互、响应式与动效降级测试
│  └─ accessibility.mjs       axe-core 审计
├─ server.js                  零依赖本地静态预览服务器（含 CSP 等基础头）
├─ package.json / package-lock.json
├─ .gitignore / .nojekyll
├─ archive/                   仅本地、被 .gitignore 排除、不上线：
│  ├─ three-directions/       选定 B 之前的完整 A/B/C + 对比入口备份
│  └─ passport-bazaar/        上一版 Passport Bazaar 文化站
└─ 深信大-素材包-20261222.zip 原始素材包（未改动，本地保留，不上线）
```

公开仓库只包含可运行站点、素材、测试与文档；`archive/`、原始 ZIP、`_work/`、`node_modules/` 不发布。原文的三方向说明备份在 `archive/three-directions/README.md`。

---

## 图片来源与去 LOGO 说明

- **产品图**：14 张由 `scripts/process-images.py` 从原始 JPG 抠出透明底并转 WebP；背景识别只处理与画面边缘连通的白色区域，保留板内浅色器件。产品英文名/规格为基于可见板型的编辑命名，不是厂商料号或性能承诺；弹窗内有免责声明。
- **工厂图**：只使用 3 张裁切图（`factory-line-tall.jpg`、`factory-line-wide.jpg`、`factory-operator.jpg`），裁切区域避开设备屏幕、品牌铭牌与标识，再用 CSS 做降饱和、微对比和颗粒叠层。完整工厂原图不上线。
- **完全不用**：来源 LOGO 文件及变体、证书徽章、证书扫描件、带明显他方品牌的客户案例图片、中文原文。
- **品牌**：来源 LOGO 全部去除；使用新造 **NORTHTRACE** 文字商标，并加入本轮原创的 **JB** 图形徽记组成组合标（徽记与组合标文件见 [docs/jb-logo.md](docs/jb-logo.md)）。认证仅保留纯文字标签，不含认证机构图形。
- **图片实物丝印**：板上极小的器件/连接器丝印是产品照片的物理细节，不是来源公司 LOGO；如要求“绝对零他方字样”，需重新拍摄或对具体板子做局部修图，本交付未逐一抹除元件小字。
- 具体原图对应、裁切坐标见 [docs/asset-map.md](docs/asset-map.md)。

### GitHub Pages 部署

- 仓库：`jb100283/jb100283.github.io`（公开）；Pages source = `main` / `/`，构建方式为 legacy；`https_enforced: true`。
- 首次发布通过 GitHub REST API 完成（当前网络直连 `github.com` 的 Git 智能 HTTPS 会被重置，但 `api.github.com` 与 Pages 站点正常）。本机不再保留 `.git` 与部署脚本；后续可直接在 GitHub 网页编辑，或在本机 `git clone` 后按常规流程部署。
- 部署凭证只保存在 Windows 用户环境变量 `GITHUB_TOKEN` 与 `GH_TOKEN` 中，没有写入仓库。
- 站点全部为静态文件，任何静态托管也可直接使用；`server.js` 仅用于本地预览。

---

## 已知边界

- 数字（45,000 m²、600+ 人、32 层、12 oz、80,000 CPH、800 万点/日、98.7%、99.2%、60+ 国家、500,000+ 件等）与能力陈述来自所给素材及其英文改写；未独立核验，上线前请企业确认最新口径。
- 询价表单按 sxd25 文档同时调用第三方 FormSubmit（发到 `18340426@qq.com`）与班级统一询盘系统（`source=云汉`）。FormSubmit 端点已返回成功；班级系统已返回 `success:true` 且 `google_sheets:true`。本机运行环境访问 Cloudflare `workers.dev` 超时，所以从访客浏览器到班级系统的这一段需要在可访问 Workers 的网络里确认；正式使用前请核对两方第三方的数据与隐私条款。若邮箱未收到测试邮件，请在 QQ 邮箱搜索 FormSubmit 并点击激活链接（邮件到件可能延迟）。
- NORTHTRACE 为本次演示的虚构品牌，不代表素材来源方；产品名与认证标志权利归其各自所有者。
- 字体全部自托管 WOFF2，许可文本在 `assets/fonts/licenses/`；不请求 Google Fonts，不加载第三方脚本或统计。
