// The New Year moment on Quarterish: at midnight in New York the greeting appears on the Big Reads border and confetti plays once per visit.
// It clears itself a day later. To remove it, delete names/newyear.js and run off.py on the design file.
(function () {
  var start = window.NY_AT || Date.UTC(2027, 0, 1, 5), end = start + 864e5, root = document.documentElement, due = false, timer;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  function seen(set) { try { if (set) sessionStorage.setItem('ny27', '1'); return sessionStorage.getItem('ny27'); } catch (e) { return ''; } }
  function check() {
    clearTimeout(timer);
    var now = Date.now(), on = now >= start && now < end;
    root.toggleAttribute('data-ny', on);
    if (on && !seen()) { seen(true); due = true; }
    if (due && on && !document.hidden) { due = false; if (!still.matches) setTimeout(confetti, 500); }
    if (now < end) timer = setTimeout(check, Math.min(20000, Math.max(50, (now < start ? start : end) - now)));
  }
  function confetti() {
    var c = document.createElement('canvas'), g = c.getContext('2d'), w = innerWidth, h = innerHeight, d = Math.min(2, window.devicePixelRatio || 1), bits = [], began, last;
    var colors = ['#E3B23C', '#D9A531', '#2F5661', '#8FB3BA', '#F2CC72'];
    c.width = w * d; c.height = h * d; c.setAttribute('aria-hidden', 'true'); c.className = 'nyconfetti';
    c.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:60';
    g.scale(d, d); document.body.appendChild(c);
    // Three fireworks, one after the other, whose pieces then drift down.
    [[.2, .34, 0], [.8, .3, .45], [.5, .24, .95]].forEach(function (b) {
      for (var i = 0, n = w < 640 ? 45 : 90; i < n; i++) {
        var a = Math.random() * 6.283, v = (w < 640 ? 300 : 520) * Math.sqrt(Math.random());
        bits.push({ x: w * b[0], y: h * b[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v, at: b[2], turn: Math.random() * 6.283, spin: Math.random() * 10 - 5, size: 4 + Math.random() * 5, color: colors[i % 5], star: i % 4 === 0 });
      }
    });
    function draw(t) {
      if (began === undefined) began = last = t;
      var s = (t - began) / 1000, dt = Math.min(.05, (t - last) / 1000); last = t;
      g.clearRect(0, 0, w, h);
      if (s > 4.6) return c.remove();
      bits.forEach(function (b) {
        if (s < b.at) return;
        var drag = Math.pow(.14, dt);
        b.vx *= drag; b.vy = b.vy * drag + 190 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.turn += b.spin * dt;
        g.save(); g.translate(b.x, b.y); g.rotate(b.turn); g.globalAlpha = s > 3.4 ? Math.max(0, (4.6 - s) / 1.2) : 1; g.fillStyle = b.color;
        if (b.star) { g.beginPath(); for (var i = 0; i < 8; i++) { var r = i % 2 ? b.size * .28 : b.size; g.lineTo(Math.cos(i * .7854) * r, Math.sin(i * .7854) * r); } g.fill(); } else g.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2);
        g.restore();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
  if (window.NY_AT) window.nyAgain = function () { start = Date.now() + 3000; end = start + 864e5; try { sessionStorage.removeItem("ny27"); } catch (e) {} due = false; check(); };
  document.addEventListener('visibilitychange', check);
  check();
})();
