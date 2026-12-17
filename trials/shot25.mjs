// shot25.mjs — 首页实测：内容、比例联动、网格解剖、版式弹层、仓库筛选、档案、iframe、axe、移动端、减少动态、截图
import { chromium } from 'playwright-core';
import path from 'path';
import fs from 'fs';
import { serve } from './serve.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname), root = path.resolve(HERE, '..');
const BASE = process.env.URLX || null; const s = BASE ? null : await serve(root, 8728);
const origin = BASE || 'http://127.0.0.1:8728/';
const tag = process.env.SHOTS || (BASE ? 'live' : 'local');
const CL = '赋能 闭环 抓手 颠覆 极致 一站式 全方位 无缝 助力 打造 引领 重新定义 不仅仅是 不只是 而是 而不是 正好 恰好 本身也是 不靠 值得一提 总而言之 众所周知 毋庸置疑'.split(' ');
const AXE = fs.readFileSync(path.join(HERE, 'node_modules/axe-core/axe.min.js'), 'utf8');
let pass = 0, fail = 0; const lines = [], info = {};
const ok = (n, c, i = '') => { c ? pass++ : fail++; lines.push((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : '  ' + JSON.stringify(i).slice(0, 360))); };
const b = await chromium.launch();
async function open(vp) {
  const ctx = await b.newContext({ viewport: vp || { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const ext = [], errs = [], bad = [];
  p.on('request', r => { const u = r.url(); if (!u.startsWith(origin) && !u.startsWith('data:') && !u.startsWith('blob:')) ext.push(u); });
  p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(origin + 'index.html', { waitUntil: 'networkidle' });
  return { ctx, p, ext, errs, bad };
}
async function scrollAll(p) {
  for (let pass = 0; pass < 6; pass++) {
    await p.evaluate(async () => {
      let y = 0;
      while (y < document.documentElement.scrollHeight) { y += 560; scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); }
      scrollTo(0, document.documentElement.scrollHeight);
    });
    await p.waitForTimeout(380);
    const missing = await p.$$eval('.reveal', a => a.filter(e => !e.classList.contains('is-in')).length);
    if (missing === 0) break;
  }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
}

const { ctx, p, ext, errs, bad } = await open();
await scrollAll(p);
await p.waitForTimeout(700);
const txt = await p.evaluate(() => { const c = document.body.cloneNode(true); c.querySelectorAll('#rounds, #archive, script').forEach(e => e.remove()); return c.innerText; });
const hits = CL.filter(w => txt.includes(w)); info.hits = hits;
ok('主文案套话词扫描 0 命中（档案与脚本除外）', hits.length === 0, hits);
ok('没有残留占位 {WS: / undefined / None / NaN', !/\{WS:|undefined|\bNone\b|NaN/.test(txt), (txt.match(/.{20}(\{WS:|undefined|\bNone\b|NaN).{20}/) || [])[0]);
const anchors = await p.$$eval('a[href^="#"]', a => a.map(x => x.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h)));
ok('站内锚点全部有目标', anchors.length === 0, anchors);
const imgs = await p.$$eval('img', a => a.map(i => ({ alt: i.getAttribute('alt'), ok: i.complete && i.naturalWidth > 0, src: (i.getAttribute('src') || '').slice(0, 50) })));
info.images = imgs.length;
ok('所有图片有 alt 且加载成功（' + imgs.length + ' 张）', imgs.every(i => i.alt && i.ok), imgs.filter(i => !i.alt || !i.ok));
ok('7 个版式 bento 卡片', (await p.$$eval('.slide-card', a => a.length)) === 7);
ok('20 个仓库条目', (await p.$$eval('.repo-item', a => a.length)) === 20);
ok('50 个设计参照仓库', (await p.$$eval('#refsList li', a => a.length)) === 50);
ok('6 组完整档案', (await p.$$eval('#archiveList details', a => a.length)) === 6);
const missingReveals = await p.$$eval('.reveal', a => a.filter(e => !e.classList.contains('is-in')).map(e => e.closest('section')?.id + ':' + e.textContent.trim().slice(0, 18)));
ok('全部进场元素已显示', missingReveals.length === 0, missingReveals);
const fr = p.frames().find(f => /app\.html/.test(f.url()));
ok('首页嵌入的工具加载出 7 个缩略图', !!fr && (await fr.locator('#thumbs svg').count()) === 7);
const frameH = await p.$eval('#tool-frame', e => e.getBoundingClientRect().height);
ok('嵌入工具自动撑开高度（> 900px）', frameH > 900, frameH);

// 比例联动 + 网格解剖
await p.evaluate(() => { const el = document.getElementById('layouts'); scrollTo(0, el.getBoundingClientRect().top + scrollY + 360); });
await p.waitForTimeout(400);
await p.click('#layouts [data-ratio-set="4:3"]');
await p.waitForTimeout(850);
const r43 = await p.evaluate(() => ({
  pressed: [...document.querySelectorAll('[data-ratio-set][aria-pressed="true"]')].map(b => b.getAttribute('data-ratio-set')),
  slides: [...document.querySelectorAll('img[data-slide]')].every(i => i.getAttribute('src').includes('-4x3.svg')),
  size: document.querySelector('[data-spec="size"]').textContent,
  colW: document.querySelector('[data-spec="colmeta"]').textContent,
  cap: document.querySelector('#anatomyCap').textContent,
  loaded: [...document.querySelectorAll('img[data-slide]')].every(i => i.complete && i.naturalWidth > 0)
}));
ok('切到 4:3：七张版式图、比例按钮、留白率、网格规格同步更新', r43.pressed.length === 2 && r43.pressed.every(x => x === '4:3') && r43.slides && r43.loaded && r43.size === '720 × 540 pt' && /34\.35/.test(r43.colW) && /4:3/.test(r43.cap), r43);
await p.click('#grid [data-ratio-set="A3"]');
await p.waitForTimeout(850);
const rA3 = await p.evaluate(() => ({
  size: document.querySelector('[data-spec="size"]').textContent,
  margin: document.querySelector('[data-spec="margin"]').textContent,
  bottom: document.querySelector('[data-spec="bottom"]').textContent,
  src: document.querySelector('#anatomyImg').getAttribute('src')
}));
ok('切到 A3：画布 1190.6×841.9 pt、边距与目录页同步', rA3.size === '1190.6 × 841.9 pt' && rA3.margin === '101 pt' && rA3.bottom === '151.5 pt' && rA3.src.includes('toc-a3.svg'), rA3);
await p.check('#anatomyBaseline'); await p.waitForTimeout(200);
const bl = await p.$$eval('#anatomyOverlay line', a => a.length);
ok('打开基线：解剖图出现基线网格', bl > 20, bl);
await p.uncheck('#anatomyBaseline');
await p.uncheck('#anatomyGrid'); await p.waitForTimeout(150);
const colRects = await p.$$eval('#anatomyOverlay rect', a => a.length);
ok('关掉列网格：列色块消失，只剩内容区虚线框', colRects === 1, colRects);
await p.check('#anatomyGrid');
await p.click('#grid [data-ratio-set="16:9"]'); await p.waitForTimeout(700);

// 版式弹层
await p.evaluate(() => { const el = document.getElementById('layouts'); scrollTo(0, el.getBoundingClientRect().top + scrollY + 360); });
await p.waitForTimeout(400);
await p.click('.slide-card[data-layout="cover"]'); await p.waitForTimeout(450);
const d1 = await p.evaluate(() => ({ open: layoutDialog.open, title: dlgTitle.textContent, ws: dlgWs.textContent, size: dlgSize.textContent, ratio: dlgRatio.textContent }));
ok('点封面卡片：弹层打开并显示留白率与尺寸', d1.open && d1.title === '封面' && d1.ws === '53.6%' && d1.size === '960 × 540 pt', d1);
await p.click('#dlgNext'); await p.waitForTimeout(300);
ok('弹层「下一个版式」切到目录', (await p.textContent('#dlgTitle')) === '目录' && (await p.textContent('#dlgWs')) === '68.2%');
await p.keyboard.press('Escape'); await p.waitForTimeout(300);
ok('Esc 关闭弹层', !(await p.evaluate(() => layoutDialog.open)));

// 仓库筛选 / 搜索 / 排序
await p.evaluate(() => { const el = document.getElementById('github'); scrollTo(0, el.getBoundingClientRect().top + scrollY); });
await p.waitForTimeout(350);
await p.click('#repoFilters [data-filter="实测通过"]');
const f1 = await p.$$eval('.repo-item', a => a.filter(e => !e.hidden).length);
ok('仓库筛选「实测通过」剩 7 个', f1 === 7 && /7 \/ 20/.test(await p.textContent('#repoCount')), f1);
await p.click('#repoFilters [data-filter="all"]');
await p.fill('#repoSearch', 'pptx');
await p.waitForTimeout(150);
const f2 = await p.$$eval('.repo-item', a => a.filter(e => !e.hidden).map(e => e.querySelector('.repo-name').textContent));
ok('搜索 pptx 命中 4 个相关仓库', f2.length === 4 && f2.includes('gitbrent/PptxGenJS') && f2.includes('scanny/python-pptx'), f2);
await p.fill('#repoSearch', 'zzzz-no-hit'); await p.waitForTimeout(150);
ok('搜索无结果：显示空状态且计数为 0', (await p.$('.repo-empty')) !== null && /0 \/ 20/.test(await p.textContent('#repoCount')));
await p.fill('#repoSearch', ''); await p.selectOption('#repoSort', 'stars'); await p.waitForTimeout(150);
const f3 = await p.$eval('.repo-item:not([hidden]) .repo-name', e => e.textContent);
ok('按 Stars 排序：microsoft/playwright 排第一', f3 === 'microsoft/playwright', f3);
await p.click('.repo-item:not([hidden]) summary');
ok('仓库条目可展开看证据与复现命令', await p.$eval('.repo-item:not([hidden])', e => e.open && !!e.querySelector('code')));
await p.selectOption('#repoSort', 'score');

// 档案
await p.click('#refsFold summary');
const refsVisible = await p.$eval('#refsFold', e => e.open && e.querySelectorAll('#refsList li').length === 50);
ok('50 个样本仓库折叠区可展开', refsVisible);
await p.evaluate(() => { const el = document.getElementById('archive'); scrollTo(0, el.getBoundingClientRect().top + scrollY); });
await p.waitForTimeout(300);
await p.click('#archiveList details:first-child summary'); await p.waitForTimeout(200);
const arch = await p.evaluate(() => { const d = document.querySelector('#archiveList details'); return { open: d.open, tables: d.querySelectorAll('table').length, h: d.offsetHeight }; });
ok('完整档案 A1 可展开，包含原始表格', arch.open && arch.tables >= 5, arch);
await p.click('#archiveList details:first-child summary');

// axe
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
await p.addScriptTag({ content: AXE });
const ax = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => v.id + ':' + v.nodes.length));
ok('首页 axe WCAG 2 A/AA：0 违规', ax.length === 0, ax);
ok('0 个外部请求、0 个 4xx/5xx、0 个脚本错误', ext.length === 0 && bad.length === 0 && errs.length === 0, { ext, bad, errs });

// 截图（桌面 1280）
fs.mkdirSync(path.join(root, 'screenshots'), { recursive: true });
await p.setViewportSize({ width: 1280, height: 900 }); await p.waitForTimeout(350);
await p.screenshot({ path: path.join(root, 'screenshots', tag + '-index-1280.png') });
await p.screenshot({ path: path.join(root, 'screenshots', tag + '-index-1280-full.png'), fullPage: true });
await ctx.close();

// 移动端
const m = await open({ width: 390, height: 844 });
const mp = m.p;
await scrollAll(mp);
const ov = await mp.evaluate(() => document.documentElement.scrollWidth - innerWidth);
ok('390 宽首页无横向滚动', ov <= 0, ov);
await mp.click('#navToggle'); await mp.waitForTimeout(250);
const menuOpen = await mp.evaluate(() => !document.getElementById('mobileMenu').hidden && document.getElementById('navToggle').getAttribute('aria-expanded') === 'true');
ok('移动端菜单可打开，aria-expanded 同步', menuOpen);
await mp.click('#mobileMenu a[href="#layouts"]'); await mp.waitForTimeout(350);
ok('点移动端目录链接后菜单关闭', await mp.evaluate(() => document.getElementById('mobileMenu').hidden));
await mp.addScriptTag({ content: AXE });
const axm = await mp.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => v.id + ':' + v.nodes.length));
ok('390 宽 axe WCAG 2 A/AA：0 违规', axm.length === 0, axm);
await mp.evaluate(() => scrollTo(0, 0)); await mp.waitForTimeout(300);
await mp.screenshot({ path: path.join(root, 'screenshots', tag + '-index-390.png') });
ok('移动端 0 个脚本错误', m.errs.length === 0, m.errs);
await m.ctx.close();

// 减少动态
const rm = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
const rp = await rm.newPage(); const rerr = []; rp.on('pageerror', e => rerr.push(String(e)));
await rp.goto(origin + 'index.html', { waitUntil: 'networkidle' }); await rp.waitForTimeout(500);
const rstate = await rp.evaluate(() => ({
  hiddenReveals: [...document.querySelectorAll('.reveal')].filter(e => !e.classList.contains('is-in')).length,
  deckTransform: getComputedStyle(document.getElementById('heroDeck')).transform,
  opacity: getComputedStyle(document.querySelector('.reveal')).opacity
}));
ok('减少动态模式：内容直接可见、主视觉不做 3D 变换', rstate.hiddenReveals === 0 && rstate.deckTransform === 'none' && rstate.opacity === '1' && rerr.length === 0, { rstate, rerr });
await rm.close();

await b.close(); if (s) s.close();
fs.writeFileSync(path.join(HERE, BASE ? 'shot25_live_result.json' : 'shot25_result.json'), JSON.stringify({ pass, total: pass + fail, lines, info, at: new Date().toISOString() }, null, 1));
console.log(lines.join('\n')); console.log('info', JSON.stringify(info)); console.log('shot: ' + pass + '/' + (pass + fail));
