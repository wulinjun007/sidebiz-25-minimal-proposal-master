/* master-core.js — 高留白极简提案母版：网格、字号阶梯、版式、导出（PDF / DTCG token / PPTX）。纯函数，无网络。MIT */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MasterCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var MM = 72 / 25.4;
  var PAGES = {
    '16:9': { w: 960, h: 540, label: '16:9 宽屏' },
    '4:3': { w: 720, h: 540, label: '4:3' },
    'A3': { w: Math.round(420 * MM * 10) / 10, h: Math.round(297 * MM * 10) / 10, label: 'A3 横向' }
  };
  var COLORS = { paper: '#f7f5f0', ink: '#26231f', grey: '#6f6a62', line: '#d9d4ca', gold: '#a88a52', image: '#e7e3da' };
  var DEFAULTS = { ratio: '16:9', margin: 0.12, bottomRatio: 1.5, cols: 12, gutter: 0.03, base: 12, scale: 1.333, showGrid: true, showBaseline: false };
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  var r2 = function (v) { return Math.round(v * 100) / 100; };

  function normalize(p) {
    var o = {}; for (var k in DEFAULTS) o[k] = p && p[k] != null ? p[k] : DEFAULTS[k];
    if (!PAGES[o.ratio]) throw new Error('未知比例: ' + o.ratio);
    o.margin = Math.min(0.2, Math.max(0.04, +o.margin));
    o.bottomRatio = Math.min(2, Math.max(1, +o.bottomRatio));
    o.cols = [6, 8, 12].indexOf(+o.cols) >= 0 ? +o.cols : 12;
    o.gutter = Math.min(0.06, Math.max(0.01, +o.gutter));
    o.base = Math.min(18, Math.max(9, +o.base));
    o.scale = Math.min(1.75, Math.max(1.125, +o.scale));
    return o;
  }

  function computeGrid(p) {
    p = normalize(p);
    var pg = PAGES[p.ratio], W = pg.w, H = pg.h, s = Math.min(W, H);
    var m = r1(s * p.margin), bottom = r1(m * p.bottomRatio), g = r1(s * p.gutter);
    var cw = W - 2 * m, ch = H - m - bottom;
    var raw = (cw - g * (p.cols - 1)) / p.cols, colW = r2(raw);
    // 列线和列右缘都从未取整的列宽算，避免 8 列时累积误差让最后一列超出内容区
    var cols = [], ends = []; for (var i = 0; i < p.cols; i++) { cols.push(r2(m + i * (raw + g))); ends.push(r2(m + i * (raw + g) + raw)); }
    var baseline = r2(p.base * 1.5 / 2);
    return { p: p, W: W, H: H, top: m, left: m, right: m, bottom: bottom, gutter: g, colW: colW, cols: cols, ends: ends,
      content: { x: m, y: m, w: r2(cw), h: r2(ch) }, baseline: baseline, rows: Math.floor(ch / baseline) };
  }

  function typeScale(base, ratio, baseline) {
    var names = ['caption', 'body', 'h3', 'h2', 'h1', 'display'], out = {};
    baseline = baseline || base * 0.75;
    names.forEach(function (n, i) {
      var size = Math.round(base * Math.pow(ratio, i - 1) * 2) / 2;
      var lh = n === 'body' || n === 'caption' ? r2(size * 1.5) : r2(Math.ceil(size * 1.2 / baseline) * baseline);
      out[n] = { size: size, lineHeight: lh };
    });
    return out;
  }

  // 版式：c 起始列、s 跨列（按 12 列写，其他列数按比例换算）；y0/y1 为内容区高度比例，吸附到基线
  var LAYOUTS = {
    cover:   { name: '封面', boxes: [['image', '主图', 0, 12, 0, 0.62], ['rule', '', 0, 12, 0.66, 0.66], ['title', '项目名称', 0, 7, 0.70, 0.88], ['meta', '提案方 / 日期', 8, 4, 0.70, 0.80]] },
    toc:     { name: '目录', boxes: [['title', '目录', 0, 4, 0, 0.14], ['list', '01 场地 / 02 概念 / 03 方案 / 04 技术图纸 / 05 造价与进度', 5, 7, 0, 0.80], ['number', '02', 0, 2, 0.90, 1]] },
    section: { name: '章节页', boxes: [['display', '03', 0, 3, 0.34, 0.66], ['title', '方案', 4, 8, 0.40, 0.58], ['rule', '', 4, 8, 0.62, 0.62]] },
    full:    { name: '大图页', boxes: [['image', '全幅图', 0, 12, 0, 0.86], ['caption', '图注：材料与光线', 0, 5, 0.90, 1], ['number', '06', 11, 1, 0.90, 1]] },
    mixed:   { name: '图文混排页', boxes: [['title', '概念', 0, 4, 0, 0.14], ['text', '说明文字', 0, 4, 0.20, 0.80], ['caption', '图注', 0, 4, 0.88, 1], ['image', '效果图', 5, 7, 0, 1]] },
    drawing: { name: '图纸页', boxes: [['drawing', '平面图 1:200', 0, 9, 0, 1], ['title', '一层平面', 9, 3, 0, 0.14], ['text', '图例', 9, 3, 0.20, 0.60], ['caption', '比例尺 / 指北针', 9, 3, 0.86, 1]] },
    end:     { name: '结尾页', boxes: [['title', '谢谢', 3, 6, 0.38, 0.54], ['rule', '', 3, 6, 0.58, 0.58], ['meta', '联系方式（占位）', 3, 6, 0.62, 0.72]] }
  };
  var ORDER = ['cover', 'toc', 'section', 'full', 'mixed', 'drawing', 'end'];

  function span(c, s, n) {
    var a = Math.round(c * n / 12), e = Math.round((c + s) * n / 12);
    if (e <= a) e = a + 1; if (e > n) { e = n; a = Math.min(a, n - 1); }
    return [a, e - a];
  }
  function snap(v, b) { return Math.round(v / b) * b; }
  function layout(id, grid) {
    var L = LAYOUTS[id]; if (!L) throw new Error('未知版式: ' + id);
    var c = grid.content, n = grid.cols.length;
    return L.boxes.map(function (b) {
      var sp = span(b[2], b[3], n), x = grid.cols[sp[0]], x2 = grid.ends[sp[0] + sp[1] - 1];
      var y0 = c.y + snap(b[4] * c.h, grid.baseline), y1 = c.y + snap(b[5] * c.h, grid.baseline);
      if (y1 > c.y + c.h) y1 = c.y + c.h;
      if (y0 > c.y + c.h) y0 = c.y + c.h;
      return { kind: b[0], label: b[1], x: r2(x), y: r2(y0), w: r2(x2 - x), h: r2(y1 - y0), col: sp[0], span: sp[1] };
    });
  }
  function validateLayout(rects, grid) {
    var errs = [], c = grid.content, e = 0.011;
    rects.forEach(function (r, i) {
      if (r.x < c.x - e || r.y < c.y - e || r.x + r.w > c.x + c.w + e || r.y + r.h > c.y + c.h + e) errs.push(i + ' ' + r.kind + ' 超出内容区');
      if (grid.cols.indexOf(r.x) < 0) errs.push(i + ' ' + r.kind + ' 左边没对齐列线');
      if (r.kind !== 'rule' && r.h <= 0) errs.push(i + ' ' + r.kind + ' 高度为 0');
    });
    for (var i = 0; i < rects.length; i++) for (var j = i + 1; j < rects.length; j++) {
      var a = rects[i], b = rects[j];
      if (a.kind === 'rule' || b.kind === 'rule') continue;
      if (a.x < b.x + b.w - e && b.x < a.x + a.w - e && a.y < b.y + b.h - e && b.y < a.y + a.h - e) errs.push(i + ' 与 ' + j + ' 重叠');
    }
    return errs;
  }
  function whitespace(rects, grid) {
    var used = 0; rects.forEach(function (r) { if (r.kind !== 'rule') used += r.w * r.h; });
    return Math.round((1 - used / (grid.W * grid.H)) * 1000) / 10;
  }

  function tokens(p, figmaScale) {
    var g = computeGrid(p), ts = typeScale(g.p.base, g.p.scale, g.baseline), k = figmaScale || 2;
    var dim = function (v) { return { $type: 'dimension', $value: { value: r2(v * k), unit: 'px' } }; };
    var t = {
      $description: '高留白极简提案母版 token（DTCG 格式）。尺寸按 Figma 画板 ' + r1(g.W * k) + '×' + r1(g.H * k) + ' px 换算（PPT 中 1pt = ' + (1 / k) + ' 个这里的 px）。',
      color: {}, grid: {
        frameWidth: dim(g.W), frameHeight: dim(g.H), marginTop: dim(g.top), marginSide: dim(g.left), marginBottom: dim(g.bottom),
        gutter: dim(g.gutter), column: dim(g.colW), baseline: dim(g.baseline), columns: { $type: 'number', $value: g.cols.length }
      },
      font: {
        sans: { $type: 'fontFamily', $value: ['Source Han Sans SC', 'Noto Sans CJK SC', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'] },
        serif: { $type: 'fontFamily', $value: ['Source Han Serif SC', 'Noto Serif CJK SC', 'Songti SC', 'serif'] }
      },
      size: {}, lineHeight: {},
      $extensions: { 'proposal-master': { params: { ratio: g.p.ratio, margin: g.p.margin, bottomRatio: g.p.bottomRatio, cols: g.p.cols, gutter: g.p.gutter, base: g.p.base, scale: g.p.scale }, pxPerPt: k } }
    };
    Object.keys(COLORS).forEach(function (c) { t.color[c] = { $type: 'color', $value: COLORS[c] }; });
    Object.keys(ts).forEach(function (n) { t.size[n] = dim(ts[n].size); t.lineHeight[n] = dim(ts[n].lineHeight); });
    return t;
  }

  /* ---- 极简 PDF：矢量线框 + Helvetica 英文标注（标准字体不含中文） ---- */
  function pdfEsc(s) { return String(s).replace(/[^\x20-\x7e]/g, '?').replace(/([\\()])/g, '\\$1'); }
  function hex2rgb(h) { return [1, 3, 5].map(function (i) { return (parseInt(h.substr(i, 2), 16) / 255).toFixed(3); }).join(' '); }
  var EN = { cover: 'COVER', toc: 'CONTENTS', section: 'SECTION', full: 'FULL IMAGE', mixed: 'TEXT + IMAGE', drawing: 'DRAWING', end: 'END' };
  var KIND = { image: 'IMAGE', rule: 'RULE', title: 'TITLE', meta: 'META', list: 'LIST', number: 'NO.', display: 'DISPLAY', caption: 'CAPTION', text: 'TEXT', drawing: 'DRAWING' };
  function pdfPage(grid, id) {
    var H = grid.H, o = [], f = function (v) { return (+v).toFixed(2); };
    o.push(hex2rgb(COLORS.paper) + ' rg 0 0 ' + f(grid.W) + ' ' + f(H) + ' re f');
    if (grid.p.showGrid) {
      o.push(hex2rgb('#ece7dd') + ' rg');
      grid.cols.forEach(function (x) { o.push(f(x) + ' ' + f(H - grid.content.y - grid.content.h) + ' ' + f(grid.colW) + ' ' + f(grid.content.h) + ' re f'); });
    }
    var rects = id ? layout(id, grid) : [];
    rects.forEach(function (r) {
      var y = H - r.y - r.h;
      if (r.kind === 'rule') o.push(hex2rgb(COLORS.gold) + ' RG 0.6 w ' + f(r.x) + ' ' + f(H - r.y) + ' m ' + f(r.x + r.w) + ' ' + f(H - r.y) + ' l S');
      else {
        if (r.kind === 'image' || r.kind === 'drawing') o.push(hex2rgb(COLORS.image) + ' rg ' + f(r.x) + ' ' + f(y) + ' ' + f(r.w) + ' ' + f(r.h) + ' re f');
        o.push(hex2rgb(COLORS.grey) + ' RG 0.4 w ' + f(r.x) + ' ' + f(y) + ' ' + f(r.w) + ' ' + f(r.h) + ' re S');
        o.push('BT /F1 7 Tf ' + hex2rgb(COLORS.grey) + ' rg ' + f(r.x + 4) + ' ' + f(H - r.y - 10) + ' Td (' + pdfEsc(KIND[r.kind] + '  ' + Math.round(r.w) + 'x' + Math.round(r.h) + 'pt') + ') Tj ET');
      }
    });
    var title = id ? EN[id] : 'GRID SPEC';
    o.push('BT /F1 8 Tf ' + hex2rgb(COLORS.ink) + ' rg ' + f(grid.left) + ' ' + f(grid.bottom * 0.45) + ' Td (' + pdfEsc(title + '   ' + grid.p.ratio + '  ' + grid.W + 'x' + grid.H + 'pt   ' + grid.cols.length + ' col / gutter ' + grid.gutter + 'pt / margin ' + grid.top + '-' + grid.bottom + 'pt / baseline ' + grid.baseline + 'pt' + (id ? '   whitespace ' + whitespace(rects, grid) + '%' : '')) + ') Tj ET');
    if (!id) {
      var ts = typeScale(grid.p.base, grid.p.scale, grid.baseline), yy = H - grid.top - 20;
      Object.keys(ts).reverse().forEach(function (n) {
        var sz = Math.min(ts[n].size, 60);
        o.push('BT /F1 ' + f(sz) + ' Tf ' + hex2rgb(COLORS.ink) + ' rg ' + f(grid.left) + ' ' + f(yy - sz) + ' Td (' + pdfEsc(n + ' ' + ts[n].size + '/' + ts[n].lineHeight) + ') Tj ET');
        yy -= sz + 10;
      });
    }
    return o.join('\n');
  }
  function buildPdf(p) {
    var grid = computeGrid(p), pages = [null].concat(ORDER), objs = [], kids = [];
    objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
    objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
    var n = 4;
    pages.forEach(function (id) {
      var content = pdfPage(grid, id), pageNo = n, cNo = n + 1; n += 2;
      kids.push(pageNo + ' 0 R');
      objs[pageNo] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + grid.W + ' ' + grid.H + '] /Resources << /Font << /F1 3 0 R >> >> /Contents ' + cNo + ' 0 R >>';
      objs[cNo] = '<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream';
    });
    objs[2] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
    var out = '%PDF-1.4\n', offs = [];
    for (var i = 1; i < objs.length; i++) { offs[i] = out.length; out += i + ' 0 obj\n' + objs[i] + '\nendobj\n'; }
    var xref = out.length;
    out += 'xref\n0 ' + objs.length + '\n0000000000 65535 f \n';
    for (i = 1; i < objs.length; i++) out += ('0000000000' + offs[i]).slice(-10) + ' 00000 n \n';
    out += 'trailer\n<< /Size ' + objs.length + ' /Root 1 0 R /Info << /Title (Minimal Proposal Master - Grid Spec) /Producer (master-core.js) >> >>\nstartxref\n' + xref + '\n%%EOF\n';
    return out;
  }

  /* ---- PPTX：传入 PptxGenJS 构造函数，返回 pptx 实例（浏览器和 Node 都能用） ---- */
  var SAMPLE = {
    cover: { title: '滨水社区图书馆', meta: '方案汇报 · 2026.12（虚构示例）' },
    toc: { title: '目录', number: '02', list: '01　场地与城市\n02　概念\n03　方案\n04　技术与材料\n05　附录' }, section: { display: '03', title: '方案' },
    full: { caption: '图注：西侧入口，傍晚的光线（占位图）', number: '04' },
    mixed: { title: '概念', text: '沿河岸展开的阅读长廊，把图书馆的公共空间留给社区。三段体量对应三种阅读节奏。', caption: '图注：概念模型（占位图）' },
    drawing: { title: '一层平面', text: '1 入口门厅\n2 开架阅览\n3 儿童区\n4 报告厅', caption: '比例 1:200  ↑N' },
    end: { title: '谢谢', meta: '联系方式（占位）' }
  };
  function hx(c) { return c.replace('#', '').toUpperCase(); }
  function buildPptx(PptxGenJS, p) {
    var grid = computeGrid(p), ts = typeScale(grid.p.base, grid.p.scale, grid.baseline), pptx = new PptxGenJS();
    var IN = function (v) { return Math.round(v / 72 * 10000) / 10000; };
    pptx.defineLayout({ name: 'MASTER_' + grid.p.ratio.replace(':', 'x'), width: IN(grid.W), height: IN(grid.H) });
    pptx.layout = 'MASTER_' + grid.p.ratio.replace(':', 'x');
    pptx.title = '高留白极简提案母版'; pptx.author = 'minimal-proposal-master'; pptx.company = '';
    var SANS = 'Source Han Sans SC', SERIF = 'Source Han Serif SC';
    var sizeOf = { title: ts.h1.size, display: ts.display.size, text: ts.body.size, list: ts.h3.size, caption: ts.caption.size, meta: ts.caption.size, number: ts.caption.size };
    ORDER.forEach(function (id) {
      var rects = layout(id, grid), objects = [];
      rects.forEach(function (r, i) {
        var pos = { x: IN(r.x), y: IN(r.y), w: IN(r.w), h: IN(Math.max(r.h, 0.01)) };
        if (r.kind === 'rule') objects.push({ line: { x: pos.x, y: pos.y, w: pos.w, h: 0, line: { color: hx(COLORS.gold), width: 0.75 } } });
        else if (r.kind === 'image' || r.kind === 'drawing') {
          objects.push({ rect: { x: pos.x, y: pos.y, w: pos.w, h: pos.h, fill: { color: hx(COLORS.image) } } });
          objects.push({ text: { text: (r.kind === 'image' ? '图片占位 ' : '图纸占位 ') + Math.round(r.w) + '×' + Math.round(r.h) + 'pt', options: { x: pos.x, y: pos.y, w: pos.w, h: 0.4, fontFace: SANS, fontSize: ts.caption.size, color: hx(COLORS.grey), margin: 6 } } });
        } else objects.push({ placeholder: { options: { name: id + '-' + r.kind + '-' + i, type: r.kind === 'title' || r.kind === 'display' ? 'title' : 'body', x: pos.x, y: pos.y, w: pos.w, h: pos.h,
          fontFace: r.kind === 'title' || r.kind === 'display' ? SERIF : SANS, fontSize: sizeOf[r.kind] || ts.body.size, color: hx(r.kind === 'caption' || r.kind === 'meta' || r.kind === 'number' ? COLORS.grey : COLORS.ink), align: 'left', valign: 'top', margin: 0 }, text: r.label } });
      });
      pptx.defineSlideMaster({ title: LAYOUTS[id].name, background: { color: hx(COLORS.paper) }, objects: objects });
    });
    ORDER.forEach(function (id) {
      var s = pptx.addSlide({ masterName: LAYOUTS[id].name }), rects = layout(id, grid), smp = SAMPLE[id] || {};
      rects.forEach(function (r, i) {
        var v = smp[r.kind];
        if (v) s.addText(v, { placeholder: id + '-' + r.kind + '-' + i, align: 'left', valign: 'top' });
      });
      s.addNotes('版式：' + LAYOUTS[id].name + '。替换占位图：选中灰色矩形 → 右键“更改图片”或删除后插入图片，按住 Shift 等比缩放到矩形大小。');
    });
    return pptx;
  }

  return { PAGES: PAGES, COLORS: COLORS, DEFAULTS: DEFAULTS, LAYOUTS: LAYOUTS, ORDER: ORDER, normalize: normalize, computeGrid: computeGrid, typeScale: typeScale,
    span: span, layout: layout, validateLayout: validateLayout, whitespace: whitespace, tokens: tokens, buildPdf: buildPdf, pdfEsc: pdfEsc, buildPptx: buildPptx, SAMPLE: SAMPLE };
});

