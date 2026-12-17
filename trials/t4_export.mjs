// t4_export.mjs — 在真实浏览器里点三个导出按钮，按 3 组参数各导出一次，文件存到 exports/
import { chromium } from 'playwright-core'; import path from 'path'; import fs from 'fs'; import { serve } from './serve.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname), root = path.resolve(HERE, '..'), EXP = path.join(root, 'exports');
fs.mkdirSync(EXP, { recursive: true });
const BASE = process.env.URLX || null; const s = BASE ? null : await serve(root, 8726);
const url = (BASE || 'http://127.0.0.1:8726/') + 'app.html';
const CONFIGS = [{ hash: '' }, { hash: '#ratio=4:3&margin=8&bottomRatio=1.2&cols=8&gutter=2&base=11&scale=1.25&page=mixed' }, { hash: '#ratio=A3&margin=16&bottomRatio=2&cols=6&gutter=4&base=14&scale=1.5&page=drawing' }];
const b = await chromium.launch(); const ctx = await b.newContext({ acceptDownloads: true }); const out = [];
for (const c of CONFIGS) {
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(url + c.hash); await p.waitForTimeout(300);
  const params = await p.evaluate(() => window.__master.params());
  const files = [];
  for (const id of ['ex-pptx', 'ex-pdf', 'ex-token']) { const [d] = await Promise.all([p.waitForEvent('download'), p.click('#' + id)]); const f = path.join(EXP, d.suggestedFilename()); await d.saveAs(f); files.push({ name: d.suggestedFilename(), bytes: fs.statSync(f).size }); }
  out.push({ hash: c.hash, params, files, errs }); await p.close();
}
await b.close(); if (s) s.close();
fs.writeFileSync(path.join(HERE, BASE ? 't4_live_result.json' : 't4_result.json'), JSON.stringify(out, null, 1));
console.log(out.map(o => o.params.ratio + '/' + o.params.cols + ': ' + o.files.map(f => f.name + ' ' + f.bytes).join(', ') + ' errs=' + o.errs.length).join('\n'));
