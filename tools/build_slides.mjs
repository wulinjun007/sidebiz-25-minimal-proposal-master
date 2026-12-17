// tools/build_slides.mjs — 生成 7 种版式 × 3 比例的真实版式示意 SVG，以及 3 张应用场景示意。
// 用法：node tools/build_slides.mjs
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const C = require(path.join(ROOT, 'lib/master-core.js'));

const COL = { paper: '#f7f5f0', ink: '#26231f', grey: '#6f6a62', line: '#d9d4ca', gold: '#a88a52', image: '#e7e3da' };
const SANS = "'PingFang SC','Hiragino Sans GB','Noto Sans CJK SC','Microsoft YaHei',sans-serif";
const SERIF = "'Songti SC','STSong','Noto Serif CJK SC','Source Han Serif SC',serif";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const n = v => Math.round(v * 100) / 100;
const P = (pts) => pts.map(p => p.map(n).join(',')).join(' ');

function wrapText(txt, size, width) {
  const max = width / size;
  const out = [];
  String(txt).split('\n').forEach(para => {
    let cur = '', w = 0;
    for (const ch of para) {
      const cw = /[\x20-\x7e]/.test(ch) ? (ch === ' ' ? 0.32 : 0.56) : 1;
      if (w + cw > max && cur) { out.push(cur); cur = ''; w = 0; }
      cur += ch; w += cw;
    }
    out.push(cur);
  });
  return out;
}

/* ---------- vector scenes (all coordinates local to the image box) ---------- */
function tree(cx, cy, r, c1 = '#66745f', c2 = '#87917b', dark = '#3b4a40') {
  return `<line x1="${n(cx)}" y1="${n(cy)}" x2="${n(cx)}" y2="${n(cy + r * 1.45)}" stroke="${dark}" stroke-width="${n(Math.max(1, r * 0.09))}"/>` +
    `<circle cx="${n(cx - r * 0.35)}" cy="${n(cy + r * 0.1)}" r="${n(r * 0.72)}" fill="${c1}"/>` +
    `<circle cx="${n(cx + r * 0.38)}" cy="${n(cy - r * 0.05)}" r="${n(r * 0.66)}" fill="${c2}"/>` +
    `<circle cx="${n(cx + r * 0.02)}" cy="${n(cy - r * 0.42)}" r="${n(r * 0.6)}" fill="${c1}"/>`;
}
function person(x, y, s, col = '#31302d', flip = 1) {
  return `<g transform="translate(${n(x)},${n(y)}) scale(${flip * s},${s})" fill="${col}"><circle cx="0" cy="-15" r="3.2"/><path d="M-3 -11 L3 -11 L4.2 -2 L2.2 -2 L1.4 9 L0.2 9 L0 -2 L-0.4 9 L-1.6 9 L-2.2 -2 L-4.2 -2 Z"/></g>`;
}

function coverArt(x, y, w, h, u) {
  // waterfront library at dusk
  const g = [];
  g.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${u}-sky)"/>`);
  g.push(`<circle cx="${n(x + w * 0.74)}" cy="${n(y + h * 0.27)}" r="${n(h * 0.19)}" fill="url(#${u}-sun)"/>`);
  g.push(`<circle cx="${n(x + w * 0.74)}" cy="${n(y + h * 0.27)}" r="${n(h * 0.075)}" fill="#f0cd9b" opacity=".9"/>`);
  // distant bank
  g.push(`<path d="M${x} ${n(y + h * .55)} Q${n(x + w * .16)} ${n(y + h * .49)} ${n(x + w * .3)} ${n(y + h * .54)} T${n(x + w * .62)} ${n(y + h * .53)} T${x + w} ${n(y + h * .56)} L${x + w} ${n(y + h * .66)} L${x} ${n(y + h * .66)} Z" fill="#a8a294" opacity=".55"/>`);
  // water
  g.push(`<rect x="${x}" y="${n(y + h * .66)}" width="${w}" height="${n(h * .34)}" fill="url(#${u}-water)"/>`);
  for (let i = 0; i < 11; i++) {
    const yy = y + h * (.70 + i * .025), xx = x + w * (.08 + ((i * 37) % 70) / 100), ww = w * (.08 + ((i * 13) % 14) / 100);
    g.push(`<line x1="${n(xx)}" y1="${n(yy)}" x2="${n(xx + ww)}" y2="${n(yy)}" stroke="#f3ede2" stroke-width="${n(h * .004)}" opacity="${0.16 + (i % 3) * 0.07}"/>`);
  }
  // distant low buildings
  g.push(`<rect x="${n(x + w * .05)}" y="${n(y + h * .47)}" width="${n(w * .07)}" height="${n(h * .09)}" fill="#b9b1a2" opacity=".7"/>`);
  g.push(`<rect x="${n(x + w * .125)}" y="${n(y + h * .49)}" width="${n(w * .045)}" height="${n(h * .07)}" fill="#c8c0b1" opacity=".7"/>`);
  // main pavilion
  const bx = x + w * .14, bw = w * .66, by = y + h * .30, bh = h * .39;
  // outer terrace
  g.push(`<polygon points="${P([[bx - w * .055, by + bh + h * .045], [bx + bw + w * .065, by + bh + h * .045], [bx + bw + w * .04, by + bh + h * .095], [bx - w * .03, by + bh + h * .095]])}" fill="#c9c1b3"/>`);
  g.push(`<rect x="${n(bx - w * .055)}" y="${n(by + bh + h * .04)}" width="${n(bw + w * .12)}" height="${n(h * .022)}" fill="#938c7f"/>`);
  // facade glow
  g.push(`<rect x="${n(bx)}" y="${n(by + h * .055)}" width="${n(bw)}" height="${n(bh - h * .055)}" fill="url(#${u}-glass)"/>`);
  // warm interior glow panels
  const glow = [[.05, .42, .18, .48, .78], [.27, .3, .22, .6, .62], [.53, .36, .17, .54, .72], [.73, .44, .16, .46, .66]];
  glow.forEach(([px, py, pw, ph, op]) => g.push(`<rect x="${n(bx + bw * px)}" y="${n(by + h * .055 + (bh - h * .055) * py)}" width="${n(bw * pw)}" height="${n((bh - h * .055) * ph)}" fill="#ecc487" opacity="${op * .55}"/>`));
  // interior silhouettes / shelves
  g.push(`<rect x="${n(bx + bw * .045)}" y="${n(by + bh * .62)}" width="${n(bw * .06)}" height="${n(bh * .38)}" fill="#5f4d3b" opacity=".8"/>`);
  g.push(`<rect x="${n(bx + bw * .62)}" y="${n(by + bh * .42)}" width="${n(bw * .055)}" height="${n(bh * .58)}" fill="#5c4c3c" opacity=".7"/>`);
  // facade mullions
  const mull = 16;
  for (let i = 0; i <= mull; i++) {
    const xx = bx + (bw * i) / mull;
    g.push(`<line x1="${n(xx)}" y1="${n(by + h * .055)}" x2="${n(xx)}" y2="${n(by + bh)}" stroke="#3f4644" stroke-width="${n(Math.max(.6, w * .0022))}" opacity=".75"/>`);
  }
  for (let j = 0; j <= 3; j++) {
    const yy = by + h * .055 + ((bh - h * .055) * j) / 3;
    g.push(`<line x1="${n(bx)}" y1="${n(yy)}" x2="${n(bx + bw)}" y2="${n(yy)}" stroke="#3f4644" stroke-width="${n(Math.max(.5, w * .0016))}" opacity=".55"/>`);
  }
  // wood fin end walls
  g.push(`<rect x="${n(bx - w * .018)}" y="${n(by + h * .055)}" width="${n(w * .045)}" height="${n(bh - h * .055)}" fill="#9e6845"/>`);
  for (let i = 0; i < 6; i++) g.push(`<line x1="${n(bx - w * .018 + (w * .045 * (i + .5)) / 6)}" y1="${n(by + h * .06)}" x2="${n(bx - w * .018 + (w * .045 * (i + .5)) / 6)}" y2="${n(by + bh)}" stroke="#6f452c" stroke-width="${n(w * .0025)}" opacity=".55"/>`);
  g.push(`<rect x="${n(bx + bw - w * .012)}" y="${n(by + h * .055)}" width="${n(w * .036)}" height="${n(bh - h * .055)}" fill="#a9734d"/>`);
  // roof slab with gold edge
  g.push(`<polygon points="${P([[bx - w * .075, by + h * .035], [bx + bw + w * .08, by + h * .035], [bx + bw + w * .045, by + h * .085], [bx - w * .045, by + h * .085]])}" fill="#3e3c38"/>`);
  g.push(`<line x1="${n(bx - w * .07)}" y1="${n(by + h * .038)}" x2="${n(bx + bw + w * .075)}" y2="${n(by + h * .038)}" stroke="#a88a52" stroke-width="${n(Math.max(1, h * .006))}" opacity=".9"/>`);
  // roof overhang shadow
  g.push(`<rect x="${n(bx)}" y="${n(by + h * .085)}" width="${n(bw)}" height="${n(h * .035)}" fill="#1f2524" opacity=".28"/>`);
  // reflection of pavilion in water
  g.push(`<rect x="${n(bx)}" y="${n(y + h * .675)}" width="${n(bw)}" height="${n(h * .12)}" fill="#394341" opacity=".16"/>`);
  for (let i = 0; i < 7; i++) g.push(`<line x1="${n(bx + bw * (.08 + i * .13))}" y1="${n(y + h * .68)}" x2="${n(bx + bw * (.08 + i * .13))}" y2="${n(y + h * .78)}" stroke="#f5e6cd" stroke-width="${n(w * .008)}" opacity=".10"/>`);
  // trees foreground
  g.push(tree(x + w * .055, y + h * .56, h * .14));
  g.push(tree(x + w * .095, y + h * .63, h * .09, '#56634f', '#77836f'));
  g.push(tree(x + w * .93, y + h * .59, h * .17, '#4f5c4e', '#738068'));
  g.push(tree(x + w * .875, y + h * .64, h * .10, '#66745f', '#8c977f'));
  // people on terrace
  g.push(person(x + w * .24, y + h * .79, h * .0038));
  g.push(person(x + w * .272, y + h * .79, h * .0036, '#4b4640'));
  g.push(person(x + w * .69, y + h * .79, h * .0038, '#3c3833', -1));
  // birds
  for (const [px, py, s] of [[.58, .2, 1], [.62, .16, .7], [.68, .22, .55]]) g.push(`<path d="M${n(x + w * px)} ${n(y + h * py)} q${n(w * .012 * s)} ${n(-h * .016 * s)} ${n(w * .024 * s)} 0 q${n(w * .012 * s)} ${n(-h * .016 * s)} ${n(w * .024 * s)} 0" fill="none" stroke="#5b574f" stroke-width="${n(Math.max(.6, w * .0018))}" opacity=".6"/>`);
  return g.join('');
}

function fullArt(x, y, w, h, u) {
  // reading room interior with a view
  const g = [];
  g.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${u}-room)"/>`);
  // ceiling
  g.push(`<polygon points="${P([[x, y], [x + w, y], [x + w * .84, y + h * .22], [x + w * .12, y + h * .22]])}" fill="#6f5139"/>`);
  for (let i = 0; i < 13; i++) {
    const t = i / 12, tx = x + w * t, bx = x + w * (.12 + .72 * t), ty = y + h * .22;
    g.push(`<line x1="${n(tx)}" y1="${y}" x2="${n(bx)}" y2="${n(ty)}" stroke="#4e3826" stroke-width="${n(Math.max(.6, w * .0022))}" opacity=".75"/>`);
  }
  g.push(`<polygon points="${P([[x, y + h * .015], [x + w, y + h * .015], [x + w * .97, y + h * .06], [x + w * .03, y + h * .06]])}" fill="#b88755" opacity=".5"/>`);
  // big glazing with river view
  const gx = x + w * .2, gy = y + h * .24, gw = w * .78, gh = h * .48;
  g.push(`<rect x="${n(gx)}" y="${n(gy)}" width="${n(gw)}" height="${n(gh)}" fill="url(#${u}-outside)"/>`);
  g.push(`<circle cx="${n(gx + gw * .76)}" cy="${n(gy + gh * .58)}" r="${n(gh * .13)}" fill="#f5d9ad" opacity=".95"/>`);
  // outside hills / water
  g.push(`<path d="M${n(gx)} ${n(gy + gh * .66)} Q${n(gx + gw * .25)} ${n(gy + gh * .52)} ${n(gx + gw * .48)} ${n(gy + gh * .62)} T${n(gx + gw)} ${n(gy + gh * .64)} L${n(gx + gw)} ${n(gy + gh)} L${n(gx)} ${n(gy + gh)} Z" fill="#7f918e" opacity=".7"/>`);
  g.push(`<path d="M${n(gx)} ${n(gy + gh * .76)} Q${n(gx + gw * .3)} ${n(gy + gh * .7)} ${n(gx + gw * .6)} ${n(gy + gh * .78)} T${n(gx + gw)} ${n(gy + gh * .76)} L${n(gx + gw)} ${n(gy + gh)} L${n(gx)} ${n(gy + gh)} Z" fill="#a9b6b0" opacity=".75"/>`);
  // mullions
  const cols = 6;
  for (let i = 0; i <= cols; i++) g.push(`<line x1="${n(gx + (gw * i) / cols)}" y1="${n(gy)}" x2="${n(gx + (gw * i) / cols)}" y2="${n(gy + gh)}" stroke="#333a39" stroke-width="${n(Math.max(1.5, w * .006))}"/>`);
  g.push(`<line x1="${n(gx)}" y1="${n(gy + gh * .42)}" x2="${n(gx + gw)}" y2="${n(gy + gh * .42)}" stroke="#333a39" stroke-width="${n(Math.max(1.2, w * .0045))}"/>`);
  // concrete columns
  g.push(`<rect x="${n(x + w * .14)}" y="${y}" width="${n(w * .045)}" height="${n(h * .86)}" fill="url(#${u}-col)"/>`);
  g.push(`<rect x="${n(x + w * .93)}" y="${y}" width="${n(w * .035)}" height="${n(h * .9)}" fill="#b6a58e"/>`);
  // floor
  g.push(`<polygon points="${P([[x, y + h * .72], [x + w, y + h * .72], [x + w, y + h], [x, y + h]])}" fill="url(#${u}-floor)"/>`);
  // floor reflection from glazing
  g.push(`<polygon points="${P([[gx, gy + gh], [gx + gw, gy + gh], [x + w * .98, y + h], [x + w * .18, y + h]])}" fill="#fff2d8" opacity=".34"/>`);
  // light shafts
  g.push(`<polygon points="${P([[gx + gw * .36, gy], [gx + gw * .58, gy], [x + w * .66, y + h], [x + w * .4, y + h]])}" fill="#fff0d1" opacity=".15"/>`);
  g.push(`<polygon points="${P([[gx + gw * .68, gy], [gx + gw * .8, gy], [x + w * .93, y + h], [x + w * .78, y + h]])}" fill="#fff0d1" opacity=".11"/>`);
  // bookshelves on left
  const sx = x + w * .012, sy = y + h * .30, sw = w * .115, sh = h * .4;
  g.push(`<rect x="${n(sx)}" y="${n(sy)}" width="${n(sw)}" height="${n(sh)}" fill="#4f3b2b"/>`);
  for (let r = 0; r < 4; r++) {
    const yy = sy + (sh * r) / 4;
    g.push(`<rect x="${n(sx + sw * .06)}" y="${n(yy + sh * .03)}" width="${n(sw * .88)}" height="${n(sh * .16)}" fill="#2f261e"/>`);
    const bookCols = ['#c8b18b', '#9f7a58', '#d8c9aa', '#7c8a80', '#b08d63', '#e3d5b8', '#8a6c57'];
    for (let b = 0; b < 11; b++) {
      const bw = sw * .88 / 12, bh = sh * (.10 + ((b * 7) % 5) * .011);
      g.push(`<rect x="${n(sx + sw * .07 + b * (sw * .86 / 11))}" y="${n(yy + sh * .19 - bh)}" width="${n(bw * .74)}" height="${n(bh)}" fill="${bookCols[(b + r * 3) % bookCols.length]}"/>`);
    }
    g.push(`<rect x="${n(sx)}" y="${n(yy + sh * .19)}" width="${n(sw)}" height="${n(sh * .035)}" fill="#6b513b"/>`);
  }
  // reading tables & people
  const table = (tx, ty, tw, th) => {
    g.push(`<rect x="${n(tx)}" y="${n(ty)}" width="${n(tw)}" height="${n(th)}" fill="#5c4632"/><rect x="${n(tx)}" y="${n(ty)}" width="${n(tw)}" height="${n(th * .35)}" fill="#8f6f4f"/>`);
    g.push(`<rect x="${n(tx + tw * .1)}" y="${n(ty + th * .2)}" width="${n(tw * .04)}" height="${n(th * .9)}" fill="#3f3023"/><rect x="${n(tx + tw * .86)}" y="${n(ty + th * .2)}" width="${n(tw * .04)}" height="${n(th * .9)}" fill="#3f3023"/>`);
  };
  // pendant lamps
  for (const lx of [.36, .55, .74]) {
    const px = x + w * lx, py = y + h * (.18 + (lx - .36) * .16);
    g.push(`<line x1="${n(px)}" y1="${y}" x2="${n(px)}" y2="${n(py - h * .035)}" stroke="#3a2d21" stroke-width="${n(w * .0025)}"/>`);
    g.push(`<path d="M${n(px - w * .022)} ${n(py)} Q${n(px)} ${n(py - h * .06)} ${n(px + w * .022)} ${n(py)} Z" fill="#3c332a"/>`);
    g.push(`<ellipse cx="${n(px)}" cy="${n(py + h * .008)}" rx="${n(w * .018)}" ry="${n(h * .012)}" fill="#f6d9a6" opacity=".9"/>`);
    g.push(`<circle cx="${n(px)}" cy="${n(py + h * .01)}" r="${n(h * .085)}" fill="url(#${u}-lamp)"/>`);
  }
  // seated readers behind the tables (drawn before tables so the table edge covers their laps)
  const reader = (px, py, s, c) => `<g transform="translate(${n(px)},${n(py)}) scale(${s})" fill="${c}"><circle cx="0" cy="-32" r="6.4"/><path d="M-7 -25 Q-12 -12 -9 4 L9 4 Q12 -12 6 -24 Z"/><rect x="-13" y="-18" width="4" height="22" rx="2"/><rect x="9" y="-18" width="4" height="22" rx="2"/></g>`;
  g.push(reader(x + w * .365, y + h * .777, h * .0027, '#3d342c'));
  g.push(reader(x + w * .455, y + h * .774, h * .0025, '#6a5847'));
  g.push(reader(x + w * .625, y + h * .783, h * .0027, '#4a3d33'));
  g.push(reader(x + w * .755, y + h * .779, h * .0025, '#6d5b49'));
  // tables with lamps
  table(x + w * .26, y + h * .73, w * .25, h * .085);
  table(x + w * .56, y + h * .735, w * .26, h * .09);
  for (const lx of [.32, .69]) {
    const px = x + w * lx, py = y + h * .714;
    g.push(`<line x1="${n(px)}" y1="${n(py)}" x2="${n(px)}" y2="${n(py - h * .035)}" stroke="#3c3228" stroke-width="${n(w * .003)}"/><path d="M${n(px - w * .018)} ${n(py - h * .032)} L${n(px + w * .018)} ${n(py - h * .032)} L${n(px + w * .012)} ${n(py - h * .062)} L${n(px - w * .012)} ${n(py - h * .062)} Z" fill="#e9c68e"/>`);
  }
  // plant foreground right
  g.push(`<rect x="${n(x + w * .955)}" y="${n(y + h * .74)}" width="${n(w * .026)}" height="${n(h * .12)}" fill="#6d5844"/>`);
  for (let i = 0; i < 7; i++) {
    const a = -1.2 + i * .36, len = h * (.13 + (i % 3) * .035), bx = x + w * .968, by = y + h * .74;
    g.push(`<path d="M${n(bx)} ${n(by)} q${n(Math.sin(a) * len * .5)} ${n(-len * .7)} ${n(Math.sin(a) * len)} ${n(-len)}" stroke="#5f7059" stroke-width="${n(Math.max(1.5, w * .006))}" fill="none" stroke-linecap="round"/>`);
  }
  return g.join('');
}

function modelArt(x, y, w, h, u) {
  // axonometric massing model
  const g = [];
  g.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${u}-board)"/>`);
  for (let i = 1; i < 12; i++) g.push(`<line x1="${n(x + (w * i) / 12)}" y1="${y}" x2="${n(x + (w * i) / 12)}" y2="${y + h}" stroke="#d8d1c4" stroke-width=".6" opacity=".7"/>`);
  for (let j = 1; j < 9; j++) g.push(`<line x1="${x}" y1="${n(y + (h * j) / 9)}" x2="${x + w}" y2="${n(y + (h * j) / 9)}" stroke="#d8d1c4" stroke-width=".6" opacity=".7"/>`);
  const cx = x + w * .5, cy = y + h * .53, s = Math.min(w, h) * .032;
  const iso = (ix, iy, iz = 0) => [cx + (ix - iy) * s * 1.55, cy + (ix + iy) * s * .82 - iz * s * 1.5];
  const box = (ix, iy, iz, dx, dy, dz, top, left, right, stroke = 'none') => {
    const a = iso(ix, iy, iz), b = iso(ix + dx, iy, iz), c = iso(ix + dx, iy + dy, iz), d = iso(ix, iy + dy, iz);
    const a2 = iso(ix, iy, iz + dz), b2 = iso(ix + dx, iy, iz + dz), c2 = iso(ix + dx, iy + dy, iz + dz), d2 = iso(ix, iy + dy, iz + dz);
    return `<polygon points="${P([a2, b2, c2, d2])}" fill="${top}" stroke="${stroke}"/><polygon points="${P([d, c, c2, d2])}" fill="${left}" stroke="${stroke}"/><polygon points="${P([c, b, b2, c2])}" fill="${right}" stroke="${stroke}"/>`;
  };
  // site slab
  const slabTop = iso(-9, -7, 0);
  g.push(`<polygon points="${P([iso(-9, -7), iso(11, -7), iso(11, 8), iso(-9, 8)])}" fill="#dfd6c5" stroke="#bfb5a4" stroke-width="1"/>`);
  g.push(`<polygon points="${P([iso(-9, 8), iso(11, 8), iso(11, 8.7, -1.1), iso(-9, 8.7, -1.1)])}" fill="#aea392"/>`);
  g.push(`<polygon points="${P([iso(11, -7), iso(11, 8), iso(11.7, 8, -1.1), iso(11.7, -7, -1.1)])}" fill="#c4b9a6"/>`);
  // river ribbon along one edge
  g.push(`<path d="M${P([iso(-9, 5.2)])} L${P([iso(11, 5.2)])} L${P([iso(11, 8)])} L${P([iso(-9, 8)])} Z" fill="#94a9a7" opacity=".88"/>`);
  g.push(`<path d="M${P([iso(-9, 6.0)])} L${P([iso(11, 6.0)])}" stroke="#dce7e3" stroke-width="1.5" opacity=".65"/>`);
  g.push(`<path d="M${P([iso(-9, 7.0)])} L${P([iso(11, 7.0)])}" stroke="#dce7e3" stroke-width="1" opacity=".5"/>`);
  // path
  g.push(`<path d="M${P([iso(-8.5, 3.4)])} L${P([iso(4.6, 3.4)])} L${P([iso(4.6, -4.8)])}" fill="none" stroke="#f4eee2" stroke-width="${n(s * .9)}" opacity=".9"/>`);
  // volumes
  g.push(box(-6.5, -5, 0, 9.2, 3.4, 2.6, '#eae0cd', '#9f6c4b', '#7d5339', '#5f4a38')); // long timber volume
  // roof garden strip
  g.push(`<polygon points="${P([iso(-6.1, -4.6, 2.65), iso(2.3, -4.6, 2.65), iso(2.3, -3.4, 2.65), iso(-6.1, -3.4, 2.65)])}" fill="#75856c"/>`);
  // glass volume
  g.push(box(-1.3, -1.4, 0, 5.8, 4.2, 3.4, '#eee6d6', '#a8b6b2', '#7f9391', '#50615f'));
  for (let i = 1; i < 5; i++) {
    const p1 = iso(-1.3 + i * 1.16, -1.4, 0), p2 = iso(-1.3 + i * 1.16, -1.4, 3.4);
    g.push(`<line x1="${n(p1[0])}" y1="${n(p1[1])}" x2="${n(p2[0])}" y2="${n(p2[1])}" stroke="#5f7472" stroke-width=".9" opacity=".7"/>`);
  }
  for (let i = 1; i < 8; i++) {
    const p1 = iso(-1.3, -1.4 + i * .525, 0), p2 = iso(-1.3, -1.4 + i * .525, 3.4);
    g.push(`<line x1="${n(p1[0])}" y1="${n(p1[1])}" x2="${n(p2[0])}" y2="${n(p2[1])}" stroke="#5f7472" stroke-width=".9" opacity=".65"/>`);
  }
  g.push(box(5.4, -3.6, 0, 2.4, 5.8, 2.0, '#e7ddca', '#8d9b92', '#6f8079', '#4f5f59')); // pale reading room
  // small pavilion
  g.push(box(-5.2, 0.8, 0, 2.4, 2.2, 2.2, '#d9c4a3', '#a56d48', '#805437', '#5c4130'));
  // trees
  const trees = [[-7.6, -0.8, 1.5], [-7.2, 2.2, 1.25], [1.2, 4.0, 1.3], [4.0, 4.1, 1.0], [7.8, 0.6, 1.4], [8.6, -1.8, 1.05], [3.5, 2.8, 1.15], [-3.3, 3.0, 1.2]];
  trees.forEach(([ix, iy, r]) => {
    const p = iso(ix, iy, 0.2);
    g.push(`<ellipse cx="${n(p[0])}" cy="${n(p[1] + s * .8)}" rx="${n(s * r * .7)}" ry="${n(s * r * .35)}" fill="#5e5a50" opacity=".18"/>`);
    g.push(`<line x1="${n(p[0])}" y1="${n(p[1])}" x2="${n(p[0])}" y2="${n(p[1] - s * r * 1.5)}" stroke="#5a4a3a" stroke-width="${n(s * .18)}"/>`);
    g.push(`<circle cx="${n(p[0])}" cy="${n(p[1] - s * r * 1.7)}" r="${n(s * r * .6)}" fill="${r > 1.25 ? '#6c7c63' : '#87937a'}"/><circle cx="${n(p[0] - s * r * .25)}" cy="${n(p[1] - s * r * 1.95)}" r="${n(s * r * .4)}" fill="#94a087" opacity=".8"/>`);
  });
  // tiny figures
  g.push(person(...iso(-2.2, 3.0, .32), .68, '#3d3934'));
  g.push(person(...iso(1.5, 3.2, .32), .6, '#514941'));
  // annotations
  g.push(`<text x="${n(x + w * .05)}" y="${n(y + h * .09)}" font-family="${SANS}" font-size="${n(h * .032)}" letter-spacing="${n(h * .008)}" fill="#6f6a62">概念模型 · 1:200</text>`);
  g.push(`<line x1="${n(x + w * .05)}" y1="${n(y + h * .12)}" x2="${n(x + w * .2)}" y2="${n(y + h * .12)}" stroke="#a88a52" stroke-width="${n(h * .006)}"/>`);
  g.push(`<text x="${n(x + w * .95)}" y="${n(y + h * .93)}" text-anchor="end" font-family="${SANS}" font-size="${n(h * .028)}" fill="#6f6a62">滨水社区图书馆 · 虚构示例</text>`);
  return g.join('');
}

function planArt(x, y, w, h, u) {
  // architectural ground floor plan
  const g = [];
  g.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f1ede4"/>`);
  // faint setting-out grid
  for (let i = 1; i < 16; i++) g.push(`<line x1="${n(x + (w * i) / 16)}" y1="${y}" x2="${n(x + (w * i) / 16)}" y2="${y + h}" stroke="#ddd6c9" stroke-width=".5" opacity=".8"/>`);
  for (let j = 1; j < 12; j++) g.push(`<line x1="${x}" y1="${n(y + (h * j) / 12)}" x2="${x + w}" y2="${n(y + (h * j) / 12)}" stroke="#ddd6c9" stroke-width=".5" opacity=".8"/>`);
  // river edge bottom
  g.push(`<path d="M${n(x + w * .03)} ${n(y + h * .9)} C${n(x + w * .25)} ${n(y + h * .86)} ${n(x + w * .38)} ${n(y + h * .955)} ${n(x + w * .6)} ${n(y + h * .92)} S${n(x + w * .88)} ${n(y + h * .88)} ${n(x + w * .975)} ${n(y + h * .925)}" fill="none" stroke="#8ca5a2" stroke-width="${n(h * .018)}" opacity=".55"/>`);
  g.push(`<path d="M${n(x + w * .13)} ${n(y + h * .955)} C${n(x + w * .32)} ${n(y + h * .925)} ${n(x + w * .5)} ${n(y + h * .985)} ${n(x + w * .72)} ${n(y + h * .955)}" fill="none" stroke="#8ca5a2" stroke-width="${n(h * .006)}" opacity=".45"/>`);
  g.push(`<text x="${n(x + w * .9)}" y="${n(y + h * .965)}" text-anchor="end" font-family="${SANS}" font-size="${n(h * .026)}" fill="#6d7f7c">河岸</text>`);
  // plan coordinates
  const px = x + w * .16, py = y + h * .15, pw = w * .62, ph = h * .62, sw = Math.max(2.4, h * .009);
  // rooms fills
  const room = (rx, ry, rw, rh, fill = '#faf8f3') => `<rect x="${n(px + pw * rx)}" y="${n(py + ph * ry)}" width="${n(pw * rw)}" height="${n(ph * rh)}" fill="${fill}"/>`;
  g.push(room(0, 0, 1, 1));
  // room zoning
  g.push(room(.0, .0, .26, .55, '#f4efe4')); // entrance hall
  g.push(room(.26, .0, .44, .55, '#f8f5ee')); // reading
  g.push(room(.70, .0, .30, .32, '#f3eee2')); // children
  g.push(room(.70, .32, .30, .23, '#f7f2e8')); // stacks
  g.push(room(0, .55, .34, .45, '#e9e3d6')); // courtyard
  g.push(room(.34, .55, .38, .45, '#faf7f1')); // auditorium
  g.push(room(.72, .55, .28, .45, '#f1ebdf')); // cafe / service
  // courtyard trees & path
  g.push(`<rect x="${n(px + pw * .02)}" y="${n(py + ph * .57)}" width="${n(pw * .30)}" height="${n(ph * .41)}" fill="#dfe3d6" opacity=".8"/>`);
  g.push(`<rect x="${n(px + pw * .06)}" y="${n(py + ph * .66)}" width="${n(pw * .08)}" height="${n(ph * .26)}" fill="#cdd8d2"/>`);
  g.push(tree(px + pw * .25, py + ph * .7, ph * .065, '#76856c', '#929e84', '#5d6954'));
  g.push(tree(px + pw * .18, py + ph * .86, ph * .045, '#849176', '#a1ac92', '#5d6954'));
  // walls
  const wall = (x1, y1, x2, y2) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="#292622" stroke-width="${n(sw)}" stroke-linecap="square"/>`;
  g.push(wall(px, py, px + pw, py)); g.push(wall(px + pw, py, px + pw, py + ph)); g.push(wall(px + pw, py + ph, px, py + ph)); g.push(wall(px, py + ph, px, py));
  // interior walls with door gaps (simplified segments)
  g.push(wall(px + pw * .26, py, px + pw * .26, py + ph * .2)); g.push(wall(px + pw * .26, py + ph * .32, px + pw * .26, py + ph * .55));
  g.push(wall(px, py + ph * .55, px + pw * .1, py + ph * .55)); g.push(wall(px + pw * .18, py + ph * .55, px + pw * .7, py + ph * .55));
  g.push(wall(px + pw * .7, py, px + pw * .7, py + ph * .1)); g.push(wall(px + pw * .7, py + ph * .2, px + pw * .7, py + ph * .55));
  g.push(wall(px + pw * .7, py + ph * .32, px + pw * .82, py + ph * .32)); g.push(wall(px + pw * .9, py + ph * .32, px + pw, py + ph * .32));
  g.push(wall(px + pw * .34, py + ph * .55, px + pw * .34, py + ph * .65)); g.push(wall(px + pw * .34, py + ph * .75, px + pw * .34, py + ph));
  g.push(wall(px + pw * .72, py + ph * .55, px + pw * .72, py + ph * .68)); g.push(wall(px + pw * .72, py + ph * .8, px + pw * .72, py + ph));
  // glazing on riverside façade (thin blue lines over wall)
  for (const [a, b] of [[.1, .32], [.37, .66], [.74, .94]]) g.push(`<line x1="${n(px + pw * a)}" y1="${n(py + ph)}" x2="${n(px + pw * b)}" y2="${n(py + ph)}" stroke="#f7f5f0" stroke-width="${n(sw * 1.4)}"/><line x1="${n(px + pw * a)}" y1="${n(py + ph)}" x2="${n(px + pw * b)}" y2="${n(py + ph)}" stroke="#7f9997" stroke-width="${n(sw * .55)}"/>`);
  // doors arcs
  const door = (dx, dy, r, dir = 1) => `<path d="M${n(dx)} ${n(dy)} a${n(r)} ${n(r)} 0 0 ${dir > 0 ? 1 : 0} ${n(r * dir)} ${n(-r)}" fill="none" stroke="#6f6a62" stroke-width="${n(Math.max(.8, h * .003))}"/><line x1="${n(dx)}" y1="${n(dy)}" x2="${n(dx + r * dir)}" y2="${n(dy)}" stroke="#6f6a62" stroke-width="${n(Math.max(.8, h * .003))}"/>`;
  g.push(door(px + pw * .26, py + ph * .32, pw * .065, 1));
  g.push(door(px + pw * .1, py + ph * .55, pw * .055, 1));
  g.push(door(px + pw * .34, py + ph * .65, pw * .06, 1));
  g.push(door(px + pw * .72, py + ph * .68, pw * .06, 1));
  // entrance arrow
  g.push(`<path d="M${n(px + pw * .02)} ${n(py + ph * .24)} L${n(px + pw * .14)} ${n(py + ph * .24)}" stroke="#a88a52" stroke-width="${n(Math.max(1.2, h * .005))}"/><polygon points="${P([[px + pw * .14, py + ph * .24], [px + pw * .115, py + ph * .225], [px + pw * .115, py + ph * .255]])}" fill="#a88a52"/>`);
  // furniture: reading tables
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const fx = px + pw * (.31 + c * .1), fy = py + ph * (.1 + r * .14);
    g.push(`<rect x="${n(fx)}" y="${n(fy)}" width="${n(pw * .07)}" height="${n(ph * .045)}" fill="#d7c7aa" stroke="#7d6d56" stroke-width="${n(Math.max(.6, h * .002))}"/>`);
    g.push(`<circle cx="${n(fx - pw * .012)}" cy="${n(fy + ph * .022)}" r="${n(ph * .011)}" fill="#8d8171"/><circle cx="${n(fx + pw * .082)}" cy="${n(fy + ph * .022)}" r="${n(ph * .011)}" fill="#8d8171"/>`);
  }
  // stacks (shelves)
  for (let i = 0; i < 4; i++) g.push(`<rect x="${n(px + pw * (.735 + i * .06))}" y="${n(py + ph * .35)}" width="${n(pw * .025)}" height="${n(ph * .17)}" fill="#bfae92" stroke="#88775f" stroke-width="${n(Math.max(.5, h * .002))}"/>`);
  // children's area round tables
  for (const [rx, ry] of [[.76, .09], [.87, .15], [.82, .23]]) g.push(`<circle cx="${n(px + pw * rx)}" cy="${n(py + ph * ry)}" r="${n(ph * .035)}" fill="#e4d2b3" stroke="#a08a68" stroke-width="${n(Math.max(.6, h * .002))}"/>`);
  // auditorium seating
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.push(`<rect x="${n(px + pw * (.37 + c * .045))}" y="${n(py + ph * (.62 + r * .06))}" width="${n(pw * .025)}" height="${n(ph * .028)}" fill="#cdbfa6" rx="${n(h * .003)}"/>`);
  g.push(`<rect x="${n(px + pw * .36)}" y="${n(py + ph * .935)}" width="${n(pw * .34)}" height="${n(ph * .035)}" fill="#b9a98f"/>`);
  // service desk / cafe
  g.push(`<rect x="${n(px + pw * .76)}" y="${n(py + ph * .68)}" width="${n(pw * .18)}" height="${n(ph * .055)}" fill="#d2bf9f" stroke="#8b7558" stroke-width="${n(Math.max(.6, h * .002))}"/>`);
  for (const [rx, ry] of [[.78, .82], [.87, .82], [.83, .91]]) g.push(`<circle cx="${n(px + pw * rx)}" cy="${n(py + ph * ry)}" r="${n(ph * .032)}" fill="none" stroke="#a08a68" stroke-width="${n(Math.max(.8, h * .003))}"/>`);
  // room labels
  const lab = (rx, ry, tx, tx2) => `<text x="${n(px + pw * rx)}" y="${n(py + ph * ry)}" text-anchor="middle" font-family="${SANS}" font-size="${n(h * .03)}" fill="#3f3a33">${tx}</text>` + (tx2 ? `<text x="${n(px + pw * rx)}" y="${n(py + ph * ry + h * .034)}" text-anchor="middle" font-family="${SANS}" font-size="${n(h * .022)}" fill="#8b8377">${tx2}</text>` : '');
  g.push(lab(.13, .27, '门厅', 'ENTRANCE'));
  g.push(lab(.48, .28, '开架阅览', 'READING'));
  g.push(lab(.85, .055, '儿童区', ''));
  g.push(lab(.84, .395, '书库', ''));
  g.push(lab(.17, .62, '庭院', ''));
  g.push(lab(.53, .595, '报告厅', ''));
  g.push(lab(.86, .635, '咖啡', ''));
  // dimension lines (top & left)
  const dimY = py - h * .055, dimX = px - w * .045;
  g.push(`<line x1="${n(px)}" y1="${n(dimY)}" x2="${n(px + pw)}" y2="${n(dimY)}" stroke="#6f6a62" stroke-width=".7"/><line x1="${n(px)}" y1="${n(dimY - h * .015)}" x2="${n(px)}" y2="${n(dimY + h * .015)}" stroke="#6f6a62" stroke-width=".7"/><line x1="${n(px + pw)}" y1="${n(dimY - h * .015)}" x2="${n(px + pw)}" y2="${n(dimY + h * .015)}" stroke="#6f6a62" stroke-width=".7"/>`);
  g.push(`<rect x="${n(px + pw * .5 - w * .055)}" y="${n(dimY - h * .022)}" width="${n(w * .11)}" height="${n(h * .044)}" fill="#f1ede4"/><text x="${n(px + pw * .5)}" y="${n(dimY + h * .012)}" text-anchor="middle" font-family="${SANS}" font-size="${n(h * .028)}" fill="#6f6a62">48 000</text>`);
  g.push(`<line x1="${n(dimX)}" y1="${n(py)}" x2="${n(dimX)}" y2="${n(py + ph)}" stroke="#6f6a62" stroke-width=".7"/><line x1="${n(dimX - w * .008)}" y1="${n(py)}" x2="${n(dimX + w * .008)}" y2="${n(py)}" stroke="#6f6a62" stroke-width=".7"/><line x1="${n(dimX - w * .008)}" y1="${n(py + ph)}" x2="${n(dimX + w * .008)}" y2="${n(py + ph)}" stroke="#6f6a62" stroke-width=".7"/>`);
  g.push(`<text transform="translate(${n(dimX - w * .012)},${n(py + ph * .5)}) rotate(-90)" text-anchor="middle" font-family="${SANS}" font-size="${n(h * .028)}" fill="#6f6a62">32 000</text>`);
  // north arrow
  const nx = x + w * .88, ny = y + h * .11;
  g.push(`<circle cx="${n(nx)}" cy="${n(ny)}" r="${n(h * .045)}" fill="none" stroke="#403c35" stroke-width=".8"/><polygon points="${P([[nx, ny - h * .033], [nx - h * .013, ny + h * .014], [nx, ny + h * .004], [nx + h * .013, ny + h * .014]])}" fill="#403c35"/><text x="${n(nx)}" y="${n(ny - h * .058)}" text-anchor="middle" font-family="${SANS}" font-size="${n(h * .028)}" fill="#403c35">N</text>`);
  // scale bar bottom left
  const sbx = x + w * .04, sby = y + h * .935, seg = w * .026;
  for (let i = 0; i < 4; i++) g.push(`<rect x="${n(sbx + i * seg)}" y="${n(sby)}" width="${n(seg)}" height="${n(h * .012)}" fill="${i % 2 ? '#f1ede4' : '#403c35'}" stroke="#403c35" stroke-width=".6"/>`);
  g.push(`<text x="${n(sbx)}" y="${n(sby - h * .012)}" font-family="${SANS}" font-size="${n(h * .025)}" fill="#6f6a62">0</text><text x="${n(sbx + 2 * seg)}" y="${n(sby - h * .012)}" text-anchor="middle" font-family="${SANS}" font-size="${n(h * .025)}" fill="#6f6a62">5</text><text x="${n(sbx + 4 * seg)}" y="${n(sby - h * .012)}" text-anchor="end" font-family="${SANS}" font-size="${n(h * .025)}" fill="#6f6a62">10 m</text>`);
  // section marks
  g.push(`<circle cx="${n(px + pw * .5)}" cy="${n(py - h * .105)}" r="${n(h * .025)}" fill="none" stroke="#a88a52" stroke-width=".8"/><text x="${n(px + pw * .5)}" y="${n(py - h * .096)}" text-anchor="middle" font-family="${SANS}" font-size="${n(h * .028)}" fill="#a88a52">A</text>`);
  return g.join('');
}

function slideSVG(id, ratio, slug) {
  const g = C.computeGrid({ ratio });
  const ts = C.typeScale(g.p.base, g.p.scale, g.baseline);
  const rects = C.layout(id, g);
  const u = `${id}-${slug}`;
  const W = g.W, H = g.H;
  const defs = `<defs>
    <linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd5cf"/><stop offset=".48" stop-color="#e8dcc8"/><stop offset="1" stop-color="#f3e8d4"/></linearGradient>
    <radialGradient id="${u}-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6d7a4" stop-opacity=".95"/><stop offset=".5" stop-color="#efc88e" stop-opacity=".35"/><stop offset="1" stop-color="#efc88e" stop-opacity="0"/></radialGradient>
    <linearGradient id="${u}-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7b2ae"/><stop offset="1" stop-color="#7d8d8a"/></linearGradient>
    <linearGradient id="${u}-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#485452"/><stop offset="1" stop-color="#2c3635"/></linearGradient>
    <linearGradient id="${u}-room" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dcc4a3"/><stop offset="1" stop-color="#b99973"/></linearGradient>
    <linearGradient id="${u}-outside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8c8c8"/><stop offset=".6" stop-color="#e7d5b6"/><stop offset="1" stop-color="#cdbb9e"/></linearGradient>
    <linearGradient id="${u}-col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d3c2a9"/><stop offset=".55" stop-color="#efe2cd"/><stop offset="1" stop-color="#bfa98d"/></linearGradient>
    <linearGradient id="${u}-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6c3a7"/><stop offset="1" stop-color="#b89f80"/></linearGradient>
    <radialGradient id="${u}-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe6b8" stop-opacity=".7"/><stop offset="1" stop-color="#ffe6b8" stop-opacity="0"/></radialGradient>
    <linearGradient id="${u}-board" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0ece3"/><stop offset="1" stop-color="#e2dace"/></linearGradient>
    ${rects.map((r, i) => (r.kind === 'image' || r.kind === 'drawing') ? `<clipPath id="${u}-clip-${i}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/></clipPath>` : '').join('')}
  </defs>`;
  const out = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${C.LAYOUTS[id].name}版式示意，${ratio}">`, defs, `<rect width="${W}" height="${H}" fill="${COL.paper}"/>`];
  const sample = C.SAMPLE[id] || {};
  const kindSize = { title: 'h1', display: 'display', text: 'body', list: 'h3', caption: 'caption', meta: 'caption', number: 'caption' };
  rects.forEach((r, i) => {
    if (r.kind === 'rule') {
      out.push(`<line x1="${r.x}" y1="${r.y}" x2="${n(r.x + r.w)}" y2="${r.y}" stroke="${COL.gold}" stroke-width="${n(Math.max(.9, H * .0018))}"/>`);
      return;
    }
    if (r.kind === 'image') {
      let art;
      if (id === 'cover') art = coverArt(r.x, r.y, r.w, r.h, u);
      else if (id === 'full') art = fullArt(r.x, r.y, r.w, r.h, u);
      else art = modelArt(r.x, r.y, r.w, r.h, u);
      out.push(`<g clip-path="url(#${u}-clip-${i})">${art}</g>`);
      return;
    }
    if (r.kind === 'drawing') {
      out.push(`<g clip-path="url(#${u}-clip-${i})">${planArt(r.x, r.y, r.w, r.h, u)}</g>`);
      return;
    }
    const key = kindSize[r.kind] || 'body';
    const s = ts[key];
    let txt = sample[r.kind] != null ? sample[r.kind] : r.label;
    if (id === 'toc' && r.kind === 'list') txt = sample.list || r.label;
    const serif = r.kind === 'title' || r.kind === 'display';
    const fill = ['caption', 'meta', 'number'].includes(r.kind) ? COL.grey : COL.ink;
    const fam = serif ? SERIF : SANS;
    const anchorEnd = r.kind === 'number' && r.col >= 6;
    const lines = r.kind === 'list' ? String(txt).split('\n') : wrapText(txt, s.size, r.w);
    const lh = r.kind === 'list' ? Math.max(s.lineHeight, r.h / Math.max(lines.length, 1) * .8) : s.lineHeight;
    lines.forEach((ln, li) => {
      const yy = r.y + s.size + li * lh;
      if (yy > r.y + r.h + s.size * .4) return;
      const x = anchorEnd ? r.x + r.w : r.x;
      if (r.kind === 'list') {
        const m = ln.match(/^(\d{2})[\s　]+(.*)$/);
        if (m) {
          out.push(`<text x="${x}" y="${n(yy)}" font-family="${SANS}" font-size="${n(s.size)}" fill="${COL.gold}">${esc(m[1])}</text>`);
          out.push(`<text x="${n(x + s.size * 2.35)}" y="${n(yy)}" font-family="${SANS}" font-size="${n(s.size)}" fill="${COL.ink}">${esc(m[2])}</text>`);
        } else {
          out.push(`<text x="${x}" y="${n(yy)}" font-family="${SANS}" font-size="${n(s.size)}" fill="${COL.ink}">${esc(ln)}</text>`);
        }
      } else {
        out.push(`<text x="${n(x)}" y="${n(yy)}" text-anchor="${anchorEnd ? 'end' : 'start'}" font-family="${fam}" font-size="${n(s.size)}" font-weight="${serif ? 500 : 400}" fill="${fill}">${esc(ln)}</text>`);
      }
    });
  });
  out.push('</svg>');
  return out.join('');
}

/* ---------- audience illustrations (4:3) ---------- */
function audienceArchitecture() {
  const W = 800, H = 600, u = 'aud';
  const defs = `<defs><clipPath id="${u}-c"><rect x="70" y="100" width="660" height="430"/></clipPath></defs>`;
  const plan = planArt(70, 100, 660, 430, u);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="建筑与室内提案：A3 图纸页示意">
  ${defs}<rect width="${W}" height="${H}" fill="#e7e1d4"/>
  <rect x="46" y="54" width="708" height="500" fill="#f7f5f0" stroke="#c9c2b4"/>
  <rect x="70" y="100" width="660" height="430" fill="#f1ede4"/>
  <g clip-path="url(#${u}-c)">${plan}</g>
  <text x="72" y="82" font-family="${SANS}" font-size="15" letter-spacing="3" fill="#6f6a62">A3 · 1:200 · 图纸页</text>
  <line x1="70" y1="538" x2="730" y2="538" stroke="#a88a52" stroke-width="1"/>
  </svg>`;
}
function audienceIndustrial() {
  const W = 800, H = 600, u = 'ind';
  const cx = 400, cy = 300, s = 1.05;
  const g = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="工业设计提案：CMF 与爆炸图示意">`,
    `<defs><linearGradient id="${u}-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9e1d3"/><stop offset="1" stop-color="#d8cebc"/></linearGradient><radialGradient id="${u}-shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3b3229" stop-opacity=".28"/><stop offset="1" stop-color="#3b3229" stop-opacity="0"/></radialGradient></defs>`,
    `<rect width="${W}" height="${H}" fill="url(#${u}-bg)"/>`,
    `<ellipse cx="${cx}" cy="${cy + 205}" rx="190" ry="34" fill="url(#${u}-shadow)"/>`];
  // exploded rounded slabs in axonometric-ish tilt
  const layer = (dy, fill, stroke, extra = '') => `<g transform="translate(${cx} ${cy + dy})">${extra}<rect x="-160" y="-38" width="320" height="76" rx="38" fill="${fill}" stroke="${stroke}" stroke-width="2"/></g>`;
  // guide line
  g.push(`<line x1="${cx}" y1="86" x2="${cx}" y2="520" stroke="#8c8171" stroke-width="1" stroke-dasharray="4 6" opacity=".7"/>`);
  g.push(layer(-168, '#f4efe5', '#b6a994'));
  g.push(layer(-168, '', '', `<rect x="-128" y="-24" width="94" height="48" rx="24" fill="#b97852" opacity=".85"/><circle cx="104" cy="0" r="20" fill="#6f6a62"/><circle cx="104" cy="0" r="8" fill="#efe7da"/>`));
  // PCB layer
  g.push(`<g transform="translate(${cx} ${cy - 72})"><rect x="-146" y="-28" width="292" height="56" rx="14" fill="#4c5b53" stroke="#34413b" stroke-width="2"/>`);
  for (let i = 0; i < 5; i++) g.push(`<rect x="${-116 + i * 46}" y="-14" width="30" height="28" rx="4" fill="${['#c8a26d', '#e4d7bf', '#8a9b8d', '#d6b27c', '#6f8178'][i]}"/>`);
  for (let i = 0; i < 9; i++) g.push(`<path d="M${-128 + i * 30} 22 h14 v-8 h10" fill="none" stroke="#cdb681" stroke-width="1.6"/>`);
  g.push(`</g>`);
  // battery layer
  g.push(`<g transform="translate(${cx} ${cy + 4})"><rect x="-152" y="-26" width="304" height="52" rx="20" fill="#8c8b85" stroke="#66655f" stroke-width="2"/><rect x="-122" y="-15" width="170" height="30" rx="8" fill="#b7a78e"/><rect x="76" y="-8" width="46" height="16" rx="8" fill="#3d3b37"/></g>`);
  // lower shell
  g.push(layer(92, '#e9e2d5', '#b3a58f', `<rect x="-118" y="-10" width="236" height="20" rx="10" fill="#d5c6ae" opacity=".65"/>`));
  // connector lines at sides
  const lab = (x1, y1, x2, y2, text, align = 'start') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#6f6a62" stroke-width="1"/><circle cx="${x2}" cy="${y2}" r="3.5" fill="#a88a52"/><text x="${x2 + (align === 'start' ? 10 : -10)}" y="${y2 + 4}" text-anchor="${align}" font-family="${SANS}" font-size="17" fill="#4b453d">${text}</text>`;
  g.push(lab(560, 142, 632, 142, '外壳 · 铝'));
  g.push(lab(556, 236, 632, 236, '主板 · 结构'));
  g.push(lab(556, 304, 632, 304, '电池 · 模组'));
  g.push(lab(240, 392, 168, 392, '下壳 · 回收料', 'end'));
  g.push(lab(240, 160, 168, 160, '饰面 · 陶土', 'end'));
  // CMF swatches
  const sw = ['#b97852', '#8b6047', '#8a9a8a', '#3f3d39', '#e7ddcb'];
  sw.forEach((c, i) => { const x = 72 + i * 54; g.push(`<rect x="${x}" y="528" width="38" height="38" rx="8" fill="${c}" stroke="#b9ad99" stroke-width="1"/>`); });
  g.push(`<text x="72" y="586" font-family="${SANS}" font-size="13" letter-spacing="2.4" fill="#6f6a62">CMF 01–05 · 16:9 评审页</text>`);
  g.push(`<text x="728" y="86" text-anchor="end" font-family="${SERIF}" font-size="24" fill="#26231f">概念提案 / 爆炸图</text>`);
  g.push('</svg>');
  return g.join('');
}
function audienceProduct() {
  const W = 800, H = 600;
  const g = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="产品与交互提案：三屏流程与组件示意">`,
    `<defs><linearGradient id="p-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4e7e3"/><stop offset="1" stop-color="#d3d9d5"/></linearGradient><filter id="p-sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#26302d" flood-opacity=".18"/></filter></defs>`,
    `<rect width="${W}" height="${H}" fill="url(#p-bg)"/>`];
  const phone = (x, y, accent, kind) => {
    const inner = [];
    inner.push(`<rect x="${x}" y="${y}" width="172" height="356" rx="28" fill="#1d1d1f" filter="url(#p-sh)"/><rect x="${x + 8}" y="${y + 8}" width="156" height="340" rx="21" fill="#f8f6f1"/>`);
    inner.push(`<rect x="${x + 60}" y="${y + 18}" width="52" height="12" rx="6" fill="#1d1d1f"/>`);
    if (kind === 0) {
      inner.push(`<rect x="${x + 22}" y="${y + 52}" width="76" height="12" rx="6" fill="#26231f"/><rect x="${x + 22}" y="${y + 74}" width="112" height="7" rx="3.5" fill="#9a958b"/>`);
      inner.push(`<rect x="${x + 22}" y="${y + 100}" width="128" height="96" rx="14" fill="${accent}"/><circle cx="${x + 86}" cy="${y + 148}" r="24" fill="#f7f5f0" opacity=".85"/>`);
      for (let i = 0; i < 3; i++) inner.push(`<rect x="${x + 22}" y="${y + 214 + i * 30}" width="${128 - i * 18}" height="20" rx="8" fill="${i === 0 ? '#e2d9ca' : '#ece7dd'}"/>`);
    } else if (kind === 1) {
      inner.push(`<rect x="${x + 22}" y="${y + 54}" width="128" height="14" rx="5" fill="#26231f"/><rect x="${x + 22}" y="${y + 82}" width="128" height="72" rx="12" fill="${accent}" opacity=".9"/>`);
      inner.push(`<polyline points="${x + 34},${y + 136} ${x + 58},${y + 110} ${x + 80},${y + 122} ${x + 104},${y + 92} ${x + 132},${y + 102}" fill="none" stroke="#f8f6f1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
      for (let i = 0; i < 2; i++) inner.push(`<rect x="${x + 22}" y="${y + 174 + i * 58}" width="128" height="46" rx="10" fill="#ece7dd"/><circle cx="${x + 42}" cy="${y + 197 + i * 58}" r="10" fill="${i ? '#b97852' : '#7f938e'}"/><rect x="${x + 60}" y="${y + 190 + i * 58}" width="62" height="5" rx="2.5" fill="#6f6a62"/><rect x="${x + 60}" y="${y + 201 + i * 58}" width="42" height="5" rx="2.5" fill="#b3ada2"/>`);
      inner.push(`<rect x="${x + 22}" y="${y + 306}" width="128" height="24" rx="12" fill="#26231f"/>`);
    } else {
      inner.push(`<circle cx="${x + 86}" cy="${y + 112}" r="34" fill="${accent}"/><circle cx="${x + 86}" cy="${y + 104}" r="11" fill="#f8f6f1"/><path d="M${x + 66} ${y + 134} q20 -20 40 0" fill="#f8f6f1"/>`);
      inner.push(`<rect x="${x + 42}" y="${y + 166}" width="88" height="10" rx="5" fill="#26231f"/><rect x="${x + 56}" y="${y + 186}" width="60" height="6" rx="3" fill="#a7a196"/>`);
      for (let i = 0; i < 2; i++) inner.push(`<rect x="${x + 22}" y="${y + 218 + i * 48}" width="128" height="36" rx="10" fill="#ece7dd"/><rect x="${x + 34}" y="${y + 232 + i * 48}" width="66" height="7" rx="3.5" fill="#6f6a62"/>`);
    }
    return inner.join('');
  };
  g.push(phone(74, 132, '#b97852', 0));
  g.push(phone(314, 108, '#6f8881', 1));
  g.push(phone(554, 132, '#a88a52', 2));
  const arrow = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="#6f6a62" stroke-width="1.6" stroke-dasharray="4 5"/><polygon points="${x2},${y} ${x2 - 11},${y - 6} ${x2 - 11},${y + 6}" fill="#6f6a62"/>`;
  g.push(arrow(256, 304, 300)); g.push(arrow(496, 544, 300));
  // callout tags
  g.push(`<g transform="translate(66 58)"><rect width="206" height="38" rx="19" fill="#f7f5f0" stroke="#c9c2b4"/><text x="103" y="24" text-anchor="middle" font-family="${SANS}" font-size="15" fill="#4b453d">01 浏览 · 多屏并排</text></g>`);
  g.push(`<g transform="translate(522 68)"><rect width="212" height="38" rx="19" fill="#26231f"/><text x="106" y="24" text-anchor="middle" font-family="${SANS}" font-size="15" fill="#f7f5f0">02 流程 · 组件状态</text></g>`);
  g.push(`<text x="72" y="566" font-family="${SANS}" font-size="13" letter-spacing="2.4" fill="#5e655f">16:9 投屏评审 · 三屏 + 流程图</text>`);
  g.push('</svg>');
  return g.join('');
}

const ratios = [['16x9', '16:9'], ['4x3', '4:3'], ['a3', 'A3']];
const slideDir = path.join(ROOT, 'slides'); fs.mkdirSync(slideDir, { recursive: true });
let count = 0;
for (const [slug, ratio] of ratios) {
  for (const id of C.ORDER) {
    fs.writeFileSync(path.join(slideDir, `${id}-${slug}.svg`), slideSVG(id, ratio, slug));
    count++;
  }
}
fs.mkdirSync(path.join(ROOT, 'media'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'media/audience-architecture.svg'), audienceArchitecture());
fs.writeFileSync(path.join(ROOT, 'media/audience-industrial.svg'), audienceIndustrial());
fs.writeFileSync(path.join(ROOT, 'media/audience-product.svg'), audienceProduct());
console.log('generated', count, 'slide svgs + 3 audience svgs');
