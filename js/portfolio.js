/* Portfolio layer: renders project cards, case studies, timeline, and navigation. */
(function () {
  var R = window.REA, U = R.utils, P = R.portfolio = {}, html = document.documentElement, calm = U.reducedMotion();
  var $ = U.$, $$ = U.$$, E = U.el, esc = U.escape, cfg = R.config, projects = R.projects, revealed = false;
  var rail, panels = [];

  var CHAPTERS = [
    { k: 'Education', t: 'Computer Science', art: 'code', d: 'I am a Computer Science student at BISU Candijay, continuing to build my knowledge through coursework and collaborative projects.' },
    { k: 'Research', t: 'Cacao pod severity study', art: 'cacao', d: 'I am part of a thesis team studying Black Pod Rot severity classification in cacao pods, with research documentation as part of my contribution.' },
    { k: 'Language', t: 'Gender-Neutral Language Recognizer', art: 'gnlr', d: 'I have been part of an academic group project exploring a tool for identifying gender-specific wording and suggesting neutral alternatives.' },
    { k: 'Coursework', t: 'Food Services and Hospitality', art: 'void', d: 'A class website project focused on local food and hospitality services in Guindulman, where my recorded role is document analyst.' },
    { k: 'Growth', t: 'Learning through collaboration', art: 'cosmo', d: 'I value clear documentation, organized information, teamwork, and the process of learning new technical skills.' }
  ];

  function renderProjects() {
    rail = $('#rail'); if (!rail) return;
    projects.forEach(function (p) {
      var a = E('article', 'panel'); a.dataset.id = p.id; a.style.setProperty('--accent', p.accent);
      a.innerHTML =
        '<div class="panel-media" data-cursor="Open"><canvas width="640" height="480" aria-hidden="true"></canvas><span class="panel-idx mono">' + p.index + '</span><i class="spot" aria-hidden="true"></i></div>' +
        '<div class="panel-info"><p class="meta mono"><span class="dot"></span>' + esc(p.statusKind) + ': ' + esc(p.status) + '</p>' +
        '<h3 class="panel-title">' + esc(p.title) + '</h3><p class="panel-desc">' + esc(p.desc) + '</p>' +
        '<ul class="tags">' + p.tech.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<div class="panel-actions"><button type="button" class="cta open" data-magnet><span>Open project details</span><b aria-hidden="true">→</b></button>' +
        (p.repo ? '<a class="link" href="' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer">' + esc(p.repoLabel || 'View source') + ' ↗</a>' : '<span class="source-note mono">' + esc(p.repoLabel || 'No public link provided') + '</span>') +
        (p.demo ? '<a class="link" href="' + esc(p.demo) + '" target="_blank" rel="noopener noreferrer">Live demo ↗</a>' : '') + '</div></div>';
      rail.appendChild(a); panels.push(a);
      var media = $('.panel-media', a), cv = $('canvas', a);
      R.fx.preview(cv, p.id);
      $('.open', a).addEventListener('click', function () { P.openCase(p.id, { from: 'gallery', trigger: this }); });
      media.addEventListener('click', function (e) { P.openCase(p.id, { x: e.clientX, y: e.clientY, from: 'gallery', trigger: $('.open', a) }); });
    });
    var prev = $('#railPrev'), next = $('#railNext'), count = $('#railCount');
    function step(d) { var w = panels[0].getBoundingClientRect().width + 32; rail.scrollBy({ left: d * w, behavior: calm ? 'auto' : 'smooth' }); }
    if (prev && next) {
      prev.addEventListener('click', function () { step(-1); });
      next.addEventListener('click', function () { step(1); });
    }
    rail.addEventListener('keydown', function (e) { if (e.target !== rail) return; if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
    function update() {
      var rc = rail.getBoundingClientRect(), cx = rc.left + rc.width / 2, best = 0, bd = 1e9;
      panels.forEach(function (pn, i) {
        var r = pn.getBoundingClientRect(), o = U.clamp(((r.left + r.width / 2) - cx) / (rc.width * .65), -1, 1), d = Math.abs(o);
        pn.style.setProperty('--o', o.toFixed(3)); pn.style.setProperty('--a', d.toFixed(3)); if (d < bd) { bd = d; best = i; }
      });
      if (count) count.textContent = String(best + 1).padStart(2, '0') + ' / ' + String(panels.length).padStart(2, '0');
      if (prev && next) {
        prev.disabled = rail.scrollLeft < 8;
        next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8;
      }
    }
    var q = false; rail.addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(function () { q = false; update(); }); } }, { passive: true });
    addEventListener('resize', update); update();
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .25 }); panels.forEach(function (pn) { io.observe(pn); }); }
    else panels.forEach(function (pn) { pn.classList.add('in'); });
  }

  function renderTimeline() {
    var ol = $('#timeline'); if (!ol) return;
    CHAPTERS.forEach(function (c, i) {
      var li = E('li', 'story-card');
      li.innerHTML = '<span class="story-number mono">' + String(i + 1).padStart(2, '0') + ' · ' + esc(c.k) + '</span><h3>' + esc(c.t) + '</h3><p>' + esc(c.d) + '</p>';
      ol.appendChild(li);
    });
  }

  function renderToolkit() {
    var host = $('#toolkitGroups'); if (!host) return;
    R.toolkit.forEach(function (g) {
      var s = E('section', 'tk-group');
      s.innerHTML = '<h3>' + esc(g.name) + '</h3><ul class="chips">' + g.items.map(function (n) { return '<li><span class="chip">' + esc(n) + '</span></li>'; }).join('') + '</ul>';
      host.appendChild(s);
    });
  }

  function renderContact() {
    var host = $('#contactLinks'); if (!host || !cfg.email) return;
    if ($('[href^="mailto:"]', host)) return;
    var a = E('a', 'big-link', '<span>Email</span><b>' + esc(cfg.email) + ' ↗</b>');
    a.href = 'mailto:' + cfg.email; host.appendChild(a);
  }

  function bindReveals() {
    html.classList.add('rv');
    $$('.display').forEach(function (h) { var w = U.splitWords(h); w.forEach(function (s, i) { s.style.setProperty('--i', i); }); h.classList.add('split'); });
    $$('.statement').forEach(function (s) { U.splitWords(s); });
    var els = $$('[data-reveal],.display');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .2, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  function bindNav() {
    var links = $$('.top nav a, .foot nav a'), sections = $$('main > section[id]');
    links.forEach(function (a) { a.addEventListener('click', function () { var id = a.getAttribute('href'); if (id && id.charAt(0) === '#') { var t = $(id); if (t) { t.setAttribute('tabindex', '-1'); setTimeout(function () { t.focus({ preventScroll: true }); }, 400); } } }); });
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { $$('.top nav a').forEach(function (a) { var on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); } }); }, { rootMargin: '-45% 0px -50% 0px' }); sections.forEach(function (s) { io.observe(s); }); }
    var bar = $('.top'); addEventListener('scroll', function () { bar.classList.toggle('solid', scrollY > 40); }, { passive: true });
  }

  var caseEl, lastFocus, casePrev, curOpts;
  function caseData(id) {
    var p = projects.filter(function (x) { return x.id === id; })[0], idx = projects.indexOf(p);
    return p ? { p: p, idx: idx } : null;
  }

  function buildCase(id) {
    var d = caseData(id), src = d.p, i = d.idx, total = projects.length;
    var h = '<div class="case-top"><button type="button" class="case-close" id="caseClose" data-cursor="Close"><span aria-hidden="true">←</span><b id="caseBack"></b></button><p class="mono case-count">Project · ' + src.index + ' / ' + String(total).padStart(2, '0') + '</p></div>' +
      '<div class="case-grid"><header class="case-head"><h2 id="caseTitle" class="case-title">' + esc(src.title) + '</h2>' +
      '<p class="chip-row"><span class="chip-static strong">' + esc(src.statusKind) + ': ' + esc(src.status) + '</span></p>' +
      '<p class="case-lead">' + esc(src.desc) + '</p></header>' +
      '<div class="case-media"><canvas id="caseCanvas" width="960" height="720" aria-hidden="true"></canvas></div></div>' +
      '<div class="case-cols">' +
      (src.problem ? '<section><h3 class="mono">The context</h3><p>' + esc(src.problem) + '</p></section>' : '') +
      '<section><h3 class="mono">Purpose</h3><p>' + esc(src.purpose) + '</p></section>' +
      '<section><h3 class="mono">Project details</h3><ul class="bul">' + src.build.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></section>' +
      '<section><h3 class="mono">Project tools and focus</h3><ul class="tags">' + src.tech.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section>' +
      '<section><h3 class="mono">Current status</h3><p>' + esc(src.current) + '</p></section>' +
      '<section><h3 class="mono">Links</h3><p class="links"><span class="chip-static">' + esc(src.repoLabel || 'No public link provided') + '</span></p></section></div>';
    h += '<section class="shots"><h3 class="mono">Screenshots</h3><p class="muted">No project screenshots are included here yet. The artwork above is illustrative, not an application screenshot.</p></section>';
    var pv = projects[(i + total - 1) % total], nx = projects[(i + 1) % total];
    h += '<nav class="case-nav" aria-label="Other projects"><button type="button" data-go="' + pv.id + '"><small class="mono">Previous</small><span>' + esc(pv.title) + '</span></button><button type="button" data-go="' + nx.id + '"><small class="mono">Next</small><span>' + esc(nx.title) + '</span></button></nav>';
    return h;
  }

  function wireCase(id) {
    var inner = $('.case-inner', caseEl); inner.innerHTML = buildCase(id);
    $('#caseBack').textContent = 'Back to projects';
    $('#caseClose').addEventListener('click', P.closeCase);
    $$('[data-go]', inner).forEach(function (b) { b.addEventListener('click', function () { var go = b.dataset.go; R.fx.unpreview(casePrev); wireCase(go); inner.scrollTop = 0; $('#caseClose').focus(); }); });
    var cv = $('#caseCanvas'), d = caseData(id); casePrev = R.fx.preview(cv, d.p.id);
  }

  P.openCase = function (id, opts) {
    if (!caseData(id)) return; curOpts = opts || {}; caseEl = $('#case'); lastFocus = document.activeElement;
    wireCase(id); caseEl.hidden = false; caseEl.classList.add('open'); html.classList.add('case-open'); $('.case-inner', caseEl).scrollTop = 0;
    var x = curOpts.x != null ? curOpts.x : innerWidth / 2, y = curOpts.y != null ? curOpts.y : innerHeight / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    if (!calm && caseEl.animate) caseEl.animate([{ clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)' }, { clipPath: 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)' }], { duration: 850, easing: 'cubic-bezier(.7,0,.15,1)' });
    caseEl._x = x; caseEl._y = y; setTimeout(function () { var b = $('#caseClose'); b && b.focus({ preventScroll: true }); }, calm ? 0 : 500);
  };

  P.closeCase = function () {
    if (!caseEl || !caseEl.classList.contains('open')) return;
    var x = caseEl._x, y = caseEl._y, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    function end() { caseEl.classList.remove('open'); caseEl.hidden = true; html.classList.remove('case-open'); R.fx.unpreview(casePrev); casePrev = null;
      var cb = curOpts.onClose; if (cb) cb(); else if (curOpts.trigger && document.contains(curOpts.trigger)) curOpts.trigger.focus({ preventScroll: true }); else if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true }); }
    if (!calm && caseEl.animate) { var a = caseEl.animate([{ clipPath: 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)' }, { clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)' }], { duration: 650, easing: 'cubic-bezier(.7,0,.15,1)', fill: 'forwards' }); a.onfinish = function () { a.cancel(); end(); }; } else end();
  };

  function bindCase() {
    caseEl = $('#case');
    addEventListener('keydown', function (e) {
      if (!caseEl.classList.contains('open')) return;
      if (e.key === 'Escape') { e.stopPropagation(); P.closeCase(); }
      if (e.key === 'Tab') { var f = $$('a[href],button:not([disabled])', caseEl).filter(function (n) { return n.offsetParent !== null; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    }, true);
  }

  P.reveal = function (opts) {
    if (revealed) return; revealed = true; opts = opts || {};
    html.classList.add('revealing');
    if (opts.instant || calm) { html.classList.add('revealed-instant'); html.classList.remove('intro-on'); return; }
    var ease = 'cubic-bezier(.16,.8,.2,1)';
    function an(el, keyframes, o) { return el && el.animate ? el.animate(keyframes, { fill: 'both', easing: ease, duration: o.d || 800, delay: o.delay || 0 }) : null; }
    $$('.mega .c').forEach(function (c, i) { an(c, [{ opacity: 0, transform: 'translate3d(0,.35em,-300px) rotateX(70deg) scale(1.2)', filter: 'blur(18px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { d: 1100, delay: 250 + i * 35 }); });
  };

  P.init = function () {
    var h1 = $('.mega');
    $$('.mega .line').forEach(function (l) { U.splitChars(l); l.removeAttribute('aria-label'); l.setAttribute('aria-hidden', 'true'); });
    if (h1) h1.setAttribute('aria-label', cfg.name || 'Chelsea Kate Casing');
    renderProjects(); renderTimeline(); renderToolkit(); renderContact(); bindReveals(); bindNav(); bindCase();
  };
})();
