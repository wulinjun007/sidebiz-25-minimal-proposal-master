// t5_app.mjs — 页面工具实测：控件改动 → 预览变化、版式切换、链接参数还原、键盘操作、axe（含反例）、外部请求、390 宽移动端、file:// 离线
import { chromium } from 'playwright-core'; import path from 'path'; import fs from 'fs'; import { serve } from './serve.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname), root = path.resolve(HERE, '..');
const BASE = process.env.URLX || null; const s = BASE ? null : await serve(root, 8727);
const origin = BASE || 'http://127.0.0.1:8727/';
const AXE = fs.readFileSync(path.join(HERE, 'node_modules/axe-core/axe.min.js'), 'utf8');
let pass = 0, fail = 0; const lines = [];
const ok = (n, c, i = '') => { c ? pass++ : fail++; lines.push((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : '  ' + JSON.stringify(i).slice(0, 300))); };
const b = await chromium.launch();
async function open(url, vp) {
  const ctx = await b.newContext({ viewport: vp || { width: 1280, height: 900 } }); const p = await ctx.newPage();
  const ext = [], errs = [];
  p.on('request', r => { const u = r.url(); if (!u.startsWith(origin) && !u.startsWith('blob:') && !u.startsWith('data:') && !u.startsWith('file:')) ext.push(u); });
  p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(url); await p.waitForTimeout(300); return { p, ctx, ext, errs };
}
const { p, ctx, ext, errs } = await open(origin + 'app.html');
const vb = () => p.$eval('#big svg', e => e.getAttribute('viewBox'));
const gridCount = () => p.$$eval('#big svg rect[opacity=".07"]', a => a.length);
ok('默认 16:9、12 列', (await vb()) === '0 0 960 540' && (await gridCount()) === 12, [await vb(), await gridCount()]);
ok('默认规格表：边距 64.8、列宽 54.35、基线 9', await p.$eval('#spec', e => /64\.8/.test(e.textContent) && /54\.35/.test(e.textContent) && /9（42 行）/.test(e.textContent)));
const ws0 = await p.textContent('#big-meta');
await p.fill('#margin', '18'); await p.dispatchEvent('#margin', 'input');
const ws1 = await p.textContent('#big-meta');
ok('拖留白滑块 → 读数和留白率都变', (await p.textContent('#o-margin')) === '18%' && ws0 !== ws1 && /97\.2/.test(await p.textContent('#spec')), [ws0, ws1]);
await p.selectOption('#cols', '8'); ok('列数改 8 → 预览 8 列', (await gridCount()) === 8);
await p.check('input[name=ratio][value="4:3"]'); ok('比例改 4:3 → 画布 720×540', (await vb()) === '0 0 720 540');
await p.check('input[name=ratio][value="A3"]'); ok('比例改 A3 → 画布 1190.6×841.9', (await vb()) === '0 0 1190.6 841.9');
await p.selectOption('#scale', '1.618'); ok('字号比例改黄金比 → display 行字号变大', await p.$eval('#spec', e => { const r = [...e.querySelectorAll('tbody tr')].find(t => t.textContent.startsWith('display')); return r && parseFloat(r.children[1].textContent) > 60; }));
await p.check('#showBaseline'); ok('打开基线 → 出现基线', (await p.$$eval('#big svg line[stroke-width=".3"]', a => a.length)) > 20);
await p.uncheck('#showGrid'); ok('关掉列网格 → 列色块消失', (await gridCount()) === 0);
await p.click('#thumbs button[data-id="drawing"]');
ok('点缩略图切到图纸页，aria-pressed 跟着变', (await p.textContent('#big-name')) === '图纸页' && (await p.getAttribute('#thumbs button[data-id="drawing"]', 'aria-pressed')) === 'true');
const hash = await p.evaluate(() => location.hash);
ok('参数写进链接', /ratio=A3/.test(hash) && /cols=8/.test(hash) && /page=drawing/.test(hash), hash);
const v = await p.evaluate(() => { const C = window.MasterCore, pr = window.__master.params(), g = C.computeGrid(pr); return C.ORDER.map(id => C.validateLayout(C.layout(id, g), g).length); });
ok('当前参数下 7 个版式全部通过网格校验', v.every(n => n === 0), v);
// 还原
const q = await open(origin + 'app.html' + hash);
ok('用这条链接打开 → 参数和版式还原', (await q.p.$eval('#big svg', e => e.getAttribute('viewBox'))) === '0 0 1190.6 841.9' && (await q.p.textContent('#big-name')) === '图纸页' && (await q.p.inputValue('#cols')) === '8');
await q.ctx.close();
// 键盘
const k = await open(origin + 'app.html');
await k.p.focus('#base'); await k.p.keyboard.press('ArrowRight'); await k.p.keyboard.press('ArrowRight');
ok('键盘：方向键调正文字号 12 → 14', (await k.p.textContent('#o-base')) === '14');
await k.p.focus('#thumbs button[data-id="end"]'); await k.p.keyboard.press('Enter');
ok('键盘：Enter 切换缩略图', (await k.p.textContent('#big-name')) === '结尾页');
const focusVis = await k.p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
ok('焦点可见（outline）', focusVis !== 'none', focusVis);
// axe
await k.p.addScriptTag({ content: AXE });
const ax = await k.p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => v.id + ':' + v.nodes.length));
ok('axe WCAG 2 A/AA：0 违规', ax.length === 0, ax);
await k.p.evaluate(() => { const d = document.createElement('div'); d.innerHTML = '<img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" id="neg-img"><button id="neg-btn"></button><p style="color:#eeeeee;background:#ffffff">低对比反例</p>'; document.body.appendChild(d); });
const axNeg = await k.p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => v.id));
ok('axe 反例：故意放的无 alt 图、空按钮、低对比文字都被抓到', ['image-alt', 'button-name', 'color-contrast'].every(x => axNeg.includes(x)), axNeg);
await k.ctx.close();
ok('整个过程 0 个外部请求', ext.length === 0, ext);
ok('0 个脚本错误', errs.length === 0, errs);
// 移动端
const m = await open(origin + 'app.html', { width: 390, height: 844 });
const ov = await m.p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
ok('390 宽无横向滚动', ov <= 0, ov);
const tgt = await m.p.$$eval('button, select', a => a.filter(e => e.getBoundingClientRect().height < 40).map(e => e.id || e.textContent.slice(0, 10)));
ok('390 宽：按钮和下拉框高度 ≥ 40px', tgt.length === 0, tgt);
if (process.env.SHOTS) await m.p.screenshot({ path: path.join(root, 'screenshots', process.env.SHOTS + '-app-390.png'), fullPage: false });
await m.ctx.close();
// file://
if (!BASE) {
  const fctx = await b.newContext({ acceptDownloads: true }); const fp = await fctx.newPage(); const ferr = [];
  fp.on('pageerror', e => ferr.push(String(e)));
  await fp.goto('file://' + path.join(root, 'app.html')); await fp.waitForTimeout(300);
  const [d] = await Promise.all([fp.waitForEvent('download'), fp.click('#ex-pptx')]);
  const tmp = path.join(HERE, 'out', 'file-proto.pptx'); fs.mkdirSync(path.dirname(tmp), { recursive: true }); await d.saveAs(tmp);
  const head = fs.readFileSync(tmp).subarray(0, 2).toString();
  ok('file:// 离线打开也能预览并导出 PPTX（文件头 PK）', ferr.length === 0 && head === 'PK' && (await fp.$$eval('#thumbs svg', a => a.length)) === 7, ferr);
  await fctx.close();
}
if (process.env.SHOTS) {
  const sp = await open(origin + 'app.html'); await sp.p.screenshot({ path: path.join(root, 'screenshots', process.env.SHOTS + '-app-1280.png'), fullPage: true }); await sp.ctx.close();
}
await ctx.close(); await b.close(); if (s) s.close();
const out = process.env.T5OUT || (BASE ? 't5_live_result.json' : 't5_result.json');
fs.writeFileSync(path.join(HERE, out), JSON.stringify({ pass, total: pass + fail, lines, at: new Date().toISOString() }, null, 1));
console.log(lines.join('\n')); console.log('t5: ' + pass + '/' + (pass + fail));
