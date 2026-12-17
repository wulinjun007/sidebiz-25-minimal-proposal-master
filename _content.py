# -*- coding: utf-8 -*-
# 方向 25 的 20 个 GitHub 仓库：评分 + 机制 + 借鉴点。stars / commit / 日期在 samples/raw-info.json（10:27 前后核验，上海时间）。
# 字段：name, 适配40, 可交付25, 可验证25, 维护许可10, 状态, 核心机制, 能借什么, 用在, 证据, 复现命令, 注意, 许可
R = [
 ("gitbrent/PptxGenJS", 37, 24, 24, 8, "实测通过", "在浏览器或 Node 里用 JS 生成 .pptx，支持 defineSlideMaster 定义母版和占位符", "网页工具里按参数实时生成带母版的 PPTX，买家打开后在“版式”里能看到 7 个中文母版", "PPTX 导出", "t3：浏览器导出 3 组参数的 PPTX，LibreOffice 26.8 打开转 PDF 得 7 页；标题左对齐问题首轮看图发现并修复", "cd trials && npm i pptxgenjs@4 && node t4_export.mjs && node t3_top3.mjs", "浏览器包需要 JSZip（bundle 版已含）；Node 下用 CJS 版；最新 commit 在 2025-06，发布节奏放缓", "MIT"),
 ("style-dictionary/style-dictionary", 33, 22, 24, 10, "实测通过", "把一份 token JSON 编译成 CSS 变量、JS、iOS、Android 等多种格式", "导出的 DTCG token 用它编译成 CSS 变量，验证 token 能被工具链消费；套装里可附 CSS 版", "token 导出校验", "t3：5.8.1 读入导出的 token，输出 --grid-gutter: 32.4px、--size-h1: 57px、金箔色和字体栈", "cd trials && npm i style-dictionary@5 && node t3_top3.mjs", "5.x 是 ESM，package.json 子路径不能 require（首轮报错已改）", "Apache-2.0"),
 ("scanny/python-pptx", 34, 23, 24, 7, "实测通过", "Python 读写 .pptx，能读母版名称、占位符位置和备注", "作为独立的第二个解析器读回导出文件，核对版式名称、占位图坐标和替换说明", "PPTX 读回核对", "t3：读回 7 张示例页、7 个中文母版名，封面占位图坐标和网格计算相差 <0.05pt，3 组参数都通过", "cd trials && pip install python-pptx && node t3_top3.mjs   # 内部调用 python3 t3_pptx.py", "最新 commit 2024-08；只做读回，不用它生成", "MIT"),
 ("tokens-studio/figma-plugin", 32, 22, 12, 9, "受限", "Figma 插件，导入 JSON token 后生成 Figma Variables / Styles", "买家在 Figma 里用它导入 tokens.json，得到边距、栏距、字号变量", "Figma 导入路径", "受限：导入要在 Figma 桌面端里装插件操作，本次不在你的 Figma 里建文件；只核对了 README 支持 DTCG 格式", "Figma → 插件 → Tokens Studio → Load from file → 选 tokens.json → Create Variables", "新版 DTCG 把 dimension 写成 {value, unit} 对象，插件对这种写法的支持本次未实测；交付前先用示例文件试导一次", "MIT"),
 ("LibreOffice/core", 25, 18, 23, 9, "实测通过", "开源办公套件，headless 模式能把 PPTX 转成 PDF", "代替手头没有的 PowerPoint / Keynote 做“能不能打开”的第三方验证", "打开验证", "t3：soffice --headless --convert-to pdf 转出 7 页，页面 960.009×540（1/100mm 取整误差，已记录）", "soffice -env:UserInstallation=file:///tmp/lo --headless --convert-to pdf exports/*.pptx", "GitHub 字段显示 GPL-3.0，官方许可页写 MPL-2.0；只当验证工具用，不分发", "MPL-2.0 / GPL-3.0"),
 ("Hopding/pdf-lib", 26, 18, 23, 5, "实测通过", "纯 JS 创建和解析 PDF", "作为第三方解析器加载自写的网格规格 PDF，核对页数和尺寸", "PDF 交叉校验", "t3：PDFDocument.load 读出 8 页 960×540；4:3、A3 两组也对", "cd trials && npm i pdf-lib && node t3_top3.mjs", "最新 commit 2021-11，长期未维护；所以页面里没用它生成，只用来校验", "MIT"),
 ("design-tokens/community-group", 30, 16, 14, 8, "只读核验", "W3C 社区组的 Design Tokens 格式规范（DTCG），定义 $value / $type", "导出的 token 按 DTCG 写：dimension 用 {value, unit}，fontFamily 用数组", "token 格式", "README 和规范仓库核对；格式由 t3 Style Dictionary 构建间接验证", "git clone https://github.com/design-tokens/community-group && ls technical-reports", "GitHub 显示 NOASSERTION，实际是 W3C 软件与文档许可", "W3C"),
 ("notofonts/noto-cjk", 24, 18, 16, 9, "只读核验", "Google 和 Adobe 合作的中日韩字体，Sans / Serif 两套", "作为思源字体的同源回退；本机 LibreOffice 渲染示例页用的就是本机已装的 Noto Serif CJK", "字体回退", "LICENSE 是 SIL OFL 1.1，可商用、可随作品分发（不能单独售卖字体）", "fc-list | grep -i 'Noto Serif CJK'", "仓库 license 字段为空，需看子目录 LICENSE", "OFL-1.1"),
 ("tokens-studio/sd-transforms", 28, 18, 14, 8, "只读核验", "让 Style Dictionary 读懂 Tokens Studio 导出的 token", "如果买家从 Figma 改完 token 再导回代码，用它做转换", "回流代码", "README 核对；本次 token 由 Style Dictionary 原生读取成功，没用到它", "npm i @tokens-studio/sd-transforms", "多一层依赖；只有走 Tokens Studio 回流时才需要", "MIT"),
 ("adobe-fonts/source-han-sans", 26, 20, 10, 10, "只读核验", "思源黑体，开源泛 CJK 字体", "母版默认字体；售后“字体缺失”时给官方下载地址", "默认字体", "LICENSE.txt 为 SIL OFL 1.1，可商用", "https://github.com/adobe-fonts/source-han-sans/releases", "安装包较大；建议附官方链接，不在套装里重新打包", "OFL-1.1"),
 ("microsoft/playwright", 18, 12, 24, 10, "实测通过", "自动化真实浏览器", "跑页面工具的点击、下载、键盘、移动端测试", "页面测试", "t5：23 项通过；t4：点击 3 个导出按钮各下载 3 组文件", "cd trials && npm i playwright-core && node t5_app.mjs", "只用 chromium headless", "Apache-2.0"),
 ("lukasoppermann/design-tokens", 24, 16, 10, 7, "只读核验", "Figma 插件，把 Figma 样式导出成 token", "反方向：买家在 Figma 改好样式后导出 token", "Figma 导出", "README 写明对 DTCG 只部分支持", "Figma → 插件 → Design Tokens → Export", "部分支持 DTCG，不作为主路径推荐", "MIT"),
 ("dequelabs/axe-core", 14, 10, 24, 9, "实测通过", "自动化可访问性检查", "检查工具页 WCAG 2 A/AA，并放反例确认它真的会报错", "可访问性", "t5：0 违规；反例里的无 alt 图、空按钮、低对比都被抓到", "cd trials && npm i axe-core && node t5_app.mjs", "自动检查覆盖有限，还要手测键盘", "MPL-2.0"),
 ("marp-team/marp-cli", 22, 15, 10, 9, "只读核验", "Markdown 写幻灯片，导出 PDF / PPTX / HTML", "以后可做“Markdown 填内容 → 套母版”的生成器", "后续扩展", "README 核对；PPTX 导出是整页图片，不可编辑", "npx @marp-team/marp-cli slides.md --pptx", "导出的 PPTX 文字不可编辑，不适合当母版交付", "MIT"),
 ("penpot/penpot", 20, 14, 8, 9, "只读核验", "开源设计工具，支持 token", "给不用 Figma 的买家一个开源替代", "后续扩展", "README 核对；没有导入实测", "docker compose（见官方文档）", "自托管成本高；用户量小", "MPL-2.0"),
 ("slidevjs/slidev", 18, 12, 10, 10, "只读核验", "面向开发者的网页幻灯片", "布局组件化的思路：版式 = 组件 + 插槽", "思路参考", "README 核对", "npm init slidev", "目标用户是开发者，不是建筑和工业设计师", "MIT"),
 ("hakimel/reveal.js", 16, 12, 10, 10, "只读核验", "HTML 幻灯片框架", "网页版作品展示的备选形式", "思路参考", "README 核对", "npm i reveal.js", "提案场景主要还是 PPT / Keynote / PDF", "MIT"),
 ("ianrose/typesettings", 22, 10, 10, 4, "只读核验", "Sass 版式工具：模块化字号比例 + 基线", "字号阶梯按比例生成、行高对齐基线的算法思路", "字号阶梯", "README 核对；最新 commit 2020-12", "npm i typesettings", "多年未更新，只借思路", "MIT"),
 ("2metres/typographic", 20, 8, 8, 3, "只读核验", "Stylus 版式工具：按比例自适应字号", "比例名（纯四度、黄金比）做成下拉选项", "字号比例命名", "README 核对；最新 commit 2016-10", "npm i typographic", "很久没维护", "MIT"),
 ("jpedroribeiro/Baseliner", 16, 8, 8, 7, "只读核验", "浏览器扩展，在网页上叠加基线网格", "预览里的“基线”开关", "参考线", "README 核对", "Chrome 扩展商店安装", "只在网页上用，和导出文件无关", "MIT"),
]
EXCLUDED = [
 ("jeromev/baselinegrid.scss", "和 Baseliner 功能重复，28★，只是 SCSS 混入"),
 ("GordenSun/GordenPPTSkill", "README 写明非商业使用，且含联系方式引流；副业要商用，不纳入，也不参考它的版式"),
 ("longplay45/swiss-grid-generator", "API 返回仓库不可访问，无法核验最新 commit"),
 ("summersummer-liu/dsh-swiss-grid", "API 返回仓库不可访问，无法核验最新 commit"),
]
