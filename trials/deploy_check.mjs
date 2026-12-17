// deploy_check.mjs — 线上部署逐文件核对：HTTP 200 + 逐字节比对（每字节比较，不只看大小）
import fs from 'fs'; import path from 'path'; import crypto from 'crypto';
const BASE = (process.env.URLX || 'https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/').replace(/\/?$/, '/');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const base = ['index.html','app.html','app.css','app.js','styles.css','site.js','favicon.svg','report.md','README.md','LICENSE','.nojekyll','lib/master-core.js','vendor/pptxgen.bundle.js','vendor/LICENSE-pptxgenjs.txt','assets/site-data.js'];
const slides = fs.readdirSync(path.join(root,'slides')).filter(f => f.endsWith('.svg')).map(f => 'slides/' + f);
const media = fs.readdirSync(path.join(root,'media')).filter(f => f.endsWith('.svg')).map(f => 'media/' + f);
const files = [...base, ...slides, ...media].sort();
const lines = []; let ok = 0;
for (const f of files) {
  try {
    const res = await fetch(BASE + f, { cache: 'no-store' });
    const remote = Buffer.from(await res.arrayBuffer());
    const local = fs.readFileSync(path.join(root, f));
    const same = res.status === 200 && remote.equals(local);
    if (same) ok++;
    lines.push((same ? 'PASS ' : 'FAIL ') + f + '  ' + res.status + '  ' + remote.length + 'B' + (same ? '' : '  local ' + local.length + 'B sha ' + crypto.createHash('sha256').update(local).digest('hex').slice(0,8) + ' remote ' + crypto.createHash('sha256').update(remote).digest('hex').slice(0,8)));
  } catch (e) { lines.push('FAIL ' + f + '  ' + e.message); }
}
const out = { ok, total: files.length, base: BASE, at: new Date().toISOString(), lines };
fs.writeFileSync(path.join(root, 'trials/deploy_check.json'), JSON.stringify(out, null, 1));
console.log(lines.filter(l => l.startsWith('FAIL')).join('\n'));
console.log('deploy_check: ' + ok + '/' + files.length);
process.exit(ok === files.length ? 0 : 1);
