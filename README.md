# 高留白极简提案母版（方向 25）

给建筑、工业、产品提案用的 PPT 母版系统和网页排版工具。7 种版式（封面、目录、章节页、大图页、图文混排页、图纸页、结尾页），3 种比例（16:9 / 4:3 / A3 横向），一套可调的 12 列网格。工具在浏览器本地运行，不联网，可导出 PPTX（含母版）、PDF 网格规格、Figma 可用的 DTCG token。

- 在线页面：https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/
- 母版工具：https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/app.html
- 完整报告：report.md

## 目录

| 路径 | 内容 |
|---|---|
| app.html / app.js / app.css | 母版工具（整个文件夹可离线打开） |
| lib/master-core.js | 纯函数：参数校验、网格、字号阶梯、7 个版式、留白率、token、PDF、PPTX |
| vendor/pptxgen.bundle.js | PptxGenJS 4.0.1 浏览器包（MIT，见 vendor/LICENSE-pptxgenjs.txt） |
| samples/ | 仓库核验记录、README 摘录、排序结果 |
| trials/ | 测试：t1 核心、t3 Top 3、t4 浏览器导出、t5 页面、shot25 截图与文案；first_run_findings.json 记录每个测试的首轮问题 |
| iterations/ | 5 轮去 AI 味记录 |
| _content.py / _sections.py / _gen_site.py | 生成 index.html 和 report.md |

## 重跑测试

```bash
cd trials
npm i playwright-core@1 axe-core pptxgenjs@4 style-dictionary@5 pdf-lib
pip install python-pptx            # t3 读回 PPTX 用
node t1_core.mjs
node t4_export.mjs                 # 浏览器点击导出 3 组参数到 ../exports
node t3_top3.mjs                   # 需要 LibreOffice（soffice）和 poppler-utils
node t5_app.mjs && node shot25.mjs
```

示例项目「滨水社区图书馆」为虚构，预览和导出只有灰色占位图。默认字体思源黑体 / 思源宋体为 SIL OFL 1.1，可商用。插图为 AI 生成。Keynote、PowerPoint、WPS 和 Figma 导入没有在本机实测。

代码 MIT 许可。
