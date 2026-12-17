# 展签 25｜高留白极简提案母版

给建筑、工业、产品提案用的 PPT 母版系统和网页排版工具。7 种版式（封面、目录、章节页、大图页、图文混排页、图纸页、结尾页），3 种比例（16:9 / 4:3 / A3 横向），一套可调的 12 列网格。工具在浏览器本地运行，不联网，可导出 PPTX（含母版）、PDF 网格规格、Figma 可用的 DTCG token。

- 在线页面：https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/
- 母版工具：https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/app.html
- 完整报告：report.md

## 这一版做了什么

- **首屏展台**：深色舞台 + 5 张矢量版式叠放，鼠标轻微视差、滚动微移，减少动态模式自动关闭。
- **7 版式 bento 画廊**：7 种版式 × 3 种比例共 21 张 SVG 版式示意；切换 16:9 / 4:3 / A3，图片、留白率、规格同步重算；点击卡片打开版式详情弹层，可直接跳到工具对应版式。
- **网格解剖**：目录页叠加列网格 / 基线开关，右侧实时显示边距、栏距、列宽、基线与 6 级字号阶梯。
- **工具与导出**：PPTX / PDF 网格规格 / Figma token 三张导出卡片 + 内嵌实时工具（自动撑开高度，小屏可单独打开）。
- **GitHub 考据**：20 个候选仓库支持按状态筛选、搜索、按分数 / Stars 排序；每个仓库可展开看机制、借用点、证据、复现命令与注意事项；Top 3 实测与首轮失败记录单独呈现。
- **50 个设计参照**：核验过的 50 个 GitHub 设计系统、组件库、Token、无障碍、动效仓库，按 stars 排序收进折叠区，并提炼 8 条落到母版和页面上的规则。
- **小生意验证与完整档案**：证据卡、三档建议价、7 天时间线、成功 / 观察 / 止损线、收入假设条、6 组可展开原始档案。
- **无外部依赖**：无外部字体、无 CDN、无统计脚本；无外部网络请求。字体用系统苹方 / 宋体回退。

## 目录

| 路径 | 内容 |
|---|---|
| index.html | 首页（静态设计源文件，数据由 assets/site-data.js 注入） |
| styles.css / site.js | 首页样式与交互：比例联动、网格解剖、弹层、仓库筛选、档案、进场动效 |
| app.html / app.css / app.js | 母版工具（整个文件夹可离线打开） |
| lib/master-core.js | 纯函数：参数校验、网格、字号阶梯、7 个版式、留白率、token、PDF、PPTX |
| slides/ | `tools/build_slides.mjs` 生成的 7 版式 × 3 比例矢量示意（21 张） |
| media/audience-*.svg | 建筑 / 工业 / 产品三类提案现场示意（3 张） |
| assets/site-data.js | `_build_site.py` 生成的首页数据：仓库、参照、首轮失败、档案 |
| vendor/pptxgen.bundle.js | PptxGenJS 4.0.1 浏览器包（MIT，见 vendor/LICENSE-pptxgenjs.txt） |
| samples/design-refs-50.json | 50 个设计参照仓库的核验快照（stars / 许可 / 分类） |
| samples/ | 仓库核验记录、README 摘录、排序结果 |
| trials/ | 测试：t1 核心、t3 Top 3、t4 浏览器导出、t5 页面、shot25 首页实测与截图 |
| iterations/ | 5 轮去 AI 味记录 |
| _content.py / _sections.py / _gen_site.py / _build_site.py | 报告与数据生成；report.md 由 _gen_site.py 生成 |

## 重建

```bash
node tools/build_slides.mjs     # 生成 21 张版式示意 + 3 张场景图
python3 _build_site.py          # 生成 assets/site-data.js（仓库、参照、档案）
python3 _gen_site.py            # 生成 report.md / samples，并刷新 site-data（不改 index.html）
```

`assets/img-data.js`、`diagrams/` 和旧版图表 SVG 已移除；旧版 AI 生成图不再被引用。

## 重跑测试

```bash
cd trials
npm i playwright-core@1 axe-core pptxgenjs@4 style-dictionary@5 pdf-lib
node t1_core.mjs                # 核心网格与导出：31/31
node t4_export.mjs              # 浏览器点击导出 3 组参数：3 组，脚本错误 0
node t5_app.mjs                 # 工具页：23/23
node shot25.mjs                 # 首页：33/33（含 axe、移动端、减少动态、交互）
node deploy_check.mjs           # 线上逐文件比对：39/39（需先部署）
pip install python-pptx          # t3 读回 PPTX 用；t3 另需 LibreOffice 与 poppler
```

## 设计口径

- **风格**：展签白（#f7f5f0 / 暖黑 / 暖灰 / 单条金线 #a88a52），深色展台对应 appleslides.com 的画廊感，浅色段落回到纸面。
- **排版**：网页用系统无衬线（苹方 / SF Pro 回退），版式示意保留宋体标题 + 黑体正文的提案语言；字号比例 1.333。
- **动效**：只动 `translate / transform / opacity`，进场 22px + 淡入（0.75s，`cubic-bezier(.16,1,.3,1)`），卡片 hover 位移 4–5px，视差仅跟随鼠标 / 滚动；`prefers-reduced-motion` 下全部关闭。
- **可访问性**：可见焦点环、原生 dialog、键盘可操作、图片 alt、40px 控件、WCAG 2 A/AA axe 0 违规（首页与工具页均含反例测试）。
- **图片来源**：全部为代码生成的矢量示意，不含网图、事务所作品图或 AI 生成图；示例项目「滨水社区图书馆」为虚构。

示例项目「滨水社区图书馆」为虚构，预览和导出只用灰色占位图。默认字体思源黑体 / 思源宋体为 SIL OFL 1.1，可商用。Keynote、PowerPoint、WPS 和 Figma 导入没有在本机实测。价格与收入均为建议 / 假设。

代码 MIT 许可。
