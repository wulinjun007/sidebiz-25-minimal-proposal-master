// t3_top3.mjs — Top 3 实测：PptxGenJS（浏览器导出的 PPTX 用 LibreOffice 打开）、python-pptx（读回核对）、Style Dictionary（token 构建）；另用 pdf-lib 和 poppler 打开 PDF
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { execSync } from 'child_process';
const require = createRequire(import.meta.url);
const C = require('../lib/master-core.js');
const HERE = path.dirname(new URL(import.meta.url).pathname), EXP = path.resolve(HERE, '../exports'), OUT = path.join(HERE, 'out');
fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const lines = [], res = {};
const ok = (n, c, i = '') => { c ? pass++ : fail++; lines.push((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : '  ' + (typeof i === 'string' ? i : JSON.stringify(i)))); };
const sh = (c) => execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const pptx = path.join(EXP, 'proposal-master-16x9-12col.pptx'), pdf = path.join(EXP, 'proposal-master-16x9-12col-grid.pdf'), tok = path.join(EXP, 'proposal-master-16x9-12col-tokens.json');
// 1 PptxGenJS 导出的文件：zip 结构 + LibreOffice 转 PDF
const list = sh('unzip -Z1 "' + pptx + '"').split('\n');
res.zip = { slides: list.filter(f => /^ppt\/slides\/slide\d+\.xml$/.test(f)).length, layouts: list.filter(f => /^ppt\/slideLayouts\/slideLayout\d+\.xml$/.test(f)).length, notes: list.filter(f => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(f)).length };
ok('PPTX 里有 7 张幻灯片、7 页备注', res.zip.slides === 7 && res.zip.notes === 7, res.zip);
ok('PPTX 里有 ≥7 个版式（7 个母版 + 默认）', res.zip.layouts >= 7, res.zip);
const lo = sh('cd "' + OUT + '" && timeout 180 soffice -env:UserInstallation=file:///tmp/d25-lo-profile --headless --convert-to pdf "' + pptx + '" 2>&1 || true');
const loPdf = path.join(OUT, 'proposal-master-16x9-12col.pdf');
res.libreoffice = { log: lo.trim().slice(0, 200), version: sh('soffice --version 2>/dev/null || true').trim() };
ok('LibreOffice Impress 能打开并转出 PDF', fs.existsSync(loPdf), lo);
if (fs.existsSync(loPdf)) {
  const info = sh('pdfinfo "' + loPdf + '"'); res.libreoffice.pages = +(info.match(/Pages:\s+(\d+)/) || [])[1]; res.libreoffice.size = (info.match(/Page size:\s+(.+)/) || [])[1];
  const [lw, lh] = (res.libreoffice.size || '').split(' x ').map(parseFloat);
  ok('LibreOffice 转出 7 页、960×540pt（±0.1pt，LO 按 1/100mm 取整）', res.libreoffice.pages === 7 && Math.abs(lw - 960) < 0.1 && Math.abs(lh - 540) < 0.1, res.libreoffice);
  const txt = sh('pdftotext "' + loPdf + '" -'); res.libreoffice.hasTitle = txt.includes('滨水社区图书馆');
  ok('转出的 PDF 里能读到中文示例标题', res.libreoffice.hasTitle);
  sh('pdftoppm -r 40 -png "' + loPdf + '" "' + path.join(OUT, 'lo') + '"');
}
// 2 python-pptx 读回
const g = C.computeGrid({}), cover = C.layout('cover', g)[0];
const pyOut = JSON.parse(sh('python3 "' + path.join(HERE, 't3_pptx.py') + '" "' + pptx + '" \'' + JSON.stringify({ coverImage: cover }) + '\''));
res.pythonPptx = pyOut;
ok('python-pptx：7 张、页面 960×540pt', pyOut.slides === 7 && Math.abs(pyOut.slideW_pt - 960) < 0.01 && Math.abs(pyOut.slideH_pt - 540) < 0.01, pyOut);
ok('python-pptx：版式名称含 7 个中文母版', C.ORDER.every(id => pyOut.layouts.includes(C.LAYOUTS[id].name)), pyOut.layouts);
ok('python-pptx：每张示例页用对了母版', JSON.stringify(pyOut.slideLayouts) === JSON.stringify(C.ORDER.map(id => C.LAYOUTS[id].name)), pyOut.slideLayouts);
ok('python-pptx：封面占位图位置与网格计算一致（±0.05pt）', pyOut.coverImageMatches >= 1, { expected: cover, shapes: pyOut.coverLayoutShapes });
ok('python-pptx：封面示例文字', pyOut.slide1Texts.some(t => t.includes('滨水社区图书馆')), pyOut.slide1Texts);
ok('python-pptx：备注里有占位图替换说明', pyOut.notes1.includes('更改图片'));
// 3 Style Dictionary
const SD = (await import('style-dictionary')).default;
const sdOut = path.join(OUT, 'sd') + '/';
const sd = new SD({ source: [tok], platforms: { css: { transformGroup: 'css', buildPath: sdOut, files: [{ destination: 'variables.css', format: 'css/variables' }] }, js: { transformGroup: 'js', buildPath: sdOut, files: [{ destination: 'tokens.js', format: 'javascript/es6' }] } }, log: { verbosity: 'silent', warnings: 'disabled' } });
await sd.buildAllPlatforms();
const css = fs.readFileSync(sdOut + 'variables.css', 'utf8'); res.styleDictionary = { version: JSON.parse(fs.readFileSync(path.join(HERE,'node_modules/style-dictionary/package.json'),'utf8')).version, cssLines: css.split('\n').filter(l => l.includes('--')).length, sample: css.split('\n').filter(l => /gutter|gold|size-h1|font-sans/.test(l)).map(s => s.trim()) };
ok('Style Dictionary：CSS 变量含金箔色', /--color-gold: #a88a52;/.test(css), res.styleDictionary.sample);
ok('Style Dictionary：栏距输出 32.4px', /--grid-gutter: 32\.4px;/.test(css), res.styleDictionary.sample);
ok('Style Dictionary：h1 字号输出 57px', /--size-h1: 57px;/.test(css), res.styleDictionary.sample);
ok('Style Dictionary：字体栈输出', /--font-sans: .*Source Han Sans SC/.test(css), res.styleDictionary.sample);
// 4 PDF：pdf-lib + poppler
const { PDFDocument } = require('pdf-lib');
const doc = await PDFDocument.load(fs.readFileSync(pdf)); res.pdfLib = { pages: doc.getPageCount(), size: doc.getPage(0).getSize(), title: doc.getTitle() };
ok('pdf-lib 能解析导出的 PDF：8 页 960×540', res.pdfLib.pages === 8 && res.pdfLib.size.width === 960 && res.pdfLib.size.height === 540, res.pdfLib);
const pinfo = sh('pdfinfo "' + pdf + '" 2>&1'); res.poppler = { pages: +(pinfo.match(/Pages:\s+(\d+)/) || [])[1], warnings: sh('pdftotext "' + pdf + '" /dev/null 2>&1 || true').trim() };
ok('poppler 打开 PDF 无报错、8 页', res.poppler.pages === 8 && res.poppler.warnings === '', res.poppler);
sh('pdftoppm -r 40 -png -f 1 -l 2 "' + pdf + '" "' + path.join(OUT, 'grid') + '"');
// 5 另外两组参数（4:3 八列、A3 六列）导出的文件也逐个打开
for (const [stem, W, H] of [['proposal-master-4x3-8col', 720, 540], ['proposal-master-A3-6col', 1190.6, 841.9]]) {
  const pp = path.join(EXP, stem + '.pptx'), pd = path.join(EXP, stem + '-grid.pdf'), tk = path.join(EXP, stem + '-tokens.json');
  const py2 = JSON.parse(sh('python3 "' + path.join(HERE, 't3_pptx.py') + '" "' + pp + '" \'' + JSON.stringify({ coverImage: C.layout('cover', C.computeGrid(JSON.parse(fs.readFileSync(tk, 'utf8')).$extensions['proposal-master'].params))[0] }) + '\''));
  ok(stem + '：python-pptx 读回 7 张、尺寸对、封面占位图位置对', py2.slides === 7 && Math.abs(py2.slideW_pt - W) < 0.05 && Math.abs(py2.slideH_pt - H) < 0.05 && py2.coverImageMatches >= 1, py2);
  const d2 = await PDFDocument.load(fs.readFileSync(pd)); const sz = d2.getPage(0).getSize();
  ok(stem + '：pdf-lib 解析 8 页、尺寸对', d2.getPageCount() === 8 && Math.abs(sz.width - W) < 0.05 && Math.abs(sz.height - H) < 0.05, sz);
}
res.pass = pass; res.total = pass + fail; res.lines = lines;
fs.writeFileSync(path.join(HERE, 't3_result.json'), JSON.stringify(res, null, 1));
console.log(lines.join('\n')); console.log('t3: ' + pass + '/' + (pass + fail));
process.exitCode = fail ? 1 : 0;
