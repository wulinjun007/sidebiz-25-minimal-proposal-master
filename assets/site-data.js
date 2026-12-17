/* 自动生成：python3 _build_site.py */
window.SITE_DATA = {
 "meta": {
  "builtAt": "2026-12-18 00:34",
  "repo": "https://github.com/wulinjun007/sidebiz-25-minimal-proposal-master",
  "live": "https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/",
  "queried": "2026-12-17 10:28:18 – 10:29:29",
  "tz": "Asia/Shanghai"
 },
 "repos": [
  {
   "name": "gitbrent/PptxGenJS",
   "url": "https://github.com/gitbrent/PptxGenJS",
   "sha": "3c9ec1b",
   "date": "2025-06-26",
   "stars": 6479,
   "lic": "MIT",
   "fit": 37,
   "deliv": 24,
   "verif": 24,
   "maint": 8,
   "score": 93,
   "status": "实测通过",
   "mech": "在浏览器或 Node 里用 JS 生成 .pptx，支持 defineSlideMaster 定义母版和占位符",
   "borrow": "网页工具里按参数实时生成带母版的 PPTX，买家打开后在“版式”里能看到 7 个中文母版",
   "where": "PPTX 导出",
   "ev": "t3：浏览器导出 3 组参数的 PPTX，LibreOffice 26.8 打开转 PDF 得 7 页；标题左对齐问题首轮看图发现并修复",
   "cmd": "cd trials && npm i pptxgenjs@4 && node t4_export.mjs && node t3_top3.mjs",
   "ctrl": "浏览器包需要 JSZip（bundle 版已含）；Node 下用 CJS 版；最新 commit 在 2025-06，发布节奏放缓",
   "msg": "Merge pull request #1401 from gitbrent/version-401",
   "rank": 1
  },
  {
   "name": "style-dictionary/style-dictionary",
   "url": "https://github.com/style-dictionary/style-dictionary",
   "sha": "539ed7f",
   "date": "2026-12-16",
   "stars": 4946,
   "lic": "Apache-2.0",
   "fit": 33,
   "deliv": 22,
   "verif": 24,
   "maint": 10,
   "score": 89,
   "status": "实测通过",
   "mech": "把一份 token JSON 编译成 CSS 变量、JS、iOS、Android 等多种格式",
   "borrow": "导出的 DTCG token 用它编译成 CSS 变量，验证 token 能被工具链消费；套装里可附 CSS 版",
   "where": "token 导出校验",
   "ev": "t3：5.8.1 读入导出的 token，输出 --grid-gutter: 32.4px、--size-h1: 57px、金箔色和字体栈",
   "cmd": "cd trials && npm i style-dictionary@5 && node t3_top3.mjs",
   "ctrl": "5.x 是 ESM，package.json 子路径不能 require（首轮报错已改）",
   "msg": "chore: release (#1823)",
   "rank": 2
  },
  {
   "name": "scanny/python-pptx",
   "url": "https://github.com/scanny/python-pptx",
   "sha": "278b47b",
   "date": "2024-08-08",
   "stars": 3616,
   "lic": "MIT",
   "fit": 34,
   "deliv": 23,
   "verif": 24,
   "maint": 7,
   "score": 88,
   "status": "实测通过",
   "mech": "Python 读写 .pptx，能读母版名称、占位符位置和备注",
   "borrow": "作为独立的第二个解析器读回导出文件，核对版式名称、占位图坐标和替换说明",
   "where": "PPTX 读回核对",
   "ev": "t3：读回 7 张示例页、7 个中文母版名，封面占位图坐标和网格计算相差 <0.05pt，3 组参数都通过",
   "cmd": "cd trials && pip install python-pptx && node t3_top3.mjs   # 内部调用 python3 t3_pptx.py",
   "ctrl": "最新 commit 2024-08；只做读回，不用它生成",
   "msg": "fix(enum): replace read-only enum values",
   "rank": 3
  },
  {
   "name": "LibreOffice/core",
   "url": "https://github.com/LibreOffice/core",
   "sha": "a15d10e",
   "date": "2026-12-17",
   "stars": 4800,
   "lic": "MPL-2.0 / GPL-3.0",
   "fit": 25,
   "deliv": 18,
   "verif": 23,
   "maint": 9,
   "score": 75,
   "status": "实测通过",
   "mech": "开源办公套件，headless 模式能把 PPTX 转成 PDF",
   "borrow": "代替手头没有的 PowerPoint / Keynote 做“能不能打开”的第三方验证",
   "where": "打开验证",
   "ev": "t3：soffice --headless --convert-to pdf 转出 7 页，页面 960.009×540（1/100mm 取整误差，已记录）",
   "cmd": "soffice -env:UserInstallation=file:///tmp/lo --headless --convert-to pdf exports/*.pptx",
   "ctrl": "GitHub 字段显示 GPL-3.0，官方许可页写 MPL-2.0；只当验证工具用，不分发",
   "msg": "update credits",
   "rank": 4
  },
  {
   "name": "tokens-studio/figma-plugin",
   "url": "https://github.com/tokens-studio/figma-plugin",
   "sha": "91e9d6c",
   "date": "2026-12-14",
   "stars": 1639,
   "lic": "MIT",
   "fit": 32,
   "deliv": 22,
   "verif": 12,
   "maint": 9,
   "score": 75,
   "status": "受限",
   "mech": "Figma 插件，导入 JSON token 后生成 Figma Variables / Styles",
   "borrow": "买家在 Figma 里用它导入 tokens.json，得到边距、栏距、字号变量",
   "where": "Figma 导入路径",
   "ev": "受限：导入要在 Figma 桌面端里装插件操作，本次不在你的 Figma 里建文件；只核对了 README 支持 DTCG 格式",
   "cmd": "Figma → 插件 → Tokens Studio → Load from file → 选 tokens.json → Create Variables",
   "ctrl": "新版 DTCG 把 dimension 写成 {value, unit} 对象，插件对这种写法的支持本次未实测；交付前先用示例文件试导一次",
   "msg": "docs: add security policy (#4051)",
   "rank": 5
  },
  {
   "name": "Hopding/pdf-lib",
   "url": "https://github.com/Hopding/pdf-lib",
   "sha": "93dd36e",
   "date": "2021-11-12",
   "stars": 8724,
   "lic": "MIT",
   "fit": 26,
   "deliv": 18,
   "verif": 23,
   "maint": 5,
   "score": 72,
   "status": "实测通过",
   "mech": "纯 JS 创建和解析 PDF",
   "borrow": "作为第三方解析器加载自写的网格规格 PDF，核对页数和尺寸",
   "where": "PDF 交叉校验",
   "ev": "t3：PDFDocument.load 读出 8 页 960×540；4:3、A3 两组也对",
   "cmd": "cd trials && npm i pdf-lib && node t3_top3.mjs",
   "ctrl": "最新 commit 2021-11，长期未维护；所以页面里没用它生成，只用来校验",
   "msg": "Merge branch 'master' of github.com:Hopding/pdf-lib",
   "rank": 6
  },
  {
   "name": "design-tokens/community-group",
   "url": "https://github.com/design-tokens/community-group",
   "sha": "882ebd6",
   "date": "2026-09-09",
   "stars": 2207,
   "lic": "W3C",
   "fit": 30,
   "deliv": 16,
   "verif": 14,
   "maint": 8,
   "score": 68,
   "status": "只读核验",
   "mech": "W3C 社区组的 Design Tokens 格式规范（DTCG），定义 $value / $type",
   "borrow": "导出的 token 按 DTCG 写：dimension 用 {value, unit}，fontFamily 用数组",
   "where": "token 格式",
   "ev": "README 和规范仓库核对；格式由 t3 Style Dictionary 构建间接验证",
   "cmd": "git clone https://github.com/design-tokens/community-group && ls technical-reports",
   "ctrl": "GitHub 显示 NOASSERTION，实际是 W3C 软件与文档许可",
   "msg": "build(deps-dev): bump sharp from 0.35.0 to 0.35.4 (#443)",
   "rank": 7
  },
  {
   "name": "tokens-studio/sd-transforms",
   "url": "https://github.com/tokens-studio/sd-transforms",
   "sha": "5066620",
   "date": "2025-12-10",
   "stars": 252,
   "lic": "MIT",
   "fit": 28,
   "deliv": 18,
   "verif": 14,
   "maint": 8,
   "score": 68,
   "status": "只读核验",
   "mech": "让 Style Dictionary 读懂 Tokens Studio 导出的 token",
   "borrow": "如果买家从 Figma 改完 token 再导回代码，用它做转换",
   "where": "回流代码",
   "ev": "README 核对；本次 token 由 Style Dictionary 原生读取成功，没用到它",
   "cmd": "npm i @tokens-studio/sd-transforms",
   "ctrl": "多一层依赖；只有走 Tokens Studio 回流时才需要",
   "msg": "Version Packages (#372)",
   "rank": 8
  },
  {
   "name": "notofonts/noto-cjk",
   "url": "https://github.com/notofonts/noto-cjk",
   "sha": "f8d1575",
   "date": "2024-09-19",
   "stars": 4217,
   "lic": "OFL-1.1",
   "fit": 24,
   "deliv": 18,
   "verif": 16,
   "maint": 9,
   "score": 67,
   "status": "只读核验",
   "mech": "Google 和 Adobe 合作的中日韩字体，Sans / Serif 两套",
   "borrow": "作为思源字体的同源回退；本机 LibreOffice 渲染示例页用的就是本机已装的 Noto Serif CJK",
   "where": "字体回退",
   "ev": "LICENSE 是 SIL OFL 1.1，可商用、可随作品分发（不能单独售卖字体）",
   "cmd": "fc-list | grep -i 'Noto Serif CJK'",
   "ctrl": "仓库 license 字段为空，需看子目录 LICENSE",
   "msg": "Be more MS-friendly",
   "rank": 9
  },
  {
   "name": "adobe-fonts/source-han-sans",
   "url": "https://github.com/adobe-fonts/source-han-sans",
   "sha": "0b99371",
   "date": "2025-06-19",
   "stars": 17592,
   "lic": "OFL-1.1",
   "fit": 26,
   "deliv": 20,
   "verif": 10,
   "maint": 10,
   "score": 66,
   "status": "只读核验",
   "mech": "思源黑体，开源泛 CJK 字体",
   "borrow": "母版默认字体；售后“字体缺失”时给官方下载地址",
   "where": "默认字体",
   "ev": "LICENSE.txt 为 SIL OFL 1.1，可商用",
   "cmd": "https://github.com/adobe-fonts/source-han-sans/releases",
   "ctrl": "安装包较大；建议附官方链接，不在套装里重新打包",
   "msg": "Version 2.005 sources",
   "rank": 10
  },
  {
   "name": "microsoft/playwright",
   "url": "https://github.com/microsoft/playwright",
   "sha": "d4b2d94",
   "date": "2026-12-17",
   "stars": 102689,
   "lic": "Apache-2.0",
   "fit": 18,
   "deliv": 12,
   "verif": 24,
   "maint": 10,
   "score": 64,
   "status": "实测通过",
   "mech": "自动化真实浏览器",
   "borrow": "跑页面工具的点击、下载、键盘、移动端测试",
   "where": "页面测试",
   "ev": "t5：23 项通过；t4：点击 3 个导出按钮各下载 3 组文件",
   "cmd": "cd trials && npm i playwright-core && node t5_app.mjs",
   "ctrl": "只用 chromium headless",
   "msg": "fix(mcp): resolve dangling symlinks before checking file access (#44828)",
   "rank": 11
  },
  {
   "name": "dequelabs/axe-core",
   "url": "https://github.com/dequelabs/axe-core",
   "sha": "2c38c3e",
   "date": "2026-12-15",
   "stars": 8031,
   "lic": "MPL-2.0",
   "fit": 14,
   "deliv": 10,
   "verif": 24,
   "maint": 9,
   "score": 57,
   "status": "实测通过",
   "mech": "自动化可访问性检查",
   "borrow": "检查工具页 WCAG 2 A/AA，并放反例确认它真的会报错",
   "where": "可访问性",
   "ev": "t5：0 违规；反例里的无 alt 图、空按钮、低对比都被抓到",
   "cmd": "cd trials && npm i axe-core && node t5_app.mjs",
   "ctrl": "自动检查覆盖有限，还要手测键盘",
   "msg": "fix(utils/preload): cancel in-flight stylesheet requests when preload fails (#5617)",
   "rank": 12
  },
  {
   "name": "lukasoppermann/design-tokens",
   "url": "https://github.com/lukasoppermann/design-tokens",
   "sha": "0acc078",
   "date": "2026-02-16",
   "stars": 1132,
   "lic": "MIT",
   "fit": 24,
   "deliv": 16,
   "verif": 10,
   "maint": 7,
   "score": 57,
   "status": "只读核验",
   "mech": "Figma 插件，把 Figma 样式导出成 token",
   "borrow": "反方向：买家在 Figma 改好样式后导出 token",
   "where": "Figma 导出",
   "ev": "README 写明对 DTCG 只部分支持",
   "cmd": "Figma → 插件 → Design Tokens → Export",
   "ctrl": "部分支持 DTCG，不作为主路径推荐",
   "msg": "add excludeExtensionProp in UrlExportSettings",
   "rank": 13
  },
  {
   "name": "marp-team/marp-cli",
   "url": "https://github.com/marp-team/marp-cli",
   "sha": "ffc4128",
   "date": "2026-09-08",
   "stars": 3971,
   "lic": "MIT",
   "fit": 22,
   "deliv": 15,
   "verif": 10,
   "maint": 9,
   "score": 56,
   "status": "只读核验",
   "mech": "Markdown 写幻灯片，导出 PDF / PPTX / HTML",
   "borrow": "以后可做“Markdown 填内容 → 套母版”的生成器",
   "where": "后续扩展",
   "ev": "README 核对；PPTX 导出是整页图片，不可编辑",
   "cmd": "npx @marp-team/marp-cli slides.md --pptx",
   "ctrl": "导出的 PPTX 文字不可编辑，不适合当母版交付",
   "msg": "[ci skip] Update CHANGELOG.md",
   "rank": 14
  },
  {
   "name": "penpot/penpot",
   "url": "https://github.com/penpot/penpot",
   "sha": "9646ebd",
   "date": "2026-12-17",
   "stars": 63551,
   "lic": "MPL-2.0",
   "fit": 20,
   "deliv": 14,
   "verif": 8,
   "maint": 9,
   "score": 51,
   "status": "只读核验",
   "mech": "开源设计工具，支持 token",
   "borrow": "给不用 Figma 的买家一个开源替代",
   "where": "后续扩展",
   "ev": "README 核对；没有导入实测",
   "cmd": "docker compose（见官方文档）",
   "ctrl": "自托管成本高；用户量小",
   "msg": ":arrow_up: Update dependency pnpm to v12.29.0 (#13443)",
   "rank": 15
  },
  {
   "name": "slidevjs/slidev",
   "url": "https://github.com/slidevjs/slidev",
   "sha": "5bbb54d",
   "date": "2026-12-17",
   "stars": 49865,
   "lic": "MIT",
   "fit": 18,
   "deliv": 12,
   "verif": 10,
   "maint": 10,
   "score": 50,
   "status": "只读核验",
   "mech": "面向开发者的网页幻灯片",
   "borrow": "布局组件化的思路：版式 = 组件 + 插槽",
   "where": "思路参考",
   "ev": "README 核对",
   "cmd": "npm init slidev",
   "ctrl": "目标用户是开发者，不是建筑和工业设计师",
   "msg": "chore: release v53.5.1",
   "rank": 16
  },
  {
   "name": "hakimel/reveal.js",
   "url": "https://github.com/hakimel/reveal.js",
   "sha": "e240e17",
   "date": "2026-10-01",
   "stars": 72780,
   "lic": "MIT",
   "fit": 16,
   "deliv": 12,
   "verif": 10,
   "maint": 10,
   "score": 48,
   "status": "只读核验",
   "mech": "HTML 幻灯片框架",
   "borrow": "网页版作品展示的备选形式",
   "where": "思路参考",
   "ev": "README 核对",
   "cmd": "npm i reveal.js",
   "ctrl": "提案场景主要还是 PPT / Keynote / PDF",
   "msg": "fix syncSlide not loading background iframes on the current slide",
   "rank": 17
  },
  {
   "name": "ianrose/typesettings",
   "url": "https://github.com/ianrose/typesettings",
   "sha": "21b95f4",
   "date": "2020-12-06",
   "stars": 383,
   "lic": "MIT",
   "fit": 22,
   "deliv": 10,
   "verif": 10,
   "maint": 4,
   "score": 46,
   "status": "只读核验",
   "mech": "Sass 版式工具：模块化字号比例 + 基线",
   "borrow": "字号阶梯按比例生成、行高对齐基线的算法思路",
   "where": "字号阶梯",
   "ev": "README 核对；最新 commit 2020-12",
   "cmd": "npm i typesettings",
   "ctrl": "多年未更新，只借思路",
   "msg": "single bundle js for sass and stylus (#51)",
   "rank": 18
  },
  {
   "name": "2metres/typographic",
   "url": "https://github.com/2metres/typographic",
   "sha": "e42385b",
   "date": "2016-10-10",
   "stars": 678,
   "lic": "MIT",
   "fit": 20,
   "deliv": 8,
   "verif": 8,
   "maint": 3,
   "score": 39,
   "status": "只读核验",
   "mech": "Stylus 版式工具：按比例自适应字号",
   "borrow": "比例名（纯四度、黄金比）做成下拉选项",
   "where": "字号比例命名",
   "ev": "README 核对；最新 commit 2016-10",
   "cmd": "npm i typographic",
   "ctrl": "很久没维护",
   "msg": "Update README.md",
   "rank": 19
  },
  {
   "name": "jpedroribeiro/Baseliner",
   "url": "https://github.com/jpedroribeiro/Baseliner",
   "sha": "a06366d",
   "date": "2026-05-10",
   "stars": 47,
   "lic": "MIT",
   "fit": 16,
   "deliv": 8,
   "verif": 8,
   "maint": 7,
   "score": 39,
   "status": "只读核验",
   "mech": "浏览器扩展，在网页上叠加基线网格",
   "borrow": "预览里的“基线”开关",
   "where": "参考线",
   "ev": "README 核对",
   "cmd": "Chrome 扩展商店安装",
   "ctrl": "只在网页上用，和导出文件无关",
   "msg": "Bump rollup from 2.79.2 to 2.80.0 (#95)",
   "rank": 20
  }
 ],
 "refs": {
  "sampledAt": "2026-12-17",
  "via": "GitHub REST API / repos/{owner}/{repo}",
  "note": "按主题检索的高星设计规范、组件库、设计 token、无障碍与动效仓库研究样本，按 stars 排序；不是全站排行榜。",
  "repos": [
   {
    "name": "twbs/bootstrap",
    "stars": 175211,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "The most popular HTML, CSS, and JavaScript framework for developing responsive, mobile first projects on the web.",
    "url": "https://github.com/twbs/bootstrap",
    "category": "设计系统",
    "rank": 1
   },
   {
    "name": "shadcn-ui/ui",
    "stars": 130869,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-16",
    "desc": "Composable, accessible components with thoughtful defaults. Build your own component library with code you can customize, extend, and make your own.",
    "url": "https://github.com/shadcn-ui/ui",
    "category": "组件库",
    "rank": 2
   },
   {
    "name": "ant-design/ant-design",
    "stars": 100626,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "An enterprise-class UI design language and React UI library",
    "url": "https://github.com/ant-design/ant-design",
    "category": "设计系统",
    "rank": 3
   },
   {
    "name": "mui/material-ui",
    "stars": 99500,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Material UI: Comprehensive React component library that implements Google's Material Design. Free forever.",
    "url": "https://github.com/mui/material-ui",
    "category": "设计系统",
    "rank": 4
   },
   {
    "name": "tailwindlabs/tailwindcss",
    "stars": 99214,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-09",
    "desc": "A utility-first CSS framework for rapid UI development.",
    "url": "https://github.com/tailwindlabs/tailwindcss",
    "category": "组件库",
    "rank": 5
   },
   {
    "name": "juliangarnier/anime",
    "stars": 76016,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-16",
    "desc": "JavaScript animation engine",
    "url": "https://github.com/juliangarnier/anime",
    "category": "动效",
    "rank": 6
   },
   {
    "name": "penpot/penpot",
    "stars": 63574,
    "license": "MPL-2.0",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Penpot: The open-source design platform for Product teams that need scalable collaboration.",
    "url": "https://github.com/penpot/penpot",
    "category": "设计工具",
    "rank": 7
   },
   {
    "name": "google/material-design-icons",
    "stars": 54521,
    "license": "Apache-2.0",
    "archived": false,
    "pushed": "2026-10-23",
    "desc": "Material Design icons by Google (Material Symbols)",
    "url": "https://github.com/google/material-design-icons",
    "category": "图标",
    "rank": 8
   },
   {
    "name": "saadeghi/daisyui",
    "stars": 43212,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-10",
    "desc": "🌼 🌼 🌼 🌼 🌼  The most popular, free and open-source Tailwind CSS component library",
    "url": "https://github.com/saadeghi/daisyui",
    "category": "组件库",
    "rank": 9
   },
   {
    "name": "chakra-ui/chakra-ui",
    "stars": 40806,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Chakra UI is a component system for building SaaS products with speed ⚡️",
    "url": "https://github.com/chakra-ui/chakra-ui",
    "category": "组件库",
    "rank": 10
   },
   {
    "name": "motiondivision/motion",
    "stars": 36837,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-15",
    "desc": "A modern animation library for React and JavaScript",
    "url": "https://github.com/motiondivision/motion",
    "category": "动效",
    "rank": 11
   },
   {
    "name": "airbnb/lottie-web",
    "stars": 33109,
    "license": "MIT",
    "archived": false,
    "pushed": "2025-09-01",
    "desc": "Render After Effects animations natively on Web, Android and iOS, and React Native. http://airbnb.io/lottie/",
    "url": "https://github.com/airbnb/lottie-web",
    "category": "动效",
    "rank": 12
   },
   {
    "name": "greensock/GSAP",
    "stars": 32439,
    "license": "none",
    "archived": false,
    "pushed": "2026-11-04",
    "desc": "GSAP (GreenSock Animation Platform): high-performance JavaScript animation for anything JavaScript can touch. 100% free, including every plugin.",
    "url": "https://github.com/greensock/GSAP",
    "category": "动效",
    "rank": 13
   },
   {
    "name": "mantinedev/mantine",
    "stars": 32123,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-15",
    "desc": "A fully featured React components library",
    "url": "https://github.com/mantinedev/mantine",
    "category": "组件库",
    "rank": 14
   },
   {
    "name": "heroui-inc/heroui",
    "stars": 31449,
    "license": "Apache-2.0",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "🚀 Beautiful, fast and modern React UI library. (Previously NextUI)",
    "url": "https://github.com/heroui-inc/heroui",
    "category": "组件库",
    "rank": 15
   },
   {
    "name": "pmndrs/react-spring",
    "stars": 29394,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-16",
    "desc": "✌️ A spring physics based React animation library",
    "url": "https://github.com/pmndrs/react-spring",
    "category": "动效",
    "rank": 16
   },
   {
    "name": "tailwindlabs/headlessui",
    "stars": 28864,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-04-13",
    "desc": "Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.",
    "url": "https://github.com/tailwindlabs/headlessui",
    "category": "无障碍组件",
    "rank": 17
   },
   {
    "name": "element-plus/element-plus",
    "stars": 27903,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-15",
    "desc": "🎉 A Vue.js 3 UI Library made by Element team",
    "url": "https://github.com/element-plus/element-plus",
    "category": "组件库",
    "rank": 18
   },
   {
    "name": "lucide-icons/lucide",
    "stars": 26577,
    "license": "NOASSERTION",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Beautiful & consistent icon toolkit made by the community. Lucide is an open-source icon library that provides 2000+ vector (svg) files for displaying icons and symbols in digital and non-digital projects. ",
    "url": "https://github.com/lucide-icons/lucide",
    "category": "图标",
    "rank": 19
   },
   {
    "name": "youzan/vant",
    "stars": 24432,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "A lightweight, customizable Vue UI library for mobile web apps.",
    "url": "https://github.com/youzan/vant",
    "category": "组件库",
    "rank": 20
   },
   {
    "name": "tabler/tabler-icons",
    "stars": 23055,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-14",
    "desc": "A set of over 7000 free MIT-licensed high-quality SVG icons for you to use in your web projects.",
    "url": "https://github.com/tabler/tabler-icons",
    "category": "图标",
    "rank": 21
   },
   {
    "name": "microsoft/fluentui",
    "stars": 20474,
    "license": "NOASSERTION",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Fluent UI web represents a collection of utilities, React components, and web components for building web applications.",
    "url": "https://github.com/microsoft/fluentui",
    "category": "设计系统",
    "rank": 22
   },
   {
    "name": "radix-ui/primitives",
    "stars": 19828,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Radix Primitives is an open-source UI component library for building high-quality, accessible design systems and web apps. Maintained by @workos.",
    "url": "https://github.com/radix-ui/primitives",
    "category": "无障碍组件",
    "rank": 23
   },
   {
    "name": "adobe/react-spectrum",
    "stars": 16144,
    "license": "Apache-2.0",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "A collection of libraries and tools that help you build adaptive, accessible, and robust user experiences.",
    "url": "https://github.com/adobe/react-spectrum",
    "category": "设计系统",
    "rank": 24
   },
   {
    "name": "tamagui/tamagui",
    "stars": 14340,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-13",
    "desc": "Style React fast with 100% parity on React Native, an optional UI kit, and optimizing compiler.",
    "url": "https://github.com/tamagui/tamagui",
    "category": "组件库",
    "rank": 25
   },
   {
    "name": "formkit/auto-animate",
    "stars": 14017,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-11-24",
    "desc": "A zero-config, drop-in animation utility that adds smooth transitions to your web app. You can use it with React, Vue, or any other JavaScript application.",
    "url": "https://github.com/formkit/auto-animate",
    "category": "动效",
    "rank": 26
   },
   {
    "name": "primer/css",
    "stars": 13065,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Primer is GitHub's design system. This is the CSS implementation",
    "url": "https://github.com/primer/css",
    "category": "设计系统",
    "rank": 27
   },
   {
    "name": "ant-design/ant-design-mobile",
    "stars": 12133,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-11-30",
    "desc": "Essential UI blocks for building mobile web apps.",
    "url": "https://github.com/ant-design/ant-design-mobile",
    "category": "组件库",
    "rank": 28
   },
   {
    "name": "mui/base-ui",
    "stars": 11666,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Unstyled UI components for building accessible web apps and design systems. From the creators of Radix, Floating UI, and Material UI.",
    "url": "https://github.com/mui/base-ui",
    "category": "无障碍组件",
    "rank": 29
   },
   {
    "name": "material-components/material-web",
    "stars": 11551,
    "license": "Apache-2.0",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Material Design Web Components",
    "url": "https://github.com/material-components/material-web",
    "category": "设计系统",
    "rank": 30
   },
   {
    "name": "carbon-design-system/carbon",
    "stars": 9704,
    "license": "Apache-2.0",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "A design system built by IBM",
    "url": "https://github.com/carbon-design-system/carbon",
    "category": "设计系统",
    "rank": 31
   },
   {
    "name": "themesberg/flowbite",
    "stars": 9419,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Open-source UI component library and front-end development framework based on Tailwind CSS",
    "url": "https://github.com/themesberg/flowbite",
    "category": "组件库",
    "rank": 32
   },
   {
    "name": "uber/baseweb",
    "stars": 9047,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-09-25",
    "desc": "A React Component library implementing the Base design language",
    "url": "https://github.com/uber/baseweb",
    "category": "组件库",
    "rank": 33
   },
   {
    "name": "dequelabs/axe-core",
    "stars": 8036,
    "license": "MPL-2.0",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Accessibility engine for automated Web UI testing",
    "url": "https://github.com/dequelabs/axe-core",
    "category": "可访问性",
    "rank": 34
   },
   {
    "name": "uswds/uswds",
    "stars": 7262,
    "license": "NOASSERTION",
    "archived": false,
    "pushed": "2026-12-15",
    "desc": "The U.S. Web Design System helps the federal government build fast, accessible, mobile-friendly websites.",
    "url": "https://github.com/uswds/uswds",
    "category": "设计系统",
    "rank": 35
   },
   {
    "name": "elastic/eui",
    "stars": 6391,
    "license": "NOASSERTION",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Elastic UI Framework 🙌",
    "url": "https://github.com/elastic/eui",
    "category": "设计系统",
    "rank": 36
   },
   {
    "name": "arco-design/arco-design",
    "stars": 5787,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-16",
    "desc": "A comprehensive React UI components library based on Arco Design",
    "url": "https://github.com/arco-design/arco-design",
    "category": "组件库",
    "rank": 37
   },
   {
    "name": "style-dictionary/style-dictionary",
    "stars": 4946,
    "license": "Apache-2.0",
    "archived": false,
    "pushed": "2026-12-16",
    "desc": "A build system for creating cross-platform styles.",
    "url": "https://github.com/style-dictionary/style-dictionary",
    "category": "设计 Token",
    "rank": 38
   },
   {
    "name": "primer/react",
    "stars": 3958,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "An implementation of GitHub's Primer Design System using React",
    "url": "https://github.com/primer/react",
    "category": "设计系统",
    "rank": 39
   },
   {
    "name": "vercel/geist-font",
    "stars": 3840,
    "license": "OFL-1.1",
    "archived": false,
    "pushed": "2026-12-10",
    "desc": "",
    "url": "https://github.com/vercel/geist-font",
    "category": "设计工具",
    "rank": 40
   },
   {
    "name": "design-tokens/community-group",
    "stars": 2207,
    "license": "NOASSERTION",
    "archived": false,
    "pushed": "2026-12-16",
    "desc": "This is the official DTCG repository for the design tokens site and specification.",
    "url": "https://github.com/design-tokens/community-group",
    "category": "设计 Token",
    "rank": 41
   },
   {
    "name": "radix-ui/colors",
    "stars": 1778,
    "license": "MIT",
    "archived": false,
    "pushed": "2025-12-17",
    "desc": "A gorgeous, accessible color system.",
    "url": "https://github.com/radix-ui/colors",
    "category": "设计 Token",
    "rank": 42
   },
   {
    "name": "tokens-studio/figma-plugin",
    "stars": 1639,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "Official repository of the plugin 'Tokens Studio for Figma' (Figma Tokens)",
    "url": "https://github.com/tokens-studio/figma-plugin",
    "category": "设计 Token",
    "rank": 43
   },
   {
    "name": "w3c/wcag",
    "stars": 1547,
    "license": "NOASSERTION",
    "archived": false,
    "pushed": "2026-12-16",
    "desc": "Web Content Accessibility Guidelines",
    "url": "https://github.com/w3c/wcag",
    "category": "可访问性",
    "rank": 44
   },
   {
    "name": "alphagov/govuk-frontend",
    "stars": 1491,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-15",
    "desc": "GOV.UK Frontend contains the code you need to start building a user interface for government platforms and services.",
    "url": "https://github.com/alphagov/govuk-frontend",
    "category": "设计系统",
    "rank": 45
   },
   {
    "name": "patternfly/patternfly",
    "stars": 825,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "This repo contains core (HTML/CSS) implementation for PatternFly. Issues related to CSS/HTML and layout should be filed here.",
    "url": "https://github.com/patternfly/patternfly",
    "category": "设计系统",
    "rank": 46
   },
   {
    "name": "nhsuk/nhsuk-frontend",
    "stars": 690,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "NHS.UK frontend contains the code you need to start building user interfaces for NHS websites and services.",
    "url": "https://github.com/nhsuk/nhsuk-frontend",
    "category": "设计系统",
    "rank": 47
   },
   {
    "name": "primer/primitives",
    "stars": 428,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-16",
    "desc": "Color, typography, and spacing primitives in json.",
    "url": "https://github.com/primer/primitives",
    "category": "设计 Token",
    "rank": 48
   },
   {
    "name": "phosphor-icons/core",
    "stars": 428,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-01-06",
    "desc": "",
    "url": "https://github.com/phosphor-icons/core",
    "category": "图标",
    "rank": 49
   },
   {
    "name": "Tencent/tdesign-common",
    "stars": 198,
    "license": "MIT",
    "archived": false,
    "pushed": "2026-12-17",
    "desc": "TDesign style/utils shared by multiple frameworks repo.",
    "url": "https://github.com/Tencent/tdesign-common",
    "category": "设计系统",
    "rank": 50
   }
  ]
 },
 "top3": [
  {
   "name": "gitbrent/PptxGenJS",
   "url": "https://github.com/gitbrent/PptxGenJS",
   "did": "浏览器包生成 PPTX；Playwright 点击下载 3 组参数；LibreOffice 无界面模式转 PDF。",
   "result": "7 张幻灯片 / 7 页备注；LibreOffice 转出 7 页，960.009 x 540 pts；中文标题可读。"
  },
  {
   "name": "style-dictionary 5.8.1",
   "url": "https://github.com/style-dictionary/style-dictionary",
   "did": "读入导出的 DTCG token，编译成 CSS 变量与 JS。",
   "result": "--color-gold: #a88a52; --grid-gutter: 32.4px; --font-sans: 'Source Han Sans SC', 'Noto Sans CJK SC', 'PingFang SC', 'Microsoft YaHei', sans-serif; --size-h1: 57px;"
  },
  {
   "name": "scanny/python-pptx",
   "url": "https://github.com/scanny/python-pptx",
   "did": "作为第二个解析器读回 3 组 PPTX，核对尺寸、母版名、每页所用母版、占位图坐标与备注。",
   "result": "母版：DEFAULT、封面、目录、章节页、大图页、图文混排页、图纸页、结尾页；封面占位图匹配 1 个。"
  }
 ],
 "first": [
  {
   "test": "全组合校验（写 t1 前的首次运行）",
   "first": "8 列时 6 个版式报“超出内容区”，最后一列右缘超出 0.04pt",
   "cause": "列宽先四舍五入到 0.01pt（89.625 → 89.63），再累加 7 次，误差累积",
   "fix": "列线和列右缘都从未取整的列宽计算，另存 ends 数组",
   "type": "真实 bug"
  },
  {
   "test": "t3 Top 3：LibreOffice 打开 PPTX",
   "first": "断言页面等于 960×540pt 失败，LibreOffice 转出的 PDF 是 960.009×540",
   "cause": "LibreOffice 内部用 1/100 mm 存页面尺寸，960pt = 338.667mm 被取整成 338.67mm，回算成 960.009pt；PPTX 里写的是 12192000 EMU，python-pptx 读回是 960pt",
   "fix": "导出文件本身没问题，断言改为 ±0.1pt 容差，并在报告里注明这一换算误差",
   "type": "测试写得太严"
  },
  {
   "test": "t3 Top 3：LibreOffice 渲染 PPTX 后人工看图",
   "first": "标题、章节名在 LibreOffice 里居中显示，和网页预览的左对齐不一致；目录页只有“目录”两个字，没有条目",
   "cause": "PptxGenJS 的占位符没写 align 时，标题类占位符在 LibreOffice 里按居中处理；示例内容表里漏了目录页的 list 和页码",
   "fix": "母版占位符和示例文字都显式写 align:'left'、valign:'top'；补上目录条目和页码，重新导出后再转 PDF 核对",
   "type": "真实 bug（断言没抓到，看渲染图才发现）"
  },
  {
   "test": "t5 页面工具：键盘切换缩略图后的焦点",
   "first": "按 Enter 切换版式后，焦点掉回 body（document.activeElement 无 outline），键盘用户得从头 Tab",
   "cause": "render() 每次用 innerHTML 重建缩略图按钮，原来获得焦点的按钮被销毁",
   "fix": "点击缩略图后重绘，再把焦点放回当前版式的按钮",
   "type": "真实 bug（可访问性）"
  },
  {
   "test": "shot25 首页首次截图",
   "first": "styles.css 返回 404，页面无样式；390 宽横向溢出 658px；SVG 图表报“未加载”",
   "cause": "写样式表的那一步因脚本类型检查失败没有执行，文件根本不存在；SVG 用了 loading=lazy，测试滚动太快，图片还没请求",
   "fix": "补写 styles.css，窄屏的 grid 列改成 minmax(0,1fr)；测试里先把 lazy 图片改成立即加载并等待完成，再检查 alt 和加载状态",
   "type": "流程失误 + 测试写法问题"
  }
 ],
 "commands": [
  {
   "name": "gitbrent/PptxGenJS",
   "cmd": "cd trials && npm i pptxgenjs@4 && node t4_export.mjs && node t3_top3.mjs"
  },
  {
   "name": "style-dictionary/style-dictionary",
   "cmd": "cd trials && npm i style-dictionary@5 && node t3_top3.mjs"
  },
  {
   "name": "scanny/python-pptx",
   "cmd": "cd trials && pip install python-pptx && node t3_top3.mjs   # 内部调用 python3 t3_pptx.py"
  },
  {
   "name": "LibreOffice/core",
   "cmd": "soffice -env:UserInstallation=file:///tmp/lo --headless --convert-to pdf exports/*.pptx"
  },
  {
   "name": "tokens-studio/figma-plugin",
   "cmd": "Figma → 插件 → Tokens Studio → Load from file → 选 tokens.json → Create Variables"
  },
  {
   "name": "Hopding/pdf-lib",
   "cmd": "cd trials && npm i pdf-lib && node t3_top3.mjs"
  },
  {
   "name": "design-tokens/community-group",
   "cmd": "git clone https://github.com/design-tokens/community-group && ls technical-reports"
  },
  {
   "name": "tokens-studio/sd-transforms",
   "cmd": "npm i @tokens-studio/sd-transforms"
  },
  {
   "name": "notofonts/noto-cjk",
   "cmd": "fc-list | grep -i 'Noto Serif CJK'"
  },
  {
   "name": "adobe-fonts/source-han-sans",
   "cmd": "https://github.com/adobe-fonts/source-han-sans/releases"
  },
  {
   "name": "microsoft/playwright",
   "cmd": "cd trials && npm i playwright-core && node t5_app.mjs"
  },
  {
   "name": "dequelabs/axe-core",
   "cmd": "cd trials && npm i axe-core && node t5_app.mjs"
  },
  {
   "name": "lukasoppermann/design-tokens",
   "cmd": "Figma → 插件 → Design Tokens → Export"
  },
  {
   "name": "marp-team/marp-cli",
   "cmd": "npx @marp-team/marp-cli slides.md --pptx"
  },
  {
   "name": "penpot/penpot",
   "cmd": "docker compose（见官方文档）"
  },
  {
   "name": "slidevjs/slidev",
   "cmd": "npm init slidev"
  },
  {
   "name": "hakimel/reveal.js",
   "cmd": "npm i reveal.js"
  },
  {
   "name": "ianrose/typesettings",
   "cmd": "npm i typesettings"
  },
  {
   "name": "2metres/typographic",
   "cmd": "npm i typographic"
  },
  {
   "name": "jpedroribeiro/Baseliner",
   "cmd": "Chrome 扩展商店安装"
  }
 ],
 "excluded": [
  {
   "name": "jeromev/baselinegrid.scss",
   "reason": "和 Baseliner 功能重复，28★，只是 SCSS 混入"
  },
  {
   "name": "GordenSun/GordenPPTSkill",
   "reason": "README 写明非商业使用，且含联系方式引流；副业要商用，不纳入，也不参考它的版式"
  },
  {
   "name": "longplay45/swiss-grid-generator",
   "reason": "API 返回仓库不可访问，无法核验最新 commit"
  },
  {
   "name": "summersummer-liu/dsh-swiss-grid",
   "reason": "API 返回仓库不可访问，无法核验最新 commit"
  }
 ],
 "verify": [
  [
   "t1 网格与导出核心（手算对账 + 567 次版式校验）",
   "31/31",
   "trials/t1_result.json"
  ],
  [
   "t3 Top 3 + PDF 交叉校验",
   "21/21",
   "trials/t3_result.json"
  ],
  [
   "t4 浏览器点击导出 3 组参数",
   "3 组，脚本错误 0",
   "trials/t4_result.json"
  ],
  [
   "t5 页面工具（控件、键盘、axe 含反例、外部请求、390 宽、file://）",
   "23/23",
   "trials/t5_result.json"
  ],
  [
   "首页内容、交互、锚点、图片、移动端与 axe",
   "33/33",
   "trials/shot25_result.json"
  ],
  [
   "上线后 t4 / t5（线上地址）",
   "3 组导出；22/22",
   "trials/t5_live_result.json"
  ],
  [
   "上线后首页内容与交互",
   "33/33",
   "trials/shot25_live_result.json"
  ],
  [
   "部署逐文件核对（curl 返回 200 + 逐字节比对）",
   "39/39",
   "trials/deploy_check.json"
  ]
 ],
 "appendix": [
  {
   "no": "A1",
   "id": "brief",
   "title": "任务书 ①–⑤：证据、三类用户、MVP、定价与 7 天验证",
   "summary": "65,790 是全店累计；三类用户；7 种版式默认留白率；¥19.9 / ¥49 / ¥99 建议价；成功线与止损线。",
   "html": "<h4>已知证据和推断分开看</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">类型</th><th scope=\"col\">内容</th><th scope=\"col\">口径</th></tr></thead><tbody><tr><td class=\"nw\">已知证据</td><td>闲鱼「Lin素材」：来闲鱼 1 年、全店卖出 65,790、好评 99%、全自动发货、宝贝 2,204 个，以建筑设计 PPT 模板为主</td><td>全店累计，不是单品销量；来自任务书，本次没有打开闲鱼复核</td></tr><tr><td class=\"nw\">已知证据</td><td>部分宝贝标价低至 ¥0.10</td><td>挂牌价，不等于成交价；用途推断为低价引流</td></tr><tr><td class=\"nw\">算术结果</td><td>65,790 ÷ 2,204 ≈ 每个宝贝平均 29.9 单 / 年</td><td>只是平均数；真实分布很可能是少数爆款撑起大头（推断）</td></tr><tr><td class=\"nw\">未知</td><td>单品真实成交价、单品销量、退款率</td><td>需要你在闲鱼搜索页手动截图 5–10 个同类单品</td></tr><tr><td class=\"nw\">推断</td><td>建筑类买家更看重 A3 横版和图纸页，产品类更看重 16:9 和截图页</td><td>来自行业交付习惯，没有问卷数据</td></tr></tbody></table></div><h4>和前面方向的关系</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">方向</th><th scope=\"col\">关系</th><th scope=\"col\">可复用</th></tr></thead><tbody><tr><td>01 互动游戏型 PPT 模板</td><td>同为 PPT 模板，同一个闲鱼渠道</td><td>自动发货话术、预览图结构</td></tr><tr><td>08 交互规范与组件母版</td><td>都是“母版 + 规范”的交付形态</td><td>规范文档写法、命名规则</td></tr><tr><td>24 晋升答辩 / 复盘 PPT 模板</td><td>客群不同（职场汇报 vs 设计提案），版式逻辑相反：24 重逻辑框，25 重留白和大图</td><td>只看任务书，没有读 24 的目录</td></tr><tr><td>26 毕设与大赛答辩视觉</td><td>学生客群重叠，旺季在毕业季</td><td>可把本母版作为 26 的基础版</td></tr><tr><td class=\"nw\">02 作品集网页</td><td class=\"nw\">同样给设计师做展示</td><td>预览页和作品集互相导流</td></tr></tbody></table></div><h4>6 个决定</h4><ul><li>先做 1 套母版、3 种比例（16:9 / 4:3 / A3 横向），不铺几千个宝贝。数量拼不过「Lin素材」，要拼网格质量和可调参数。</li><li>母版用 PPTX 交付，Keynote 走“导入 PPTX”的路径并写明未在 Mac 上实测；Figma 交付 token JSON（记录边距、栏距、字号、颜色的数据文件，用插件可导入成 Figma 变量），不交付 .fig 文件。</li><li>默认字体选思源黑体 / 思源宋体（SIL OFL 1.1，可商用），从源头避开字体授权纠纷。</li><li>示例项目全部虚构（「滨水社区图书馆」），图片位只放灰色占位块，不放任何网图。</li><li>不做 ¥0.10 小刀价，用免费的版式预览图和网页工具当引流。</li><li>网页工具公开免费：调参数、看预览、导出示例；付费包里是调好的多比例成品、填好示例的版式和使用说明。</li></ul><h4>① 三类用户：交付节点和版式需求</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">用户</th><th scope=\"col\">交付节点</th><th scope=\"col\">版式需求</th><th scope=\"col\">付费触发点（推断）</th></tr></thead><tbody><tr><td>建筑 / 室内（学生和事务所）</td><td>概念汇报、方案汇报、扩初、投标文本、竞赛板、作品集</td><td>A3 横向能打印；效果图满版；图纸页要留比例尺和指北针位置；图注小而规整</td><td>汇报前 1–3 天赶工，自己搭网格来不及；导师或甲方嫌“像办公模板”</td></tr><tr><td class=\"nw\">工业设计</td><td>概念提案、CMF 评审、结构评审、量产交接</td><td>白底产品大图、爆炸图、CMF 色板页、参数表；16:9 投屏；常用 Keynote</td><td>评审要求“有质感”，通用模板的色块和图标太花</td></tr><tr><td class=\"nw\">产品 / 交互设计</td><td>PRD 评审、设计评审、阶段复盘、作品集面试</td><td>多张手机截图并排、流程图、数据页；16:9；在 Figma 做稿后放进 Keynote / PPT</td><td>面试作品集和晋升评审，需要“干净、像大厂”的版式</td></tr></tbody></table></div><p class=\"note\">三类用户的共同点：要大图、要严谨网格、要留白；差异主要在比例（A3 vs 16:9）和特殊页（图纸页 vs 截图页 vs CMF 页）。所以 MVP 用一套网格算法出三种比例，特殊页后续按类别加。</p><h4>② MVP：母版系统和交付清单</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">页面</th><th scope=\"col\">用途</th><th scope=\"col\">默认留白率（16:9，实算）</th></tr></thead><tbody><tr><td class=\"nw\">封面</td><td>满幅横向图 + 项目名 + 汇报信息，一条金线分隔</td><td class=\"nw\">53.6%</td></tr><tr><td class=\"nw\">目录</td><td>左侧标题，右侧 5 条章节</td><td class=\"nw\">68.2%</td></tr><tr><td class=\"nw\">章节页</td><td>大号章节编号 + 章节名</td><td class=\"nw\">88.6%</td></tr><tr><td class=\"nw\">大图页</td><td>效果图或产品图满版，底部图注</td><td class=\"nw\">45.4%</td></tr><tr><td class=\"nw\">图文混排页</td><td>左 4 列文字，右 7 列图片</td><td class=\"nw\">48.1%</td></tr><tr><td class=\"nw\">图纸页</td><td>左 9 列图纸，右侧图例和比例尺</td><td class=\"nw\">45%</td></tr><tr><td class=\"nw\">结尾页</td><td>致谢 + 联系方式占位</td><td class=\"nw\">92.2%</td></tr></tbody></table></div><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">网格规范（16:9 默认值）</th><th scope=\"col\">数值</th></tr></thead><tbody><tr><td class=\"nw\">页面</td><td>960 × 540 pt（= 13.333 × 7.5 英寸，PowerPoint 宽屏）</td></tr><tr><td class=\"nw\">上 / 左右边距</td><td>短边 × 12% = 64.8 pt</td></tr><tr><td class=\"nw\">下边距</td><td>上边距 × 1.5 = 97.2 pt（下沉的视觉重心）</td></tr><tr><td class=\"nw\">列</td><td>12 列，栏距 16.2 pt，列宽 54.35 pt</td></tr><tr><td class=\"nw\">基线</td><td>9 pt（正文 12pt × 1.5 ÷ 2），所有元素纵向吸附基线</td></tr><tr><td class=\"nw\">字号阶梯</td><td>纯四度 1.333：9 / 12 / 16 / 21.5 / 28.5 / 38 pt</td></tr></tbody></table></div><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">字体与配色</th><th scope=\"col\">取值</th><th scope=\"col\">说明</th></tr></thead><tbody><tr><td class=\"nw\">标题</td><td class=\"nw\">思源宋体 SC</td><td>OFL 1.1；缺失时回退宋体 / Noto Serif CJK</td></tr><tr><td class=\"nw\">正文</td><td class=\"nw\">思源黑体 SC</td><td>OFL 1.1；缺失时回退苹方 / 微软雅黑</td></tr><tr><td class=\"nw\">纸色</td><td class=\"nw\">#f7f5f0</td><td>画廊白，比纯白柔和，投影仪上不刺眼</td></tr><tr><td class=\"nw\">墨色 / 次要文字</td><td>#26231f / #6f6a62</td><td class=\"nw\">暖黑、暖灰</td></tr><tr><td class=\"nw\">金线</td><td class=\"nw\">#a88a52</td><td>全套唯一强调色，每页最多一条</td></tr><tr><td class=\"nw\">占位图</td><td class=\"nw\">#e7e3da</td><td>灰色块上标尺寸，如「图片占位 830×234pt」</td></tr></tbody></table></div><ul><li>占位图替换：在 PowerPoint 里选中灰色块，右键「更改图片」；或删掉灰色块再插入图片。按住 Shift 等比缩放，再用「裁剪 → 填充」铺满。每张示例页的备注里都有这段说明。</li><li>交付清单：3 个比例的 PPTX，每个含 7 个母版和 7 张示例页。另附网格规格 PDF（8 页）、Figma token JSON、字体下载说明、使用说明 PDF。</li><li>网页工具：任何人都能调留白、列数、栏距、字号比例，实时看 7 种版式，导出 PPTX / PDF / token（下方第 05 节）。</li></ul><h4>③ 定价阶梯（建议值，未经市场验证）</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">档位</th><th scope=\"col\">内容</th><th scope=\"col\">建议价</th><th scope=\"col\">理由</th></tr></thead><tbody><tr><td class=\"nw\">单套</td><td>16:9 PPTX：7 个母版 + 示例页 + 替换说明</td><td>¥19.9（建议值）</td><td>低于一杯咖啡，高于小刀价；先试成交意愿</td></tr><tr><td class=\"nw\">多比例多格式套装</td><td>16:9 / 4:3 / A3 三个 PPTX + 网格规格 PDF + Figma token + 字体说明</td><td class=\"nw\">¥49（建议值）</td><td>主推档；A3 是建筑用户的刚需（推断）</td></tr><tr><td class=\"nw\">合集</td><td>3 套风格（展签白 / 混凝土灰 / 纸本米）× 3 比例 + 一年内更新</td><td class=\"nw\">¥99（建议值）</td><td>第二、三套做出来后再上；先不承诺</td></tr></tbody></table></div><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">自动发货内容</th><th scope=\"col\">售后边界</th></tr></thead><tbody><tr><td>网盘链接 + 提取码；使用说明 PDF；字体官方下载链接</td><td>包含：文件打不开、链接失效补发；字体缺失时发安装说明（思源字体免费可商用）</td></tr><tr><td>一段固定话术：先看“使用说明”第 1 页的字体安装步骤</td><td>不包含：代填内容、按要求改版式、Keynote / WPS 的兼容性问题逐个排查（Keynote 未实测，上架草稿里要写明）</td></tr><tr><td class=\"nw\"></td><td>虚拟商品发货后不退款的规则，以闲鱼当时的平台规则为准，详情页写清楚（未核实具体条款）</td></tr></tbody></table></div><h4>④ 7 天验证</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">天</th><th scope=\"col\">做什么</th><th scope=\"col\">产出</th></tr></thead><tbody><tr><td class=\"nw\">D1</td><td>用网页工具定网格，导出 16:9 / 4:3 / A3 三套 PPTX</td><td class=\"nw\">已完成（本页工具）</td></tr><tr><td class=\"nw\">D2</td><td>在 PowerPoint 和 WPS 里打开三套文件，替换几张自己的图</td><td>你本机实测记录（我这里只测了 LibreOffice）</td></tr><tr><td class=\"nw\">D3</td><td>用虚构项目填满 7 页示例；补 1 页 CMF 或截图页</td><td class=\"nw\">示例 PPTX</td></tr><tr><td class=\"nw\">D4</td><td>按下方结构做 6 张预览图</td><td class=\"nw\">预览图 6 张</td></tr><tr><td class=\"nw\">D5</td><td>写闲鱼上架草稿（标题、正文、自动发货话术）</td><td>草稿，由你本人确认后发布</td></tr><tr><td class=\"nw\">D6–D7</td><td>观察浏览、想要、咨询；记录每条咨询问的问题</td><td class=\"nw\">咨询记录表</td></tr></tbody></table></div><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">线</th><th scope=\"col\">建议值</th><th scope=\"col\">说明</th></tr></thead><tbody><tr><td class=\"nw\">成功线</td><td>7 天浏览 ≥ 300、想要 ≥ 15、咨询 ≥ 5、成交 ≥ 1</td><td>达到就做第二套风格和合集</td></tr><tr><td class=\"nw\">观察线</td><td>浏览 ≥ 100，有想要但 0 咨询</td><td>换首图和标题，再测 7 天</td></tr><tr><td class=\"nw\">止损线</td><td>两轮（14 天）浏览 &lt; 100 且 0 咨询，或两轮 0 成交</td><td>停止上新，母版留作自己的作品集和面试素材</td></tr></tbody></table></div><h4>⑤ 标题、预览图结构</h4><ul><li>高留白极简提案 PPT 母版｜建筑 / 产品汇报｜16:9 + 4:3 + A3 横版｜网格可调</li><li>建筑方案汇报 PPT 模板 极简留白 A3 横版 含图纸页 占位图右键替换</li><li>工业 / 产品设计提案 PPT 母版 极简网格规范 附 Figma token</li></ul><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">预览图</th><th scope=\"col\">内容</th></tr></thead><tbody><tr><td class=\"nw\">1 首图</td><td>封面页大图 + 一行字「7 种版式 · 3 种比例」</td></tr><tr><td class=\"nw\">2 总览</td><td>7 种版式缩略图一排，标出留白率</td></tr><tr><td class=\"nw\">3 网格</td><td>网格规格页，标边距、栏距、基线</td></tr><tr><td class=\"nw\">4 前后对比</td><td>图纸页：灰色占位 → 填入图纸后</td></tr><tr><td class=\"nw\">5 替换步骤</td><td>右键「更改图片」三步截图</td></tr><tr><td class=\"nw\">6 文件清单</td><td>压缩包目录 + 字体说明 + 「Keynote 未实测」提示</td></tr></tbody></table></div><h4>需要你确认的事</h4><ul><li>在闲鱼手动截图 5–10 个同类单品（价格、想要数、评价），补上单品价格这个缺口。</li><li>用你本机的 PowerPoint、WPS、Keynote 各打开一次导出的 PPTX，告诉我哪里显示不对。</li><li>第一套风格是否就用“展签白”；是否需要我补建筑 / 工业的虚构示例内容（目前只有图书馆一个项目）。</li><li>定价三档是否接受；是否愿意把网页工具公开当引流。</li><li>上架、发帖、回复咨询都由你本人操作；我只给草稿。</li></ul><p>下一步建议：你确认上面 5 点后，我按 D2–D4 补示例页和 6 张预览图，再给你一份完整的上架草稿。</p>"
  },
  {
   "no": "A2",
   "id": "salary-scale",
   "title": "收入测算与放大 100 倍",
   "summary": "月成交 5 / 30 / 100 单三档假设（推断）；从 30 单到 3,000 单时先出问题的是字体咨询、软件兼容与售后定制。",
   "html": "<div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">档</th><th scope=\"col\">假设</th><th scope=\"col\">月收入（推断）</th><th scope=\"col\">每周投入</th></tr></thead><tbody><tr><td class=\"nw\">试水</td><td>只有单套和套装，月成交 5 单，均价 ¥35</td><td class=\"nw\">约 ¥175</td><td>2–3 小时（回复咨询）</td></tr><tr><td class=\"nw\">稳定</td><td>套装为主，月成交 30 单，均价 ¥40</td><td class=\"nw\">约 ¥1,200</td><td class=\"nw\">3–4 小时</td></tr><tr><td class=\"nw\">扩展</td><td>3 套风格 + 合集，月成交 100 单，均价 ¥45</td><td class=\"nw\">约 ¥4,500</td><td>6–8 小时（含更新）</td></tr><tr><td class=\"nw\">参照</td><td>「Lin素材」全店 1 年 65,790 单，宝贝 2,204 个</td><td>单价未知，无法推算收入</td><td class=\"nw\">—</td></tr></tbody></table></div><p class=\"note\">标价 × 单量不等于到手收入：还要扣平台服务费、退款和售后时间。「Lin素材」的数字是全店累计，只能说明这个品类有人买，不能当作单品预期。</p><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">环节</th><th scope=\"col\">现在</th><th scope=\"col\">放大 100 倍</th><th scope=\"col\">提前准备</th></tr></thead><tbody><tr><td class=\"nw\">字体缺失咨询</td><td class=\"nw\">偶尔一条</td><td class=\"nw\">每天几十条</td><td>使用说明第 1 页写字体安装；自动回复附官方链接</td></tr><tr><td class=\"nw\">软件兼容</td><td>只测了 LibreOffice</td><td>PowerPoint、WPS、Keynote 各版本都会有人问</td><td>建兼容性表，标“已测 / 未测”</td></tr><tr><td class=\"nw\">盗版转卖</td><td class=\"nw\">不明显</td><td class=\"nw\">文件被拆包转卖</td><td>文件属性写作者信息；网页工具公开，降低盗版吸引力</td></tr><tr><td class=\"nw\">版本维护</td><td>1 套 × 3 比例</td><td>多套 × 多比例 × 多格式</td><td>所有文件由同一份参数脚本生成（本页工具已经是这样）</td></tr><tr><td class=\"nw\">发货渠道</td><td class=\"nw\">网盘链接</td><td class=\"nw\">链接失效、被风控</td><td>准备两个备用网盘；话术里写补发方式</td></tr><tr><td class=\"nw\">定制需求</td><td class=\"nw\">很少</td><td class=\"nw\">大量“帮我改一下”</td><td>定制单独报价，或明确不接</td></tr></tbody></table></div>"
  },
  {
   "no": "A3",
   "id": "principles-full",
   "title": "排版原则 7 条：怎么落实、怎么检查",
   "summary": "留白先定、只有一套网格、字号从比例来、金线只用一次、占位图写尺寸、示例内容虚构、导出即验证。",
   "html": "<div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">原则</th><th scope=\"col\">在母版里怎么落实</th><th scope=\"col\">检查方式</th></tr></thead><tbody><tr><td class=\"nw\">留白先定</td><td>先定边距（短边 12%）和下边距倍数，再往里放内容</td><td>工具里滑块调整，留白率实时显示</td></tr><tr><td class=\"nw\">只有一套网格</td><td>7 个版式都用同一套 12 列；换 6 / 8 列时按比例换算</td><td>t1：81 组参数（3 比例 × 3 列数 × 3 留白 × 3 栏距）× 7 版式 = 567 次校验全部通过</td></tr><tr><td class=\"nw\">字号从比例来</td><td>正文 × 比例的幂得出 6 级字号，标题行高吸附基线</td><td>t1：手算 9 / 12 / 16 / 21.5 / 28.5 / 38 对上</td></tr><tr><td class=\"nw\">金线只用一次</td><td>每页最多一条金色细线，其余全是墨色和暖灰</td><td class=\"nw\">看 7 张示例页</td></tr><tr><td class=\"nw\">占位图写尺寸</td><td>灰色块上写「图片占位 宽×高 pt」，买家知道该裁多大的图</td><td>python-pptx 读回坐标</td></tr><tr><td class=\"nw\">示例内容虚构</td><td>项目名、图注都标“虚构示例 / 占位”</td><td class=\"nw\">文案扫描</td></tr><tr><td class=\"nw\">导出即验证</td><td>每种导出都用第三方工具打开一次</td><td>t3：LibreOffice、python-pptx、pdf-lib、Style Dictionary</td></tr></tbody></table></div>"
  },
  {
   "no": "A4",
   "id": "github-evidence",
   "title": "GitHub 考据：Top 3、首轮失败、复现命令与未纳入仓库",
   "summary": "PptxGenJS / Style Dictionary / python-pptx 的实测记录；5 条首轮问题与修复；20 条复现命令。",
   "html": "<h4>Top 3 实测</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">项目</th><th scope=\"col\">做了什么</th><th scope=\"col\">结果</th><th scope=\"col\">状态</th></tr></thead><tbody><tr><td>gitbrent/PptxGenJS</td><td>浏览器包生成 PPTX；Playwright 点击下载 3 组参数；LibreOffice 无界面模式转 PDF。</td><td>7 张幻灯片 / 7 页备注；LibreOffice 转出 7 页，960.009 x 540 pts；中文标题可读。</td><td class=\"nw\">实测通过</td></tr><tr><td>style-dictionary 5.8.1</td><td>读入导出的 DTCG token，编译成 CSS 变量与 JS。</td><td>--color-gold: #a88a52; --grid-gutter: 32.4px; --font-sans: &#x27;Source Han Sans SC&#x27;, &#x27;Noto Sans CJK SC&#x27;, &#x27;PingFang SC&#x27;, &#x27;Microsoft YaHei&#x27;, sans-serif; --size-h1: 57px;</td><td class=\"nw\">实测通过</td></tr><tr><td>scanny/python-pptx</td><td>作为第二个解析器读回 3 组 PPTX，核对尺寸、母版名、每页所用母版、占位图坐标与备注。</td><td>母版：DEFAULT、封面、目录、章节页、大图页、图文混排页、图纸页、结尾页；封面占位图匹配 1 个。</td><td class=\"nw\">实测通过</td></tr></tbody></table></div><h4>首轮失败与修复</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">测试</th><th scope=\"col\">首轮发现</th><th scope=\"col\">原因</th><th scope=\"col\">处理</th><th scope=\"col\">类型</th></tr></thead><tbody><tr><td>全组合校验（写 t1 前的首次运行）</td><td>8 列时 6 个版式报“超出内容区”，最后一列右缘超出 0.04pt</td><td>列宽先四舍五入到 0.01pt（89.625 → 89.63），再累加 7 次，误差累积</td><td>列线和列右缘都从未取整的列宽计算，另存 ends 数组</td><td class=\"nw\">真实 bug</td></tr><tr><td>t3 Top 3：LibreOffice 打开 PPTX</td><td>断言页面等于 960×540pt 失败，LibreOffice 转出的 PDF 是 960.009×540</td><td>LibreOffice 内部用 1/100 mm 存页面尺寸，960pt = 338.667mm 被取整成 338.67mm，回算成 960.009pt；PPTX 里写的是 12192000 EMU，python-pptx 读回是 960pt</td><td>导出文件本身没问题，断言改为 ±0.1pt 容差，并在报告里注明这一换算误差</td><td class=\"nw\">测试写得太严</td></tr><tr><td>t3 Top 3：LibreOffice 渲染 PPTX 后人工看图</td><td>标题、章节名在 LibreOffice 里居中显示，和网页预览的左对齐不一致；目录页只有“目录”两个字，没有条目</td><td>PptxGenJS 的占位符没写 align 时，标题类占位符在 LibreOffice 里按居中处理；示例内容表里漏了目录页的 list 和页码</td><td>母版占位符和示例文字都显式写 align:&#x27;left&#x27;、valign:&#x27;top&#x27;；补上目录条目和页码，重新导出后再转 PDF 核对</td><td>真实 bug（断言没抓到，看渲染图才发现）</td></tr><tr><td>t5 页面工具：键盘切换缩略图后的焦点</td><td>按 Enter 切换版式后，焦点掉回 body（document.activeElement 无 outline），键盘用户得从头 Tab</td><td>render() 每次用 innerHTML 重建缩略图按钮，原来获得焦点的按钮被销毁</td><td>点击缩略图后重绘，再把焦点放回当前版式的按钮</td><td>真实 bug（可访问性）</td></tr><tr><td>shot25 首页首次截图</td><td>styles.css 返回 404，页面无样式；390 宽横向溢出 658px；SVG 图表报“未加载”</td><td>写样式表的那一步因脚本类型检查失败没有执行，文件根本不存在；SVG 用了 loading=lazy，测试滚动太快，图片还没请求</td><td>补写 styles.css，窄屏的 grid 列改成 minmax(0,1fr)；测试里先把 lazy 图片改成立即加载并等待完成，再检查 alt 和加载状态</td><td>流程失误 + 测试写法问题</td></tr></tbody></table></div><h4>复现命令</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">仓库</th><th scope=\"col\">命令</th></tr></thead><tbody><tr><td>gitbrent/PptxGenJS</td><td>cd trials &amp;&amp; npm i pptxgenjs@4 &amp;&amp; node t4_export.mjs &amp;&amp; node t3_top3.mjs</td></tr><tr><td>style-dictionary/style-dictionary</td><td>cd trials &amp;&amp; npm i style-dictionary@5 &amp;&amp; node t3_top3.mjs</td></tr><tr><td>scanny/python-pptx</td><td>cd trials &amp;&amp; pip install python-pptx &amp;&amp; node t3_top3.mjs   # 内部调用 python3 t3_pptx.py</td></tr><tr><td>LibreOffice/core</td><td>soffice -env:UserInstallation=file:///tmp/lo --headless --convert-to pdf exports/*.pptx</td></tr><tr><td>tokens-studio/figma-plugin</td><td>Figma → 插件 → Tokens Studio → Load from file → 选 tokens.json → Create Variables</td></tr><tr><td>Hopding/pdf-lib</td><td>cd trials &amp;&amp; npm i pdf-lib &amp;&amp; node t3_top3.mjs</td></tr><tr><td>design-tokens/community-group</td><td>git clone https://github.com/design-tokens/community-group &amp;&amp; ls technical-reports</td></tr><tr><td>tokens-studio/sd-transforms</td><td>npm i @tokens-studio/sd-transforms</td></tr><tr><td>notofonts/noto-cjk</td><td>fc-list | grep -i &#x27;Noto Serif CJK&#x27;</td></tr><tr><td>adobe-fonts/source-han-sans</td><td>https://github.com/adobe-fonts/source-han-sans/releases</td></tr><tr><td>microsoft/playwright</td><td>cd trials &amp;&amp; npm i playwright-core &amp;&amp; node t5_app.mjs</td></tr><tr><td>dequelabs/axe-core</td><td>cd trials &amp;&amp; npm i axe-core &amp;&amp; node t5_app.mjs</td></tr><tr><td>lukasoppermann/design-tokens</td><td>Figma → 插件 → Design Tokens → Export</td></tr><tr><td>marp-team/marp-cli</td><td>npx @marp-team/marp-cli slides.md --pptx</td></tr><tr><td>penpot/penpot</td><td>docker compose（见官方文档）</td></tr><tr><td>slidevjs/slidev</td><td>npm init slidev</td></tr><tr><td>hakimel/reveal.js</td><td>npm i reveal.js</td></tr><tr><td>ianrose/typesettings</td><td>npm i typesettings</td></tr><tr><td>2metres/typographic</td><td>npm i typographic</td></tr><tr><td>jpedroribeiro/Baseliner</td><td>Chrome 扩展商店安装</td></tr></tbody></table></div><h4>没有纳入</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">仓库</th><th scope=\"col\">原因</th></tr></thead><tbody><tr><td>jeromev/baselinegrid.scss</td><td>和 Baseliner 功能重复，28★，只是 SCSS 混入</td></tr><tr><td>GordenSun/GordenPPTSkill</td><td>README 写明非商业使用，且含联系方式引流；副业要商用，不纳入，也不参考它的版式</td></tr><tr><td>longplay45/swiss-grid-generator</td><td>API 返回仓库不可访问，无法核验最新 commit</td></tr><tr><td>summersummer-liu/dsh-swiss-grid</td><td>API 返回仓库不可访问，无法核验最新 commit</td></tr></tbody></table></div>"
  },
  {
   "no": "A5",
   "id": "risks-models",
   "title": "风险清单 20 条与思维模型 26 个",
   "summary": "从竞品复制、图片授权、字体商用、平台规则到止损线；20 条风险逐条有做法，26 个模型说明在本方向怎么用。",
   "html": "<div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">#</th><th scope=\"col\">风险</th><th scope=\"col\">做法</th><th scope=\"col\">对应</th></tr></thead><tbody><tr><td class=\"nw\">1</td><td class=\"nw\">复制竞品版式</td><td>版式全部由本工具的网格算法生成；不下载、不参考竞品源文件；GordenPPTSkill 因非商业许可排除</td><td class=\"nw\">②</td></tr><tr><td class=\"nw\">2</td><td class=\"nw\">示例图片授权</td><td>只用灰色占位块和 AI 生成的示意图；不使用任何网图、事务所作品图</td><td class=\"nw\">②⑤</td></tr><tr><td class=\"nw\">3</td><td class=\"nw\">字体商用授权</td><td>默认思源黑体 / 宋体（OFL 1.1）；不内置方正、汉仪等商用字体</td><td class=\"nw\">③</td></tr><tr><td class=\"nw\">4</td><td>¥0.10 小刀价竞争</td><td>不跟价；用免费网页工具和预览图引流</td><td class=\"nw\">③</td></tr><tr><td class=\"nw\">5</td><td class=\"nw\">单品价格未知</td><td>上架前手动截图 5–10 个同类单品，再定最终价格</td><td class=\"nw\">③</td></tr><tr><td class=\"nw\">6</td><td>Keynote 打不开或错位</td><td>详情页写明 Keynote 未实测；你用 Mac 实测后再改文案</td><td class=\"nw\">③</td></tr><tr><td class=\"nw\">7</td><td class=\"nw\">WPS 显示差异</td><td>D2 由你本机实测；记录差异写进说明</td><td class=\"nw\">④</td></tr><tr><td class=\"nw\">8</td><td>LibreOffice 尺寸取整</td><td>960.009 vs 960pt 的差异来自 1/100mm 取整，PPTX 本身是 960pt；已记录</td><td class=\"nw\">验证</td></tr><tr><td class=\"nw\">9</td><td>把累计销量当单品销量</td><td>所有「Lin素材」数字都标“全店累计”</td><td class=\"nw\">证据</td></tr><tr><td class=\"nw\">10</td><td class=\"nw\">挂牌价当成交价</td><td>¥0.10 只写作标价</td><td class=\"nw\">证据</td></tr><tr><td class=\"nw\">11</td><td>Figma 导入失败</td><td>Tokens Studio 导入标“受限”；给出导入步骤和示例文件</td><td class=\"nw\">②</td></tr><tr><td class=\"nw\">12</td><td class=\"nw\">过度承诺“一键”</td><td>标题写“右键替换”，不写“一键”</td><td class=\"nw\">⑤</td></tr><tr><td class=\"nw\">13</td><td class=\"nw\">买家要求代改</td><td>售后边界写清；定制单独报价或不接</td><td class=\"nw\">③</td></tr><tr><td class=\"nw\">14</td><td class=\"nw\">网盘链接失效</td><td>两个备用网盘；话术写补发</td><td class=\"nw\">③</td></tr><tr><td class=\"nw\">15</td><td class=\"nw\">平台规则变化</td><td>虚拟商品规则以闲鱼当时规则为准，上架前你再看一次</td><td class=\"nw\">③</td></tr><tr><td class=\"nw\">16</td><td class=\"nw\">学生客群价格敏感</td><td>单套 ¥19.9 作为入口；套装才是主推</td><td class=\"nw\">③</td></tr><tr><td class=\"nw\">17</td><td class=\"nw\">投入挤占求职</td><td>止损线写死：两轮无成交就停</td><td class=\"nw\">④</td></tr><tr><td class=\"nw\">18</td><td class=\"nw\">被当成 AI 模板</td><td>展示网格计算过程和规格 PDF，说明每个数字的来源</td><td class=\"nw\">⑤</td></tr><tr><td class=\"nw\">19</td><td class=\"nw\">隐私</td><td>网页工具不收集任何数据，参数只写在链接里</td><td class=\"nw\">工具</td></tr><tr><td class=\"nw\">20</td><td class=\"nw\">小红书风控</td><td>本次没有打开或抓取小红书；展示帖由你本人发布</td><td class=\"nw\">证据</td></tr></tbody></table></div><h4>思维模型 20 个</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">#</th><th scope=\"col\">模型</th><th scope=\"col\">在本方向怎么用</th><th scope=\"col\">出处</th></tr></thead><tbody><tr><td class=\"nw\">1</td><td class=\"nw\">最小可行产品</td><td>1 套母版 × 3 比例，先看有没有人买</td><td class=\"nw\">精益创业</td></tr><tr><td class=\"nw\">2</td><td class=\"nw\">长尾分布</td><td>2,204 个宝贝平均 29.9 单，大头可能集中在少数爆款</td><td class=\"nw\">统计常识</td></tr><tr><td class=\"nw\">3</td><td class=\"nw\">锚定效应</td><td>合集 ¥99 让套装 ¥49 显得划算</td><td class=\"nw\">行为经济学</td></tr><tr><td class=\"nw\">4</td><td class=\"nw\">诱饵档</td><td>单套 ¥19.9 让套装的增量价值清楚</td><td class=\"nw\">定价策略</td></tr><tr><td class=\"nw\">5</td><td class=\"nw\">止损线</td><td>提前写死停的条件，避免沉没成本</td><td class=\"nw\">决策</td></tr><tr><td class=\"nw\">6</td><td class=\"nw\">沉没成本</td><td>已做的母版即便不卖，也能当作品集</td><td class=\"nw\">决策</td></tr><tr><td class=\"nw\">7</td><td class=\"nw\">差异化</td><td>不比宝贝数量，比网格质量和可调参数</td><td class=\"nw\">竞争策略</td></tr><tr><td class=\"nw\">8</td><td class=\"nw\">免费增值</td><td>网页工具免费，成品包收费</td><td class=\"nw\">商业模式</td></tr><tr><td class=\"nw\">9</td><td class=\"nw\">单一事实来源</td><td>所有导出文件由同一份参数生成</td><td class=\"nw\">工程</td></tr><tr><td class=\"nw\">10</td><td class=\"nw\">交叉验证</td><td>同一文件用两个独立解析器读回</td><td class=\"nw\">测试</td></tr><tr><td class=\"nw\">11</td><td class=\"nw\">反例测试</td><td>axe 放故意的错误，确认检查器会报错</td><td class=\"nw\">测试</td></tr><tr><td class=\"nw\">12</td><td class=\"nw\">约束即风格</td><td>只有一种强调色，反而形成辨识度</td><td class=\"nw\">设计</td></tr><tr><td class=\"nw\">13</td><td class=\"nw\">模块化比例</td><td class=\"nw\">字号按音程比例生成</td><td class=\"nw\">排版</td></tr><tr><td class=\"nw\">14</td><td class=\"nw\">基线网格</td><td>所有元素纵向吸附 9pt 基线</td><td class=\"nw\">排版</td></tr><tr><td class=\"nw\">15</td><td class=\"nw\">渐进披露</td><td>预览图先给总览，再给细节</td><td class=\"nw\">交互</td></tr><tr><td class=\"nw\">16</td><td class=\"nw\">用户旅程</td><td>从看到首图到替换完第一张图的全过程</td><td class=\"nw\">体验设计</td></tr><tr><td class=\"nw\">17</td><td class=\"nw\">待办任务</td><td>买家要的是“明天汇报不丢人”</td><td class=\"nw\">JTBD</td></tr><tr><td class=\"nw\">18</td><td class=\"nw\">帕累托</td><td>7 个版式覆盖大部分提案页面（推断）</td><td class=\"nw\">经验法则</td></tr><tr><td class=\"nw\">19</td><td class=\"nw\">可逆决策</td><td>定价、标题都能改，先上再调</td><td class=\"nw\">决策</td></tr><tr><td class=\"nw\">20</td><td class=\"nw\">证据分级</td><td>已知 / 算术 / 推断 / 未知 四级标注</td><td class=\"nw\">研究方法</td></tr></tbody></table></div><h4>补充 6 条</h4><ul><li><b>参数写进链接</b>：调好的母版能用一条链接分享给同学或客户</li><li><b>规格 PDF 当说明书</b>：买家不懂网格也能照着放内容</li><li><b>token 当桥梁</b>：同一套数字在 PPT 和 Figma 里一致</li><li><b>看渲染图</b>：断言全过的情况下，看图才发现标题居中问题</li><li><b>容差要写原因</b>：LibreOffice 的 0.009pt 误差写清来源再放宽</li><li><b>先免费后付费</b>：网页工具开放，验证兴趣再推成品</li></ul>"
  },
  {
   "no": "A6",
   "id": "rounds-verify",
   "title": "去 AI 味 5 轮与验证记录",
   "summary": "套话扫描、事实对账、证据口径、长句、术语解释 5 轮；t1 / t3 / t4 / t5 / 首页 / 部署逐项记录。",
   "html": "<h4>去 AI 味 5 轮</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">轮</th><th scope=\"col\">主题</th><th scope=\"col\">发现</th><th scope=\"col\">改动</th><th scope=\"col\">结果</th></tr></thead><tbody><tr><td class=\"nw\">R1</td><td class=\"nw\">套话和口头禅</td><td>套话词扫描命中 [&#x27;正好&#x27;, &#x27;恰好&#x27;]，都在“首轮失败与修复”表里我写的 LibreOffice 那一条；「就是」0 次、「直接」0 次。</td><td>「恰好 960×540pt」改成「等于 960×540pt」，「读回正好 960pt」改成「读回是 960pt」。</td><td class=\"nw\">套话词命中 []</td></tr><tr><td class=\"nw\">R2</td><td class=\"nw\">事实对账</td><td>t1 实际是 81 组参数 × 7 版式 = 567 次校验，正文写成了「567 种参数组合」（1 处）；「已在详情页写明」不成立，详情页还没写；t5 共 23 项，正文「23 项通过」对上；封面占位图实算 830×234pt，和正文一致。</td><td>改成「81 组参数 × 7 版式 = 567 次校验」；「已在详情页写明」改成「上架草稿里要写明」。</td><td>「567 种参数组合」剩 0 处</td></tr><tr><td class=\"nw\">R3</td><td class=\"nw\">证据口径</td><td>开头结论写「店铺长期成交，需求真实」1 处：「长期」只有 1 年数据，「需求真实」是判断，没写口径。</td><td>改成「一年全店累计卖出 65,790 件，说明有人为这类模板付费（单品销量未知）」。</td><td>「需求真实」剩 0 处；“全店累计”出现 4 次</td></tr><tr><td class=\"nw\">R4</td><td class=\"nw\">长句</td><td>正文里超过 60 字没有句号或分号的句子 6 句，最长 88 字（交付清单一句）。</td><td>交付清单、第 1 个决定、占位图替换 3 句拆短，箭头串改成完整句子。</td><td>超过 60 字的句子剩 3 句，最长 68 字</td></tr><tr><td class=\"nw\">R5</td><td class=\"nw\">术语和读者</td><td>第一次出现「token」时没有解释（任务书第 2 个决定）；「DTCG」出现 5 次都没说是什么；Top 3 表里 headless 没翻译；Style Dictionary 样例用「; 」拼接，变成「;;」。</td><td>token、DTCG、headless 第一次出现处加一句解释；样例改用空格拼接。</td><td>「;;」剩 0 处；token 首次出现处带解释：是</td></tr></tbody></table></div><h4>验证记录</h4><div class=\"tw\"><table class=\"\"><thead><tr><th scope=\"col\">检查</th><th scope=\"col\">结果</th><th scope=\"col\">原始记录</th></tr></thead><tbody><tr><td>t1 网格与导出核心（手算对账 + 567 次版式校验）</td><td class=\"nw\">31/31</td><td>trials/t1_result.json</td></tr><tr><td>t3 Top 3 + PDF 交叉校验</td><td class=\"nw\">21/21</td><td>trials/t3_result.json</td></tr><tr><td>t4 浏览器点击导出 3 组参数</td><td>3 组，脚本错误 0</td><td>trials/t4_result.json</td></tr><tr><td>t5 页面工具（控件、键盘、axe 含反例、外部请求、390 宽、file://）</td><td class=\"nw\">23/23</td><td>trials/t5_result.json</td></tr><tr><td>首页内容、交互、锚点、图片、移动端与 axe</td><td class=\"nw\">33/33</td><td>trials/shot25_result.json</td></tr><tr><td>上线后 t4 / t5（线上地址）</td><td>3 组导出；22/22</td><td>trials/t5_live_result.json</td></tr><tr><td>上线后首页内容与交互</td><td class=\"nw\">33/33</td><td>trials/shot25_live_result.json</td></tr><tr><td>部署逐文件核对（curl 返回 200 + 逐字节比对）</td><td class=\"nw\">39/39</td><td>trials/deploy_check.json</td></tr></tbody></table></div>"
  }
 ],
 "counts": {
  "measured": 7,
  "readonly": 12,
  "limited": 1
 }
};
