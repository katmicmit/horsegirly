// New Year on Quarterish: a border of space-age stars around The Big Reads of 2026, a button that sets how lively they are, and at midnight in New York
// a greeting with fireworks, once per visit. The party ends for good at midnight in New York as January 1 turns to January 2, on open pages too (Kate). To remove it all, delete names/newyear.js and run off.py on the design file.
(function () {
  var start = window.NY_AT || Date.UTC(2027, 0, 1, 5), end = start + 864e5, root = document.documentElement, due = false, timer, party = 0;
  var GOLD = ['#E3B23C', '#D9A531', '#C98F1F'], SLATE = '#2F5661', PALE = '#8FB3BA';
  function keep(k, v) { try { if (v !== undefined) sessionStorage.setItem(k, v); return sessionStorage.getItem(k); } catch (e) { return null; } }
  // The show plays once a visit: SHOW seconds after the stars first come into view, everything fades so people can read. Tapping the button gives it a fresh SHOW seconds.
  // Later pages in the same visit open without it, in their everyday spacing.
  var SHOW = 10, over = !!keep('ny-seen'), bye;
  if (over || Date.now() >= end) { root.setAttribute('data-nyoff', ''); return; }
  function curtain() {
    clearTimeout(bye);
    bye = setTimeout(goodnight, SHOW * 1000);
  }
  function goodnight() {
    keep('ny-seen', '1'); over = true; root.setAttribute('data-nyfade', '');
    document.querySelectorAll('.nyconfetti').forEach(function (c) { c.remove(); });
  }
  // 0 Designated Driver (still), 1 First Drink, 2 Second Drink, 3 Midnight Toast.
  var drink = keep('ny-drink');
  drink = /^[0-3]$/.test(drink) ? +drink : window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1;
  root.setAttribute('data-drink', drink);
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.nydrink')) return;
    root.setAttribute('data-drink', drink = (drink + 1) % 4);
    keep('ny-drink', drink); party = 0; dirty = true; curtain();
    if (drink === 3) fireworks();
    if (drink === 0) document.querySelectorAll('.nyconfetti').forEach(function (c) { c.remove(); });
  });

  // ---- shapes, all drawn around 0,0 ----
  function spikes(g, n, r, inner, other) {
    g.beginPath();
    for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n - Math.PI / 2, d = i % 2 ? inner : i % 4 && other ? other : r; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); }
    g.closePath(); g.fill();
  }
  function shape(g, kind, r, color, second) {
    g.fillStyle = g.strokeStyle = color;
    if (kind === 'dot') { g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); }
    else if (kind === 'four') spikes(g, 4, r, r * .17);
    else if (kind === 'eight') spikes(g, 8, r, r * .17, r * .55);
    else if (kind === 'six') spikes(g, 6, r, r * .2);
    else { // 'atom': thin rays with a ball at the end of every other one
      var big = r > 40, n = big ? 32 : r > 12 ? 16 : 12; g.lineWidth = big ? 2.5 : Math.max(1, r * .085); g.lineCap = 'round';
      for (var i = 0; i < n; i++) {
        var a = i * 6.2832 / n, long = i % 2 === 0, R = long ? r * .8 : r * .6, c = Math.cos(a), s = Math.sin(a);
        g.strokeStyle = g.fillStyle = long ? color : second;
        g.beginPath(); g.moveTo(c * r * .24, s * r * .24); g.lineTo(c * R, s * R); g.stroke();
        if (long) { g.beginPath(); g.arc(c * r * .92, s * r * .92, big ? 5 : Math.max(.9, r * .08), 0, 7); g.fill(); }
      }
      if (!big) { g.fillStyle = color; spikes(g, 4, r * .3, r * .1); }
    }
  }

  // ---- the border ----
  var sky, stars = [], dirty = true, size = '', lastDraw = 0, clock = 0;
  function scatter(w, h, holes, over, low) { // over: how far outside the section the side stars sit, in the page margins. low: where the photo credit is, so the top stars pass small beneath it (HorseGirly)
    var seed = 2027, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    var phone = w < 640, out = [], corner = Math.min(19, over);
    function add(x, y, r, room, big) {
      var c = rnd(), color = c < .64 ? GOLD[Math.floor(rnd() * 3)] : c < .86 ? SLATE : PALE, k = rnd();
      var kind = big || r > 10 ? (big || k < .5 ? 'atom' : k < .75 ? 'eight' : 'four') : r > 5 ? (k < .4 ? 'four' : k < .7 ? 'eight' : k < .85 ? 'six' : 'atom') : r > 2.6 ? 'four' : 'dot';
      if (big || kind === 'atom') color = big ? GOLD[1] : c < .75 ? color : GOLD[0];
      var s = { x: x, y: y, r: r, room: room, kind: kind, color: color, second: color === SLATE ? GOLD[0] : SLATE, p: rnd(), q: rnd(), tilt: kind === 'atom' ? rnd() * .5 : rnd() * .3 - .15 };
      if (!holes.some(function (b) { return x + r > b[0] && x - r < b[2] && y + r > b[1] && y - r < b[3]; })) out.push(s);
    }
    function side(len, half, put) {
      var at = corner + 3, was = 9, run = [], max = Math.min(16, half - 1);
      while (true) {
        var k = rnd(), r = k < .4 && was < 11 ? max * (.74 + rnd() * .26) : k < .68 ? max * (.4 + rnd() * .28) : 2 + rnd() * 3, step = r + 1 + rnd() * 3.5;
        if (at + step + r > len - corner - 2) break;
        at += step; run.push([at, r]); at += r; was = r;
      }
      var grow = (len - 2 * corner - 6) / Math.max(1, at - corner - 3);
      run.forEach(function (s) {
        var along = corner + 3 + (s[0] - corner - 3) * grow, off = (rnd() * 2 - 1) * (half - s[1]) * .85;
        put(along, off, s[1], half - Math.abs(off));
        if (s[1] < 7 && half > 12) { var t = 1.3 + rnd() * 2.2; put(along + rnd() * 6 - 3, off > 0 ? off - s[1] - t - 4 - rnd() * 4 : off + s[1] + t + 4 + rnd() * 4, t, half - 6); }
      });
    }
    var hx = 13, hy = Math.min(19, over - 1);
    side(w, hx, function (a, o, r, m) { if (low && a > low[0] && a < low[1]) add(a, 8, Math.min(r, 2.6), 3); else add(a, o, r, m); });
    side(w, hx, function (a, o, r, m) { add(a, h + o, r, m); });
    side(h, hy, function (a, o, r, m) { add(o, a, r, m); });
    side(h, hy, function (a, o, r, m) { add(w + o, a, r, m); });
    [[0, 0], [w, 0], [0, h], [w, h]].forEach(function (c) { add(c[0], c[1], corner, 20, true); });
    return out;
  }
  function paint(now) {
    if (over) return setTimeout(function () { sky = null; stars = []; }, 2000);
    requestAnimationFrame(paint);
    if (!sky || !sky.isConnected) { sky = document.querySelector('.nystars'); dirty = true; if (!sky) return; }
    if (document.hidden || now - lastDraw < 30) return;
    var level = drink && now < party ? 3 : drink;
    if (!level && bye && !dirty && sky.offsetWidth + 'x' + sky.offsetHeight === size) return;
    var box = sky.getBoundingClientRect();
    if (!box.width || ((box.bottom < 0 || box.top > innerHeight) && !dirty)) { lastDraw = now; return; }
    if (!bye && box.top < innerHeight - 60) curtain();
    var ix = -sky.offsetLeft / 2, g = sky.getContext('2d'), d = Math.min(2, window.devicePixelRatio || 1), is = sky.offsetWidth + 'x' + sky.offsetHeight;
    if (dirty || is !== size) {
      size = is; dirty = false; sky.width = box.width * d; sky.height = box.height * d;
      var holes = [];
      sky.parentNode.querySelectorAll('.nydrink, .nygreet').forEach(function (e) { var b = e.getBoundingClientRect(); if (b.width) holes.push([b.left - box.left - ix - 8, b.top - box.top - 24, b.right - box.left - ix + 8, b.bottom - box.top - 16]); });
      var s = document.querySelector('#dc-root .qfind .seekin'), b = s && s.getBoundingClientRect();
      if (b && b.width) holes.push([b.left - box.left - ix - 3, b.top - box.top - 23, b.right - box.left - ix + 3, b.bottom - box.top - 17]);
      var credit = sky.parentNode.className === 'nyhero' && document.querySelector('#dc-root .credit'), low = null;
      if (credit) { var span = document.createRange(); span.selectNodeContents(credit); b = span.getBoundingClientRect(); if (b.width) low = [b.left - box.left - ix - 16, b.right - box.left - ix + 8]; }
      stars = scatter(box.width - 2 * ix, box.height - 40, holes, ix, low);
    }
    clock += Math.min(.1, (now - lastDraw) / 1000) * [0, 1, 1.75, 2.6][level]; lastDraw = now;
    g.setTransform(d, 0, 0, d, ix * d, 20 * d); g.clearRect(-ix, -20, box.width, box.height);
    var depth = [0, .3, .45, .6][level], every = [1, 5.2, 4.6, 4][level];
    stars.forEach(function (s) {
      var k = 1, turn = s.tilt, flash = 0;
      if (level) {
        k = 1 - depth * (.5 + .5 * Math.sin(clock * (1.5 + s.q) + s.p * 6.28));
        if (s.kind === 'atom') turn += clock * (s.q - .5) * .7;
        // Now and then each star catches the light: a quick bright flash, at its own moment.
        var f = ((clock / every + s.p * 7.3 + s.q) % 1) * every / .8;
        if (s.r > 3 && f < 1 && s.color !== PALE) flash = Math.sin(f * Math.PI);
        k = Math.max(k, flash) * (1 + flash * .25);
      }
      g.save(); g.translate(s.x, s.y); g.rotate(turn); var r = Math.min(s.r * k, s.room + 1);
      shape(g, s.kind, Math.max(.6, r), s.color, s.second); g.restore();
      if (flash > .05) {
        g.save(); g.translate(s.x, s.y); g.rotate(.2 - flash * .2); g.globalAlpha = Math.min(1, flash * 1.4);
        var R = Math.min(s.room + 2, 7 + s.r * 1.25) * flash;
        g.fillStyle = '#F2A900'; spikes(g, 4, R, R * .16); g.fillStyle = '#FFD84A'; spikes(g, 4, R * .72, R * .15); g.fillStyle = '#FFFFFF'; spikes(g, 4, R * .36, R * .1); g.restore();
      }
    });
  }
  requestAnimationFrame(paint);
  addEventListener('resize', function () { dirty = true; });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { dirty = true; });

  // ---- midnight ----
  function check() {
    clearTimeout(timer);
    if (over) return;
    if (Date.now() >= end) return goodnight();
    var now = Date.now(), on = now >= start && now < end;
    if (on !== root.hasAttribute('data-ny')) { root.toggleAttribute('data-ny', on); dirty = true; }
    if (on && !keep('ny27')) { keep('ny27', '1'); due = true; }
    if (due && on && !document.hidden) { due = false; setTimeout(function () { if (drink) fireworks(); }, 500); }
    if (now < end) timer = setTimeout(check, Math.min(20000, Math.max(50, (now < start ? start : end) - now)));
  }
  function fireworks() {
    if (over) return;
    if (document.querySelector('.nyconfetti')) return;
    var c = document.createElement('canvas'), g = c.getContext('2d'), w = innerWidth, h = innerHeight, d = Math.min(2, window.devicePixelRatio || 1), bits = [], began, last, phone = w < 640;
    var colors = GOLD.concat([SLATE, PALE, '#F2CC72', '#FFC928']);
    c.width = w * d; c.height = h * d; c.setAttribute('aria-hidden', 'true'); c.className = 'nyconfetti';
    c.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:60';
    g.scale(d, d); document.body.appendChild(c);
    party = performance.now() + 7000;
    // Big starbursts, one after another, whose pieces drift down as confetti.
    var shells = [[.5, .26, 0, 1.3], [.16, .36, .45, 1], [.84, .32, .9, 1], [.33, .18, 1.35, .9], [.68, .2, 1.8, .9], [.5, .36, 2.3, 1.4]];
    shells.forEach(function (b) {
      for (var i = 0, n = (phone ? 50 : 120) * b[3]; i < n; i++) {
        var a = Math.random() * 6.283, v = (phone ? 420 : 820) * b[3] * Math.sqrt(Math.random());
        bits.push({ x: w * b[0], y: h * b[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v, at: b[2], turn: Math.random() * 6.283, spin: Math.random() * 12 - 6, size: (phone ? 4 : 5) + Math.random() * (phone ? 6 : 9), color: colors[i % colors.length], star: i % 3 === 0 });
      }
    });
    function draw(t) {
      if (began === undefined) began = last = t;
      var s = (t - began) / 1000, dt = Math.min(.05, (t - last) / 1000); last = t;
      if (s > 6.2 || !c.isConnected) return c.remove();
      g.clearRect(0, 0, w, h); g.globalAlpha = 1;
      shells.forEach(function (b) {
        var f = (s - b[2]) / .9; if (f < 0 || f > 1) return;
        g.save(); g.translate(w * b[0], h * b[1]); g.rotate(f * .3); g.globalAlpha = 1 - f * f;
        shape(g, 'atom', (phone ? 120 : 230) * b[3] * (1 - Math.pow(1 - f, 3)), '#E3A81E', SLATE); g.restore();
      });
      var drag = Math.pow(.12, dt);
      bits.forEach(function (b) {
        if (s < b.at) return;
        b.vx *= drag; b.vy = b.vy * drag + 230 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.turn += b.spin * dt;
        g.save(); g.translate(b.x, b.y); g.rotate(b.turn); g.globalAlpha = s > 4.8 ? Math.max(0, (6.2 - s) / 1.4) : 1; g.fillStyle = b.color;
        if (b.star) spikes(g, 4, b.size, b.size * .26); else g.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2);
        g.restore();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
  if (window.NY_AT) window.nyAgain = function () { start = Date.now() + 3000; end = start + 864e5; try { sessionStorage.removeItem('ny27'); } catch (e) {} due = false; check(); };
  document.addEventListener('visibilitychange', check);
  check();
})();
