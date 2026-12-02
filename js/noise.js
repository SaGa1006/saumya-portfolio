// Noise case studies: reveal on scroll, and the swipeable watch ("wrist") demo.
(function () {
  var rv = document.querySelectorAll('.nz .rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('is-in'); });

  // wrist demo: each .nz-scr has data-id and data-left/right/up/down naming its neighbours (swipe direction = where you go)
  document.querySelectorAll('.nz-wrist').forEach(function (w) {
    var scr = {}, order = [];
    w.querySelectorAll('.nz-scr').forEach(function (s) { scr[s.dataset.id] = s; order.push(s.dataset.id); });
    var cur = w.dataset.start || order[0];
    var now = w.querySelector('.nz-now'), nowp = w.querySelector('.nz-now-p'), dots = w.querySelector('.nz-dots');
    if (dots) order.forEach(function () { dots.appendChild(document.createElement('i')); });
    var pad = w.querySelectorAll('[data-go]');
    function show(id, dir) {
      if (!scr[id]) return;
      var old = scr[cur];
      if (old && old !== scr[id]) { old.hidden = true; old.className = 'nz-scr' + (old.classList.contains('nz-scroll') ? ' nz-scroll' : '') + ({ left: ' out-l', right: ' out-r', up: ' out-d', down: ' out-u' }[dir] || ''); }
      cur = id; var s = scr[id]; s.hidden = false; s.classList.remove('out-l', 'out-r', 'out-u', 'out-d'); s.scrollTop = 0;
      if (now) now.textContent = s.dataset.name || '';
      if (nowp) nowp.textContent = s.dataset.note || '';
      if (dots) dots.querySelectorAll('i').forEach(function (d, i) { d.classList.toggle('on', order[i] === id); });
      pad.forEach(function (b) { var g = b.dataset.go; b.disabled = g === 'home' ? id === (w.dataset.start || order[0]) : !s.dataset[g]; });
    }
    function go(dir) { if (dir === 'home') return show(w.dataset.start || order[0], 'up'); var n = scr[cur].dataset[dir]; if (n) show(n, dir); }
    pad.forEach(function (b) { b.addEventListener('click', function () { go(b.dataset.go); }); });
    var face = w.querySelector('.nz-watch');
    face.tabIndex = 0;
    face.addEventListener('keydown', function (e) { var k = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Escape: 'home' }[e.key]; if (k) { e.preventDefault(); go(k); } });
    // drag/swipe: content follows the finger, so dragging left reveals what is on the right
    var sx, sy;
    face.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    face.addEventListener('pointerup', function (e) {
      if (sx == null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;
      var s = scr[cur];
      if (Math.abs(dy) > Math.abs(dx) && s.classList.contains('nz-scroll')) { var atTop = s.scrollTop <= 0, atEnd = s.scrollTop + s.clientHeight >= s.scrollHeight - 2; if ((dy < 0 && !atEnd) || (dy > 0 && !atTop)) { s.scrollBy({ top: -dy * 2, behavior: 'smooth' }); return; } }
      go(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'right' : 'left') : (dy < 0 ? 'down' : 'up'));
    });
    Object.keys(scr).forEach(function (k) { if (k !== cur) scr[k].hidden = true; });
    show(cur);
  });
})();
// app icons: before / after home screen
(function () {
  var home = document.querySelector('.nz-home'); if (!home) return;
  document.querySelectorAll('[data-home]').forEach(function (b, _, all) {
    b.addEventListener('click', function () { home.dataset.state = b.dataset.home; all.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); });
  });
})();
// tabs (super notifications categories, eSIM paths, Noise AI questions)
(function () {
  // tabs: [data-tabs] holds buttons [data-tab] and panels [data-panel]
  document.querySelectorAll('[data-tabs]').forEach(function (g) {
    var bs = g.querySelectorAll('[data-tab]'), ps = g.querySelectorAll('[data-panel]');
    function pick(b, focus) {
      bs.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
      ps.forEach(function (p) { p.hidden = p.dataset.panel !== b.dataset.tab; });
      if (focus) b.focus();
    }
    bs.forEach(function (b, i) {
      b.addEventListener('click', function () { pick(b); });
      b.addEventListener('keydown', function (e) {
        var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
        e.preventDefault(); pick(bs[(i + d + bs.length) % bs.length], true);
      });
    });
  });
})();

// hide the "Scroll" hint on a phone once its screen has been scrolled
(function () {
  document.querySelectorAll(".nz-tall, .nz-wscroll").forEach(function (el) {
    el.addEventListener("scroll", function () { if (el.scrollTop > 24) el.parentElement.classList.add("is-scrolled"); }, { passive: true });
  });
})();
