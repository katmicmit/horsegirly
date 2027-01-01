// Quarterish's menu: the small lists under each word. build.py puts this in every Quarterish page. HorseGirly doesn't use it.
(function () {
  var timer, hovered = '', later = function (f, ms) { clearTimeout(timer); timer = setTimeout(f, ms); };
  var all = function (s) { return [].slice.call(document.querySelectorAll('.qpage ' + s)); };
  var near = function (e, s) { return e && e.closest ? e.closest(s) : null; };
  var panel = function (id) { return document.querySelector('.qpage #sub-' + id); };
  function shut() { clearTimeout(timer); hovered = ''; all('.mpanel').forEach(function (p) { p.hidden = true; }); all('.mchev').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  function opened() { return all('.mpanel').filter(function (p) { return !p.hidden; })[0]; }
  function open(mi) {
    var id = mi.getAttribute('data-m'), p = panel(id); if (!p) return;
    shut(); p.hidden = false;
    // The options sit exactly under their own word, and move left only if they would pass the page's right edge.
    var bar = p.parentElement.getBoundingClientRect(), word = mi.querySelector('.mname').getBoundingClientRect(), row = mi.closest('.menurow').getBoundingClientRect();
    p.style.left = Math.max(4, Math.min(word.left - 13, row.right - p.offsetWidth)) - bar.left + 'px';
    mi.querySelector('.mchev').setAttribute('aria-expanded', 'true');
  }
  // The search box closes when someone picks anything else in the menu row. Elsewhere on the page, and Escape, the page itself does it.
  function searchShut() { var s = document.querySelector('.qpage #search-panel') && document.getElementById('menu-search'); if (s) s.click(); return !!s; }
  // Someone moving around by keyboard gets a dark line under the search words.
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab' || ((e.key === 'Enter' || e.key === ' ') && !near(e.target, 'input'))) document.documentElement.setAttribute('data-keys', ''); }, true);
  document.addEventListener('pointerdown', function () { document.documentElement.removeAttribute('data-keys'); }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !near(e.target, '.qpage .bar') && searchShut()) document.getElementById('menu-search').focus(); });
  document.addEventListener('click', function (e) {
    if (near(e.target, '.qpage .bar') && !near(e.target, '#search-panel') && !near(e.target, '#menu-search')) searchShut();
    var b = near(e.target, '.qpage .mchev');
    if (b) {
      var mi = b.closest('.mi'), id = mi.getAttribute('data-m'), close = b.getAttribute('aria-expanded') === 'true' && hovered !== id;
      shut(); if (close) return;
      open(mi);
      // Pressing Enter or Space on the arrow goes on to the first choice.
      if (!e.detail) panel(id).querySelector('a').focus();
    } else if (!near(e.target, '.qpage .mpanel') || near(e.target, 'a')) shut();
  });
  if (matchMedia('(hover:hover)').matches) document.addEventListener('mouseover', function (e) {
    var mi = near(e.target, '.qpage .mi'), now = opened();
    if (mi) {
      if (mi.contains(e.relatedTarget) || document.getElementById('search-panel')) return;
      if (now && now.id === 'sub-' + mi.getAttribute('data-m')) return clearTimeout(timer);
      later(function () { open(mi); hovered = mi.getAttribute('data-m'); }, now ? 120 : 40);
    } else if (near(e.target, '.qpage .mpanel')) clearTimeout(timer);
    else if (!near(e.target, '.qpage .bar')) { if (now) { if (!near(e.relatedTarget, '.qpage .bar')) return; later(shut, 300); } else clearTimeout(timer); }
  });
  document.addEventListener('scroll', function (e) { if (e.target.classList && e.target.classList.contains('strip')) shut(); }, true);
  document.addEventListener('focusout', function (e) { var bar = near(e.target, '.qpage .bar'); if (bar && e.relatedTarget && !bar.contains(e.relatedTarget)) shut(); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var b = document.querySelector('.qpage .mchev[aria-expanded=true]'); if (b) { shut(); b.focus(); } });
})();
