// The garage door in front of the new website. It counts down, and at zero it opens by itself.
//   window.TORQ_OPEN   the moment it opens (milliseconds)
//   #backstage         skips the door, to look at the new site before it opens
//   #opening           shows the opening now, twelve seconds from the start
(() => {
  'use strict';
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches; let open = window.TORQ_OPEN; const DAY = 864e5, show = location.hash === '#opening'; if (show) open = Date.now() + 12000;
  if (!open || (Date.now() >= open && !show) || location.hash === '#backstage') { root.classList.remove('shut'); return; }
  root.classList.add('shut');
  const LAND = {w: [[33.387, 38.11], [38.443, 43.166], [45.111, 49.833], [50.167, 54.89], [56.834, 61.557], [61.89, 66.613]], l: [42.444, 46.222, 50, 53.778, 57.556], ly: 4.774}, PORT = {w: [[22.973, 30.809], [31.367, 39.202], [41.886, 49.721], [50.279, 58.114], [60.798, 68.633], [69.191, 77.027]], l: [37.12, 43.56, 50, 56.44, 62.88], ly: 11.825};
  const el = (c, p, t = 'div') => { const e = document.createElement(t); if (c) e.className = c; p.append(e); return e; }, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = t => 1 - (1 - t) ** 3, tall = () => innerWidth <= innerHeight;
  const gate = document.createElement('div'); gate.id = 'gate'; const st = el('stage', gate); el('pic closed', st); const inside = el('pic open', st), hole = el('hole', st), door = el('', hole, 'i'), spill = el('pic spill', st), weld = el('pic weld', st), feet = el('feet', st), f1 = el('', feet, 'i'), f2 = el('', feet, 'i');
  el('top', st).textContent = 'New website opens in'; const wins = [], lamps = [], dots = [], units = ['hours', 'minutes', 'seconds'].map(t => { const e = el('unit', st); e.textContent = t; return e; });
  for (let i = 0; i < 6; i++) { const w = el('win', st), c = el('', w, 'canvas'); wins.push({w, c, g: c.getContext('2d'), red: i > 3, a: 0, v: 0, to: 0, n: -1, word: ''}); }
  for (let i = 0; i < 2; i++) { const e = el('dots', st); el('', e, 'i'); el('', e, 'i'); dots.push(e); } for (let i = 0; i < 5; i++) lamps.push(el('lamp', st));
  const say = el('say', st), knock = el('knock', st, 'button'); knock.type = 'button'; knock.setAttribute('aria-label', 'Knock on the door');
  const cv = el('', gate, 'canvas'), g = cv.getContext('2d'), foot = el('foot', gate), white = el('white', gate);
  const when = new Date(open), date = when.toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'}), time = when.toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'});
  const p = el('', foot, 'p'); p.setAttribute('role', 'timer'); p.textContent = `Opens ${date} at ${time}`; const nav = el('', foot, 'nav'); for (const [t, h] of [['Phone app', 'app/'], ['Install or update', 'install/'], ['News', 'news/'], ['Discord', 'https://discord.gg/gwgTDgt5Qh']]) { const a = el('', nav, 'a'); a.textContent = t; a.href = h; if (h[0] === 'h') a.rel = 'noopener'; }
  document.body.prepend(gate);

  // ---- places that depend on the shape of the window
  let L = LAND, W = 0, H = 0, R = 1, box = {x: 0, y: 0, w: 1, h: 1};
  function place() {
    st.style.setProperty('--u', st.clientHeight / 100 + 'px'); L = tall() ? PORT : LAND; L.w.forEach(([a, b], i) => { wins[i].w.style.left = a + '%'; wins[i].w.style.width = b - a + '%'; }); units.forEach((u, i) => { u.style.left = L.w[i * 2][0] + '%'; u.style.width = L.w[i * 2 + 1][1] - L.w[i * 2][0] + '%'; }); dots.forEach((d, i) => { d.style.left = (L.w[i * 2 + 1][1] + L.w[i * 2 + 2][0]) / 2 + '%'; }); lamps.forEach((e, i) => { e.style.left = L.l[i] + '%'; e.style.top = L.ly + '%'; });
    wins.forEach(strip);
    R = Math.min(1.75, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * R; cv.height = H * R; const s = st.getBoundingClientRect(), k = knock.getBoundingClientRect(); box = {x: k.left, y: k.top, w: k.width, h: k.height, s: s.height};
  }
  // ---- the counter: six drums, each on its own spring. The digits are painted on a long strip, and the strip is wrapped around the drum row by row.
  const FACE = Math.PI / 3, OPEN = .72;                                            // how much of the turn one digit takes, how far you can see around the drum
  function strip(w) {
    const d = Math.min(3, Math.max(1.5, devicePixelRatio || 1)), cw = w.c.width = Math.max(8, Math.round(w.w.clientWidth * d)), ch = w.c.height = Math.max(8, Math.round(w.w.clientHeight * d)), r = ch / 2 / Math.sin(OPEN), fh = Math.round(r * FACE), s = w.s || (w.s = document.createElement('canvas')), g = (s.width = cw, s.height = fh * 12, s.getContext('2d'));
    for (let k = 0; k < 12; k++) { const y = k * fh, b = g.createLinearGradient(0, y, 0, y + fh), n = (k + 9) % 10, t = !n && w.word ? w.word : String(n); [[0, w.red ? '#a80c0c' : '#151519'], [.5, w.red ? '#dc1616' : '#212127'], [1, w.red ? '#a80c0c' : '#151519']].forEach(c => b.addColorStop(...c)); g.fillStyle = b; g.fillRect(0, y, cw, fh + 1); g.fillStyle = '#000'; g.fillRect(0, y - Math.ceil(d * .8), cw, Math.ceil(d * 1.6)); g.fillStyle = w.red ? '#fff' : '#f6f4ee'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; let z = fh * .98; const font = () => `800 ${z.toFixed(1)}px Saira, "Arial Black", sans-serif`; try { g.fontStretch = 'expanded'; } catch (e) {} g.font = font(); const wide = g.measureText('0').width; if (wide > cw * .74) { z *= cw * .74 / wide; g.font = font(); } const m = g.measureText('0'), up = m.actualBoundingBoxAscent || z * .7; g.fillText(t, cw / 2, y + fh / 2 + up / 2); }
    w.fh = fh; w.r = r; w.shown = null;
  }
  function wrap(w) { const {g, s, fh, r} = w, cw = w.c.width, ch = w.c.height, at = ((w.a / 36) % 10 + 10) % 10; for (let y = 0; y < ch; y++) { const q = (y + .5 - ch / 2) / r, p = Math.asin(q) / FACE, dy = 1 / (r * FACE) / Math.sqrt(1 - q * q); g.drawImage(s, 0, (at + 1.5 + p) * fh, cw, Math.max(1, dy * fh), 0, y, cw, 1); } }
  function digits(ms) { const s = Math.ceil(ms / 1000), h = Math.min(99, Math.floor(s / 3600)), m = Math.floor(s / 60) % 60, q = s % 60; return [h / 10 | 0, h % 10, m / 10 | 0, m % 10, q / 10 | 0, q % 10]; }
  function turn(i, n) { const w = wins[i]; if (w.n === n) return; if (w.n < 0) { w.to = w.a = n * 36; w.n = n; return; } let d = (w.n - n + 10) % 10; w.to -= d * 36; w.n = n; }          // always backwards, like a counter that runs down
  function drums(dt) { for (const w of wins) { if (still) { w.a = w.to; w.v = 0; } else { const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; for (let i = 0; i < n; i++) { w.v += ((w.to - w.a) * 260 - w.v * 21) * h; w.a += w.v * h; } if (Math.abs(w.to - w.a) < .02 && Math.abs(w.v) < .2) { w.a = w.to; w.v = 0; } } if (w.shown !== w.a && w.s) { w.shown = w.a; wrap(w); } } }

  // ---- snow in front, sparks from under the door
  const flakes = Array.from({length: still ? 0 : Math.min(150, Math.round(innerWidth * innerHeight / 6500))}, () => ({x: Math.random(), y: Math.random(), z: rnd(.35, 1), p: rnd(0, 6.3)})), sparks = [];
  let wind = 0, burst = 0, next = 2.4, glow = .8, walkers = 0, wx = -.2, wd = 1, wt = 1.5, shake = 0;
  function air(dt, t) {
    g.setTransform(R, 0, 0, R, 0, 0); g.clearRect(0, 0, W, H); wind = 14 * Math.sin(t * .13) + 8 * Math.sin(t * .41); const floor = box.y + box.h;
    for (const f of flakes) { f.y += dt * (26 + 62 * f.z) / H; f.x += dt * (wind * f.z + 11 * Math.sin(t * 1.1 + f.p)) / W; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } if (f.x > 1.02) f.x = -.02; if (f.x < -.02) f.x = 1.02; const X = f.x * W, Y = f.y * H, r = .7 + 1.9 * f.z * f.z; g.globalAlpha = .22 + .6 * f.z; g.fillStyle = '#e9f0ff'; g.beginPath(); g.arc(X, Y, r, 0, 6.3); g.fill(); }
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.l -= dt; if (s.l <= 0) { sparks.splice(i, 1); continue; } s.vy += 620 * dt; s.x += s.vx * dt; s.y += s.vy * dt; const gy = floor + s.d * H * .16; if (s.y > gy && s.vy > 0) { s.y = gy; s.vy *= -rnd(.25, .5); s.vx *= .7; } const a = clamp(s.l / s.m * 1.6, 0, 1); g.globalAlpha = a; g.strokeStyle = s.l / s.m > .55 ? '#fff3cf' : '#ff9a2e'; g.lineWidth = 1.1 + s.d * 1.1; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x - s.vx * .022, s.y - s.vy * .022); g.stroke(); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  function work(dt, t) {                                                           // light that breathes, welding now and then, somebody walking past
    if (still) { spill.style.opacity = .85; return; }
    next -= dt; if (next < 0 && burst <= 0) { burst = rnd(.7, 2.1); next = burst + rnd(2.2, 6.5); work.x = rnd(.12, .88); }
    let b = 0; if (burst > 0) { burst -= dt; b = Math.random() < .74 ? rnd(.35, 1) : .05; if (sparks.length < 240) for (let i = 0; i < 5; i++) if (Math.random() < b) { const m = rnd(.35, 1.1), d = Math.random(); sparks.push({x: box.x + box.w * work.x + rnd(-6, 6), y: box.y + box.h - 2, vx: rnd(-1, 1) * rnd(60, 420), vy: rnd(-250, -20), l: m, m, d}); } }
    const to = .80 + .10 * Math.sin(t * 1.7) + .06 * Math.sin(t * 7.3); glow += (to - glow) * Math.min(1, dt * 8); spill.style.opacity = glow.toFixed(3); weld.style.opacity = (b * .75).toFixed(3); weld.style.maskImage = weld.style.webkitMaskImage = b ? `radial-gradient(circle at ${((box.x + box.w * work.x - (st.getBoundingClientRect().left)) / st.clientWidth * 100).toFixed(1)}% var(--dy1),#000 0,#0009 16%,transparent 42%)` : 'none';
    wt -= dt; if (wt < 0) { if (walkers) { walkers = 0; wt = rnd(2, 6); } else { walkers = 1; wd = Math.random() < .5 ? 1 : -1; wx = wd > 0 ? -.12 : 1.12; wt = 99; } } if (walkers) { wx += wd * dt * .17; if (wx < -.15 || wx > 1.15) wt = 0; const w = feet.clientWidth, s = Math.sin(t * 6.2), c = w * .035; f1.style.transform = `translate(${(wx * w + s * c).toFixed(1)}px,${(-Math.max(0, Math.cos(t * 6.2)) * 55).toFixed(0)}%)`; f2.style.transform = `translate(${(wx * w - s * c).toFixed(1)}px,${(-Math.max(0, -Math.cos(t * 6.2)) * 55).toFixed(0)}%)`; }
  }
  // ---- knock, knock
  const WORDS = ['Not yet!', 'Almost done.', "Who's there?", `Come back at ${time}.`, 'Hands off the paint.', "We're still tightening screws.", 'You again?', 'Bring coffee.']; let kn = 0, hush = 0;
  knock.addEventListener('click', () => { if (opening) return; shake = 1; burst = Math.max(burst, .5); say.textContent = WORDS[kn++ % WORDS.length]; say.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => say.classList.remove('on'), 2100); if (navigator.vibrate) navigator.vibrate(18); });

  // ---- zero
  let opening = 0, done = false; const HELLO = 'HELLO!';
  function start(t) { opening = t; gate.classList.add('go'); lamps.forEach(l => l.className = 'lamp'); say.classList.remove('on'); hole.style.visibility = 'visible'; inside.style.opacity = 1; wins.forEach((w, i) => { w.to -= 36 * 20 + (((w.to / 36) % 10) + 10) % 10 * 36; w.word = HELLO[i]; setTimeout(() => strip(w), 260); }); }
  function reveal(t) {
    const s = t - opening, T0 = still ? 0 : 1.15, up = ease(clamp((s - T0) / 2.3, 0, 1)), jolt = s > T0 - .35 && s < T0 + .5 ? Math.sin(s * 70) * .5 * (1 - Math.abs(s - T0) / .55) : 0; door.style.transform = `translate(${jolt.toFixed(2)}%,${(-101 * up).toFixed(2)}%)`; spill.style.opacity = clamp(1.15 - up * 1.4, 0, 1); weld.style.opacity = 0;
    const z = clamp((s - T0 - 1.5) / 1.9, 0, 1), k = 1 + 3.4 * z * z * z; st.style.transform = `scale(${k.toFixed(3)})`; white.style.opacity = clamp((s - T0 - 2.4) / .9, 0, 1).toFixed(3); if (s > T0 + 3.45 && !done) finish();
  }
  function finish() { done = true; root.classList.remove('shut'); root.classList.add('opened'); dispatchEvent(new Event('torq-open')); gate.style.transition = 'opacity .7s'; gate.style.opacity = 0; if (!document.querySelector('main')) { location.replace('old.html'); return; } setTimeout(() => gate.remove(), 800); try { history.replaceState(null, '', location.pathname); } catch (e) {} }

  // ---- every picture
  let last = 0, sec = -1;
  function frame(now) {
    if (done) return; requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || .016), t = now / 1000; last = now; const left = open - Date.now();
    if (left > 0) { const s = Math.ceil(left / 1000); if (s !== sec) { sec = s; digits(left).forEach((n, i) => turn(i, n)); const q = digits(left).join(''); document.title = `${q.slice(0, 2)}:${q.slice(2, 4)}:${q.slice(4)} · TORQ`; const on = s <= 5 ? 6 - s : 0, day = show ? 0 : clamp(Math.floor((1 - left / DAY) * 5), 0, 4); lamps.forEach((l, i) => { l.className = 'lamp' + (s <= 5 ? i < on ? ' on' : '' : i < day ? ' on' : i === day ? ' next' : ''); }); } work(dt, t); if (shake > 0) { shake = Math.max(0, shake - dt * 3); st.style.transform = `translate(${(Math.sin(t * 90) * shake * 3).toFixed(1)}px,${(Math.cos(t * 77) * shake * 2).toFixed(1)}px)`; } }
    else { if (!opening) { document.title = 'TORQ'; start(t); } reveal(t); }
    drums(dt); air(dt, t);
  }
  if (location.hash === '#share') { root.classList.add('share'); wins.forEach((w, i) => { w.word = '26 DEC'[i]; w.n = w.a = w.to = 0; w.red = i > 2; }); turn = () => {}; st.querySelector('.top').textContent = 'New website opens'; }     // for the picture that people see when they share the link
  place(); addEventListener('resize', place); addEventListener('orientationchange', () => setTimeout(place, 250)); if (document.fonts && document.fonts.ready) document.fonts.ready.then(place); requestAnimationFrame(frame);
})();
