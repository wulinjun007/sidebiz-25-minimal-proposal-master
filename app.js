/* app.js — 母版工具界面：读参数 → master-core 计算 → SVG 预览 → 导出。MIT */
(function () {
  'use strict';
  var C = window.MasterCore, $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var current = 'cover';
  function params() {
    return { ratio: $('input[name=ratio]:checked').value, margin: +$('#margin').value / 100, bottomRatio: +$('#bottomRatio').value,
      cols: +$('#cols').value, gutter: +$('#gutter').value / 100, base: +$('#base').value, scale: +$('#scale').value,
      showGrid: $('#showGrid').checked, showBaseline: $('#showBaseline').checked };
  }
  function fromHash() {
    var h = new URLSearchParams(location.hash.slice(1));
    if (h.get('ratio')) { var r = document.querySelector('input[name=ratio][value="' + h.get('ratio') + '"]'); if (r) r.checked = true; }
    ['margin', 'bottomRatio', 'cols', 'gutter', 'base', 'scale'].forEach(function (k) { if (h.get(k) != null) $('#' + k).value = h.get(k); });
    if (h.get('page') && C.LAYOUTS[h.get('page')]) current = h.get('page');
  }
  function toHash() {
    var p = params();
    var q = 'ratio=' + p.ratio + '&margin=' + $('#margin').value + '&bottomRatio=' + p.bottomRatio + '&cols=' + p.cols + '&gutter=' + $('#gutter').value + '&base=' + p.base + '&scale=' + p.scale + '&page=' + current;
    history.replaceState(null, '', '#' + q);
  }
  function wrapText(t, size, w) {
    var per = Math.max(1, Math.floor(w / size)), lines = [];
    String(t).split('\n').forEach(function (para) { for (var i = 0; i < para.length; i += per) lines.push(para.slice(i, i + per)); if (!para.length) lines.push(''); });
    return lines;
  }
  function pageSVG(id, g, ts, opts) {
    var rects = C.layout(id, g), smp = C.SAMPLE[id] || {}, o = [];
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + g.W + ' ' + g.H + '" ' + (opts.label ? 'role="img" aria-label="' + esc(opts.label) + '"' : 'aria-hidden="true"') + '>');
    o.push('<rect width="' + g.W + '" height="' + g.H + '" fill="' + C.COLORS.paper + '"/>');
    if (g.p.showGrid) g.cols.forEach(function (x, i) { o.push('<rect x="' + x + '" y="' + g.content.y + '" width="' + (g.ends[i] - x).toFixed(2) + '" height="' + g.content.h + '" fill="#a88a52" opacity=".07"/>'); });
    if (g.p.showBaseline) for (var y = g.content.y; y <= g.content.y + g.content.h + 0.01; y += g.baseline) o.push('<line x1="' + g.content.x + '" x2="' + (g.content.x + g.content.w) + '" y1="' + y.toFixed(2) + '" y2="' + y.toFixed(2) + '" stroke="#6f6a62" stroke-width=".3" opacity=".5"/>');
    var size = { title: ts.h1, display: ts.display, text: ts.body, list: ts.h3, caption: ts.caption, meta: ts.caption, number: ts.caption };
    rects.forEach(function (r) {
      if (r.kind === 'rule') { o.push('<line x1="' + r.x + '" x2="' + (r.x + r.w) + '" y1="' + r.y + '" y2="' + r.y + '" stroke="' + C.COLORS.gold + '" stroke-width=".75"/>'); return; }
      if (r.kind === 'image' || r.kind === 'drawing') {
        o.push('<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="' + C.COLORS.image + '"/>');
        if (r.kind === 'drawing') { var cx = r.x + r.w * 0.2, cy = r.y + r.h * 0.18, w2 = r.w * 0.6, h2 = r.h * 0.64; o.push('<rect x="' + cx + '" y="' + cy + '" width="' + w2 + '" height="' + h2 + '" fill="none" stroke="#6f6a62" stroke-width=".8"/><line x1="' + (cx + w2 * 0.4) + '" x2="' + (cx + w2 * 0.4) + '" y1="' + cy + '" y2="' + (cy + h2) + '" stroke="#6f6a62" stroke-width=".5"/><line x1="' + cx + '" x2="' + (cx + w2) + '" y1="' + (cy + h2 * 0.55) + '" y2="' + (cy + h2 * 0.55) + '" stroke="#6f6a62" stroke-width=".5"/>'); }
        o.push('<text x="' + (r.x + 8) + '" y="' + (r.y + 16) + '" font-size="' + ts.caption.size + '" fill="#6f6a62" font-family="sans-serif">' + esc((r.kind === 'image' ? '图片占位 ' : '图纸占位 ') + Math.round(r.w) + '×' + Math.round(r.h)) + '</text>');
        return;
      }
      var s = size[r.kind] || ts.body, txt = smp[r.kind] || r.label, serif = r.kind === 'title' || r.kind === 'display';
      var lines = wrapText(txt, s.size, r.w), col = r.kind === 'caption' || r.kind === 'meta' || r.kind === 'number' ? C.COLORS.grey : C.COLORS.ink;
      lines.forEach(function (ln, i) {
        var yy = r.y + s.size + i * s.lineHeight; if (yy > r.y + r.h + s.lineHeight) return;
        o.push('<text x="' + r.x + '" y="' + yy.toFixed(1) + '" font-size="' + s.size + '" fill="' + col + '" font-family="' + (serif ? 'Source Han Serif SC, Noto Serif CJK SC, Songti SC, serif' : 'Source Han Sans SC, Noto Sans CJK SC, PingFang SC, sans-serif') + '">' + esc(ln) + '</text>');
      });
    });
    o.push('</svg>');
    return { svg: o.join(''), rects: rects };
  }
  function render() {
    var p = params(), g = C.computeGrid(p), ts = C.typeScale(g.p.base, g.p.scale, g.baseline);
    $('#o-margin').textContent = $('#margin').value + '%'; $('#o-bottomRatio').textContent = '×' + (+$('#bottomRatio').value).toFixed(1);
    $('#o-gutter').textContent = $('#gutter').value + '%'; $('#o-base').textContent = p.base;
    var big = pageSVG(current, g, ts, { label: C.LAYOUTS[current].name + '预览' });
    $('#big').innerHTML = big.svg;
    $('#big-name').textContent = C.LAYOUTS[current].name;
    $('#big-meta').textContent = '留白率 ' + C.whitespace(big.rects, g) + '%　·　' + g.W + '×' + g.H + ' pt';
    $('#thumbs').innerHTML = C.ORDER.map(function (id) {
      var pg = pageSVG(id, g, ts, {});
      return '<button type="button" data-id="' + id + '" aria-pressed="' + (id === current) + '">' + pg.svg + '<span>' + esc(C.LAYOUTS[id].name) + ' · ' + C.whitespace(pg.rects, g) + '%</span></button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('#thumbs button'), function (b) { b.onclick = function () { current = b.getAttribute('data-id'); render(); var nb = document.querySelector('#thumbs button[data-id="' + current + '"]'); if (nb) nb.focus(); }; });
    $('#spec').innerHTML = '<div class="spec"><table><caption class="label" style="text-align:left">网格（pt）</caption><tbody>' +
      [['页面', g.W + ' × ' + g.H], ['上 / 侧边距', g.top], ['下边距', g.bottom], ['列数', g.cols.length], ['列宽', g.colW], ['栏距', g.gutter], ['基线', g.baseline + '（' + g.rows + ' 行）']].map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') +
      '</tbody></table><table><caption class="label" style="text-align:left">字号阶梯（pt）</caption><thead><tr><th scope="col">层级</th><th scope="col">字号</th><th scope="col">行高</th></tr></thead><tbody>' +
      ['display', 'h1', 'h2', 'h3', 'body', 'caption'].map(function (k) { return '<tr><td>' + k + '</td><td>' + ts[k].size + '</td><td>' + ts[k].lineHeight + '</td></tr>'; }).join('') + '</tbody></table></div>';
    toHash();
  }
  function download(name, data, type) {
    var a = document.createElement('a'), url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type: type }));
    a.href = url; a.download = name; a.textContent = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }
  function stem() { var p = params(); return 'proposal-master-' + p.ratio.replace(':', 'x') + '-' + p.cols + 'col'; }
  $('#ex-pdf').onclick = function () { download(stem() + '-grid.pdf', C.buildPdf(params()), 'application/pdf'); $('#ex-msg').textContent = '已导出 PDF 网格规格（8 页）。'; };
  $('#ex-token').onclick = function () { download(stem() + '-tokens.json', JSON.stringify(C.tokens(params()), null, 2), 'application/json'); $('#ex-msg').textContent = '已导出 token（DTCG 格式）。'; };
  $('#ex-pptx').onclick = function () {
    var b = $('#ex-pptx'); b.disabled = true; $('#ex-msg').textContent = '正在生成 PPTX…';
    C.buildPptx(window.PptxGenJS, params()).write({ outputType: 'blob' }).then(function (blob) {
      download(stem() + '.pptx', blob); $('#ex-msg').textContent = '已导出 PPTX（7 个母版 + 7 张示例页）。';
    }).catch(function (e) { $('#ex-msg').textContent = '导出失败：' + e.message; }).then(function () { b.disabled = false; });
  };
  fromHash();
  $('#ctl').addEventListener('input', render);
  $('#ctl').addEventListener('change', render);
  render();
  window.__master = { params: params, current: function () { return current; } };
})();
