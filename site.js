/* site.js — 展签 25 首页交互：比例联动、网格解剖、版式详情、仓库筛选、档案。无外部依赖。 */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var C = window.MasterCore;
  var DATA = window.SITE_DATA || {};
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (v) { return String(Math.round(v * 100) / 100); };

  var SLUG = { '16:9': '16x9', '4:3': '4x3', 'A3': 'a3' };
  var RATIO_LABEL = { '16:9': '16:9', '4:3': '4:3', 'A3': 'A3 横向' };
  var ratio = '16:9';
  var dlgLayout = 'cover';

  var LAYOUT_META = {
    cover: { no: '01', name: '封面', desc: '满幅横向主图 + 项目名 + 汇报信息，一条金线把图与文字分开。', use: '开场页：先把项目气质立住，再进入目录。' },
    toc: { no: '02', name: '目录', desc: '左侧标题，右侧 5 条章节，页码落在左下角。留白最多，目录不抢内容。', use: '方案汇报的路线图；章节控制在 5 条以内。' },
    section: { no: '03', name: '章节页', desc: '大号章节编号 + 章节名，一条金线收住视线。', use: '在长汇报里换气，把节奏停下来。' },
    full: { no: '04', name: '大图页', desc: '满幅场景图或产品图，底部只留一行图注和页码。', use: '效果图、空间氛围图、产品主视觉。' },
    mixed: { no: '05', name: '图文混排页', desc: '左 4 列文字，右 7 列图片；标题、正文、图注各有位置。', use: '概念说明与模型同页；图文比例 4:7，互不抢戏。' },
    drawing: { no: '06', name: '图纸页', desc: '左 9 列图纸，右侧 3 列图例、比例尺与指北针占位。', use: '建筑平面、总图、节点；A3 横向打印同样成立。' },
    end: { no: '07', name: '结尾页', desc: '谢谢、金线与联系方式占位，其余留白。', use: '收尾页；联系方式保持占位，导出后替换。' }
  };
  var KIND_LABEL = { image: '图片', rule: '金线', title: '标题', meta: '信息', list: '章节', number: '页码', display: '大号编号', caption: '图注', text: '正文', drawing: '图纸' };

  /* ---------- 比例联动 ---------- */
  function gridFor(r) { return C.computeGrid({ ratio: r }); }
  function wsFor(id, r) { var g = gridFor(r); return C.whitespace(C.layout(id, g), g); }

  function swapImage(img, next) {
    if (!img || img.getAttribute('src') === next) return;
    if (reduced && reduced.matches) { img.src = next; return; }
    img.classList.add('is-swapping');
    var pre = new Image();
    pre.onload = function () { img.src = next; requestAnimationFrame(function () { img.classList.remove('is-swapping'); }); };
    pre.onerror = function () { img.src = next; img.classList.remove('is-swapping'); };
    pre.src = next;
  }

  function setRatio(r, silent) {
    if (!SLUG[r]) return;
    ratio = r;
    $$('[data-ratio-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ratio-set') === r)); });
    $$('[data-ratio-tag]').forEach(function (t) { t.textContent = RATIO_LABEL[r]; });
    $$('img[data-slide]').forEach(function (img) {
      var next = 'slides/' + img.getAttribute('data-slide') + '-' + SLUG[r] + '.svg';
      if (silent) { if (img.getAttribute('src') !== next) img.src = next; } else swapImage(img, next);
    });
    $$('[data-ws]').forEach(function (el) { el.textContent = '留白 ' + wsFor(el.getAttribute('data-ws'), r) + '%'; });
    renderAnatomy();
    if (dlg && dlg.open && dlgLayout) updateDialog(dlgLayout);
  }

  /* ---------- 网格解剖 ---------- */
  function renderAnatomy() {
    if (!C) return;
    var g = gridFor(ratio);
    var ts = C.typeScale(g.p.base, g.p.scale, g.baseline);
    var img = $('#anatomyImg');
    var canvas = $('#anatomyCanvas');
    var overlay = $('#anatomyOverlay');
    if (!canvas || !overlay || !img) return;
    canvas.style.aspectRatio = g.W + ' / ' + g.H;
    var src = 'slides/toc-' + SLUG[ratio] + '.svg';
    if (img.getAttribute('src') !== src) img.src = src;
    img.alt = '目录页叠加网格示意，' + RATIO_LABEL[ratio];
    var c = g.content, parts = [];
    var showGrid = $('#anatomyGrid') && $('#anatomyGrid').checked;
    var showBase = $('#anatomyBaseline') && $('#anatomyBaseline').checked;
    if (showGrid) {
      g.cols.forEach(function (x, i) {
        parts.push('<rect x="' + x + '" y="' + c.y + '" width="' + (g.ends[i] - x).toFixed(2) + '" height="' + c.h + '" fill="#c7a66b" opacity=".15"/>');
      });
      parts.push('<line x1="' + g.cols[0] + '" y1="' + (g.top / 2) + '" x2="' + (g.cols[0] + c.w) + '" y2="' + (g.top / 2) + '" stroke="#8a6b34" stroke-width="1" opacity=".65"/>');
      parts.push('<text x="' + (g.cols[0] + 2) + '" y="' + (g.top / 2 + 6) + '" font-family="-apple-system,PingFang SC,sans-serif" font-size="15" font-weight="600" fill="#6b5634">上边距 ' + fmt(g.top) + ' pt　·　' + g.cols.length + ' 列　·　栏距 ' + fmt(g.gutter) + ' pt</text>');
    }
    if (showBase) {
      for (var yy = c.y; yy <= c.y + c.h + 0.01; yy += g.baseline) {
        parts.push('<line x1="' + c.x + '" x2="' + (c.x + c.w) + '" y1="' + yy.toFixed(2) + '" y2="' + yy.toFixed(2) + '" stroke="#c7a66b" stroke-width=".5" opacity=".5"/>');
      }
    }
    parts.push('<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" fill="none" stroke="#c7a66b" stroke-width="1.1" stroke-dasharray="5 4" opacity=".85"/>');
    overlay.setAttribute('viewBox', '0 0 ' + g.W + ' ' + g.H);
    overlay.innerHTML = parts.join('');

    var set = function (k, v) { var el = $('[data-spec="' + k + '"]'); if (el) el.textContent = v; };
    set('size', fmt(g.W) + ' × ' + fmt(g.H) + ' pt');
    set('margin', fmt(g.top) + ' pt');
    set('bottom', fmt(g.bottom) + ' pt');
    set('gutter', fmt(g.gutter) + ' pt');
    set('colmeta', g.cols.length + ' 列 · 列宽 ' + fmt(g.colW) + ' pt');
    set('baseline', fmt(g.baseline) + ' pt');
    set('rowmeta', '正文 ' + g.p.base + 'pt × 1.5 ÷ 2 · ' + g.rows + ' 行');
    var cap = $('#anatomyCap');
    if (cap) cap.textContent = '目录页 · ' + RATIO_LABEL[ratio] + ' · ' + fmt(g.W) + ' × ' + fmt(g.H) + ' pt · 留白率 ' + wsFor('toc', ratio) + '%';
    ['display', 'h1', 'h2', 'h3', 'body', 'caption'].forEach(function (k) {
      var cell = $('.ts-cell[data-ts="' + k + '"]');
      if (!cell) return;
      var t = ts[k], glyph = $('.ts-glyph', cell), meta = $('.ts-meta span', cell);
      if (glyph) glyph.style.fontSize = Math.max(10, Math.round(t.size * 0.94 * 10) / 10) + 'px';
      if (meta) meta.textContent = t.size + ' pt / ' + t.lineHeight;
    });
  }

  function boxesText(id) {
    var boxes = (C.LAYOUTS[id] && C.LAYOUTS[id].boxes) || [];
    var seen = [], out = [];
    boxes.forEach(function (b) { var k = KIND_LABEL[b[0]] || b[0]; if (seen.indexOf(k) < 0) { seen.push(k); out.push(k); } });
    return out.join(' / ');
  }

  /* ---------- 版式详情 dialog ---------- */
  var dlg = null;
  function updateDialog(id) {
    var m = LAYOUT_META[id];
    if (!m || !dlg) return;
    var g = gridFor(ratio);
    var set = function (s, v) { var el = $(s); if (el) el.textContent = v; };
    set('#dlgNo', '版式 ' + m.no + ' / 07');
    set('#dlgTitle', m.name);
    set('#dlgDesc', m.desc);
    set('#dlgWs', wsFor(id, ratio) + '%');
    set('#dlgRatio', RATIO_LABEL[ratio]);
    set('#dlgSize', fmt(g.W) + ' × ' + fmt(g.H) + ' pt');
    set('#dlgBoxes', boxesText(id));
    set('#dlgUse', m.use);
    set('#dlgCap', m.name + ' · ' + RATIO_LABEL[ratio] + ' · 矢量示意');
    var img = $('#dlgImg');
    if (img) { img.src = 'slides/' + id + '-' + SLUG[ratio] + '.svg'; img.alt = m.name + '版式示意（' + RATIO_LABEL[ratio] + '）'; }
    var open = $('#dlgOpen');
    if (open) open.href = 'app.html#ratio=' + ratio + '&page=' + id;
  }
  function openLayout(id) {
    if (!dlg || !LAYOUT_META[id]) return;
    dlgLayout = id;
    updateDialog(id);
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); }
    else dlg.setAttribute('open', '');
    document.body.classList.add('dialog-open');
  }
  function closeLayout() {
    if (!dlg) return;
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
    document.body.classList.remove('dialog-open');
  }
  function initDialog() {
    dlg = $('#layoutDialog');
    if (!dlg) return;
    $$('.slide-card').forEach(function (card) {
      card.addEventListener('click', function () { openLayout(card.getAttribute('data-layout')); });
    });
    var close = $('#dlgClose'); if (close) close.addEventListener('click', closeLayout);
    dlg.addEventListener('close', function () { document.body.classList.remove('dialog-open'); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeLayout(); });
    var next = $('#dlgNext');
    if (next) next.addEventListener('click', function () {
      var order = C.ORDER, i = order.indexOf(dlgLayout);
      openLayout(order[(i + 1) % order.length]);
    });
  }

  /* ---------- 滚动进场 / 导航 ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || (reduced && reduced.matches)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initNav() {
    var nav = $('#siteNav');
    var links = $$('.nav-links a');
    var secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    if ('IntersectionObserver' in window && secs.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
          }
        });
      }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
      secs.forEach(function (s) { io.observe(s); });
    }
    var toggle = $('#navToggle'), menu = $('#mobileMenu');
    function closeMenu() {
      if (!menu || menu.hidden) return;
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '打开菜单');
    }
    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var willOpen = menu.hidden;
        menu.hidden = !willOpen;
        toggle.setAttribute('aria-expanded', String(willOpen));
        toggle.setAttribute('aria-label', willOpen ? '关闭菜单' : '打开菜单');
      });
      $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
      window.addEventListener('resize', function () { if (window.innerWidth > 960) closeMenu(); });
    }
    var hero = $('.hero'), deck = $('#heroDeck');
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 16);
        if (deck && hero && !(reduced && reduced.matches)) {
          var h = Math.max(hero.offsetHeight, 1);
          var p = Math.min(1, Math.max(0, window.scrollY / h));
          deck.style.setProperty('--sy', p.toFixed(3));
        }
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (hero && deck && !(reduced && reduced.matches)) {
      hero.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = hero.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width) * 2 - 1;
        var y = ((e.clientY - r.top) / r.height) * 2 - 1;
        deck.style.setProperty('--mx', Math.max(-1, Math.min(1, x)).toFixed(3));
        deck.style.setProperty('--my', Math.max(-1, Math.min(1, y)).toFixed(3));
      });
      hero.addEventListener('pointerleave', function () {
        deck.style.setProperty('--mx', '0');
        deck.style.setProperty('--my', '0');
      });
    }
  }

  function initFrame() {
    var frame = $('#tool-frame');
    if (!frame) return;
    function fit() {
      try {
        var d = frame.contentDocument;
        if (!d || !d.body) return;
        var h = Math.max(d.documentElement.scrollHeight, d.body.scrollHeight);
        if (h > 240) frame.style.height = (h + 2) + 'px';
      } catch (e) { /* file:// or cross-origin fallback height */ }
    }
    frame.addEventListener('load', function () {
      fit();
      try { if ('ResizeObserver' in window && frame.contentDocument && frame.contentDocument.body) new ResizeObserver(fit).observe(frame.contentDocument.body); } catch (e) {}
    });
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
  }

  /* ---------- GitHub 仓库列表 ---------- */
  var repoState = { filter: 'all', query: '', sort: 'score' };
  var repoTotal = 0;
  function renderRepos() {
    var list = $('#repoList'), repos = DATA.repos || [];
    if (!list || !repos.length) return;
    repoTotal = repos.length;
    list.innerHTML = repos.map(function (r) {
      var stCls = r.status === '实测通过' ? 'st-ok' : r.status === '受限' ? 'st-lim' : 'st-read';
      var search = [r.name, r.mech, r.borrow, r.where, r.ev, r.ctrl, r.lic, r.status, r.cmd].join(' ').toLowerCase();
      var bar = '<span class="score-bar" aria-hidden="true"><i class="sb1" style="flex:' + r.fit + ' 0 0"></i><i class="sb2" style="flex:' + r.deliv + ' 0 0"></i><i class="sb3" style="flex:' + r.verif + ' 0 0"></i><i class="sb4" style="flex:' + r.maint + ' 0 0"></i></span>';
      return '<details class="repo-item" data-status="' + esc(r.status) + '" data-search="' + esc(search) + '" data-score="' + r.score + '" data-stars="' + r.stars + '">' +
        '<summary>' +
          '<span class="repo-rank">' + String(r.rank).padStart(2, '0') + '</span>' +
          '<span class="repo-main"><span class="repo-name">' + esc(r.name) + '</span><span class="repo-mech">' + esc(r.mech) + '</span></span>' +
          '<span class="repo-stat"><span class="repo-score">' + r.score + '</span><span class="repo-sub">★ ' + Number(r.stars).toLocaleString('en-US') + ' · <span class="st ' + stCls + '">' + esc(r.status) + '</span></span></span>' +
          bar +
        '</summary>' +
        '<div class="repo-body"><dl>' +
          '<dt>借用</dt><dd>' + esc(r.borrow) + '</dd>' +
          '<dt>用在</dt><dd>' + esc(r.where) + '</dd>' +
          '<dt>证据</dt><dd>' + esc(r.ev) + '</dd>' +
          '<dt>注意</dt><dd>' + esc(r.ctrl) + '</dd>' +
        '</dl><code>' + esc(r.cmd) + '</code>' +
        '<a class="repo-link" href="' + esc(r.url) + '" target="_blank" rel="noopener">打开仓库 ↗</a>' +
        '<span class="repo-meta-inline"> ' + esc(r.sha) + ' · ' + esc(r.date) + ' · ' + esc(r.lic) + '</span>' +
        '</div></details>';
    }).join('');
    applyRepoView();
  }
  function applyRepoView() {
    var list = $('#repoList');
    if (!list) return;
    var items = $$('.repo-item', list);
    var sorted = items.slice().sort(function (a, b) {
      return repoState.sort === 'stars' ? (+b.dataset.stars - +a.dataset.stars) : (+b.dataset.score - +a.dataset.score);
    });
    sorted.forEach(function (el) { list.appendChild(el); });
    var shown = 0;
    sorted.forEach(function (el) {
      var ok = (repoState.filter === 'all' || el.dataset.status === repoState.filter) && (!repoState.query || el.dataset.search.indexOf(repoState.query) >= 0);
      el.hidden = !ok;
      if (ok) shown++;
    });
    var empty = $('.repo-empty', list);
    if (!shown) {
      if (!empty) { empty = document.createElement('p'); empty.className = 'repo-empty'; empty.textContent = '没有匹配的仓库。清空搜索或切回“全部”。'; list.appendChild(empty); }
    } else if (empty) empty.remove();
    var count = $('#repoCount');
    if (count) count.textContent = '显示 ' + shown + ' / ' + repoTotal + ' 个仓库';
  }
  function initRepos() {
    var chips = $$('#repoFilters .chip');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        repoState.filter = chip.getAttribute('data-filter');
        chips.forEach(function (c) { var on = c === chip; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', String(on)); });
        applyRepoView();
      });
    });
    var search = $('#repoSearch');
    if (search) search.addEventListener('input', function () { repoState.query = search.value.trim().toLowerCase(); applyRepoView(); });
    var sort = $('#repoSort');
    if (sort) sort.addEventListener('change', function () { repoState.sort = sort.value; applyRepoView(); });
  }

  /* ---------- 首轮失败 / 50 个参照 / 完整档案 ---------- */
  function renderFirst() {
    var box = $('#firstList'), items = DATA.first || [];
    if (!box || !items.length) return;
    box.innerHTML = items.map(function (f) {
      return '<div class="finding"><div><h4>' + esc(f.test) + '</h4><span class="f-type">' + esc(f.type) + '</span></div>' +
        '<dl><dt>首轮发现</dt><dd>' + esc(f.first) + '</dd><dt>原因</dt><dd>' + esc(f.cause) + '</dd><dt>处理</dt><dd>' + esc(f.fix) + '</dd></dl></div>';
    }).join('');
  }
  function renderRefs() {
    var wrap = $('#refsList'), refs = (DATA.refs && DATA.refs.repos) || [];
    if (!wrap || !refs.length) return;
    var groups = {}, order = [];
    refs.forEach(function (r) { if (!groups[r.category]) { groups[r.category] = []; order.push(r.category); } groups[r.category].push(r); });
    wrap.innerHTML = order.map(function (cat) {
      var arr = groups[cat];
      return '<div class="refs-group"><h4>' + esc(cat) + ' · ' + arr.length + '</h4><ol class="refs-list">' + arr.map(function (r) {
        return '<li><span class="rrank">' + String(r.rank).padStart(2, '0') + '</span><a href="' + esc(r.url) + '" target="_blank" rel="noopener" title="' + esc(r.name) + '">' + esc(r.name) + '</a><span class="rstars">★ ' + Number(r.stars).toLocaleString('en-US') + '</span></li>';
      }).join('') + '</ol></div>';
    }).join('');
  }
  function renderArchive() {
    var box = $('#archiveList'), items = DATA.appendix || [];
    if (!box || !items.length) return;
    box.innerHTML = items.map(function (a) {
      return '<details class="archive-item"><summary><span class="archive-no">' + esc(a.no) + '</span><span><span class="archive-title">' + esc(a.title) + '</span><span class="archive-sub">' + esc(a.summary) + '</span></span></summary><div class="archive-body">' + a.html + '</div></details>';
    }).join('');
  }

  /* ---------- init ---------- */
  function init() {
    if (C) {
      $$('[data-ratio-set]').forEach(function (b) { b.addEventListener('click', function () { setRatio(b.getAttribute('data-ratio-set')); }); });
      var ag = $('#anatomyGrid'), ab = $('#anatomyBaseline');
      if (ag) ag.addEventListener('change', renderAnatomy);
      if (ab) ab.addEventListener('change', renderAnatomy);
    }
    renderRepos();
    initRepos();
    renderFirst();
    renderRefs();
    renderArchive();
    initDialog();
    if (C) setRatio('16:9', true); else renderAnatomy();
    initReveal();
    initNav();
    initFrame();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
