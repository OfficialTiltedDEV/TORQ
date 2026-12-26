// The home page: scrolling moves the camera around the live 3D dash. The dash runs the firmware's own code (torq2.wasm).
const $ = (s, p = document) => p.querySelector(s), root = document.documentElement, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, io = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2, part = (p, a, b) => clamp((p - a) / (b - a));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, TV = 6, CP = -Math.PI / 2;
const LOOKS = [
  {k: 6, name: 'Formula', f: 'n-tv', z: 8.3, bg: '#d40000', ink: '#ffffff', text: 'Race against your own last rides. Every kilometre is a lap.'},
  {k: 0, name: 'Flood', f: 'n-flood', z: 10.6, bg: '#1c1c5e', ink: '#ffffff', text: 'The screen fills with colour as you speed up. Too fast, and it all turns red.'},
  {k: 1, name: 'Drive', f: 'n-drive', z: 15, bg: '#dfe3e8', ink: '#12151b', text: 'Your scooter on the road ahead, with roughly how far you need to stop.'},
  {k: 2, name: 'X-ray', f: 'n-xray', z: 18.5, bg: '#0a3a6e', ink: '#e4f2ff', text: 'See inside your G2. The motor and battery light up as they work.'},
  {k: 3, name: 'Blocks', f: 'n-blocks', z: 11.8, bg: '#ffc312', ink: '#101014', text: 'Loud colours and simple shapes, so one glance is enough.'},
  {k: 4, name: 'Halo', f: 'n-halo', z: 12.6, bg: '#07070c', ink: '#ffffff', text: 'Black and calm. Your speed is a line of light around the edge.'},
  {k: 5, name: 'Arcade', f: 'n-arcade', z: 6.5, bg: '#35a9f2', ink: '#0b1430', text: 'Your ride as a pixel game: hearts for the battery, points for every metre.'}];

// ---- where the camera and the dash are. x and y: -1 to 1 across the window, w: how much of its width the dash takes
const front = {at: [2.02, 12.86, 0], yaw: CP, pitch: .698, h: 2.4};
const WIDE = {
  hero: {cam: {at: [.3, 6.2, 0], yaw: -2.22, pitch: .14, h: 17}, shift: [.56, -.04], dash: {k: 0, x: .19, y: -.40, w: .27, yaw: -.40, pitch: .10, roll: .035, arc: 1.5}, bike: 1},
  dock: {cam: {at: [2, 12.1, 0], yaw: -1.02, pitch: .40, h: 5.2}, shift: [.40, .02], dash: {k: 1, x: .3, y: 0, w: .3, yaw: 0, pitch: 0, roll: 0}, bike: 1},
  meet: {cam: front, shift: [.38, .06], dash: {k: 1, x: .38, y: .06, w: .44, yaw: 0, pitch: 0, roll: 0}, bike: 1},
  look: {cam: front, shift: [.38, .06], dash: {k: 0, x: .38, y: .06, w: .45, yaw: 0, pitch: 0, roll: 0}, bike: 0},
  race: {cam: front, shift: [.40, .02], dash: {k: 0, x: .42, y: .02, w: .41, yaw: -.44, pitch: .08, roll: .01}, bike: 0},
  shut: {cam: front, shift: [.30, 0], dash: {k: 0, x: .36, y: .02, w: .36, yaw: -.52, pitch: .20, roll: 0}, bike: 0},
  apart: {cam: front, shift: [.40, 0], dash: {k: 0, x: .43, y: .0, w: .25, yaw: -1.07, pitch: .27, roll: 0}, bike: 0, e: .84},
  free: {cam: front, shift: [.36, 0], dash: {k: 0, x: .30, y: .04, w: .37, yaw: -.62, pitch: .15, roll: -.02}, bike: 0, plug: .001},
  plug: {cam: front, shift: [.36, 0], dash: {k: 0, x: .30, y: .04, w: .37, yaw: -.55, pitch: .15, roll: 0}, bike: 0, plug: 1}};
const TALL = {
  hero: {cam: {at: [.3, 6.2, 0], yaw: -2.22, pitch: .14, h: 26.5}, shift: [.24, -.42], dash: {k: 0, x: -.26, y: -.62, w: .62, yaw: -.36, pitch: .12, roll: .04, arc: 1.2}, bike: 1},
  dock: {cam: {at: [2, 12.1, 0], yaw: -1.02, pitch: .40, h: 10.5}, shift: [.06, .30], dash: {k: 1, x: 0, y: .3, w: .6, yaw: 0, pitch: 0, roll: 0}, bike: 1},
  meet: {cam: {...front, h: 3.0}, shift: [0, .34], dash: {k: 1, x: 0, y: .34, w: .86, yaw: 0, pitch: 0, roll: 0}, bike: 1},
  look: {cam: {...front, h: 3.0}, shift: [0, .34], dash: {k: 0, x: 0, y: .34, w: .88, yaw: 0, pitch: 0, roll: 0}, bike: 0},
  race: {cam: front, shift: [0, .4], dash: {k: 0, x: 0, y: .46, w: .74, yaw: -.36, pitch: .08, roll: .01}, bike: 0},
  shut: {cam: front, shift: [0, .4], dash: {k: 0, x: 0, y: .40, w: .66, yaw: -.5, pitch: .2, roll: 0}, bike: 0},
  apart: {cam: front, shift: [0, .4], dash: {k: 0, x: .0, y: .44, w: .43, yaw: -1.07, pitch: .30, roll: 0}, bike: 0, e: .80},
  free: {cam: front, shift: [0, .4], dash: {k: 0, x: -.14, y: .42, w: .60, yaw: -.6, pitch: .16, roll: -.02}, bike: 0, plug: .001},
  plug: {cam: front, shift: [0, .4], dash: {k: 0, x: -.14, y: .42, w: .60, yaw: -.52, pitch: .16, roll: 0}, bike: 0, plug: 1}};
const STOPS = [['start', 0, 'hero'], ['start', .12, 'hero'], ['start', .50, 'dock'], ['start', .74, 'dock'], ['start', 1, 'meet'], ['looks', -.02, 'look'], ['looks', 1, 'look'], ['race', .02, 'race'], ['race', 1, 'race'], ['inside', 0, 'shut'], ['inside', .08, 'shut'], ['inside', .62, 'apart'], ['inside', 1, 'apart'], ['go', .02, 'free'], ['go', .16, 'free'], ['go', .52, 'plug'], ['go', 1, 'plug']];
const mix = (a, b, t) => { const m = (p, q) => lerp(p ?? 0, q ?? 0, t); return {cam: {at: a.cam.at.map((v, i) => lerp(v, b.cam.at[i], t)), yaw: m(a.cam.yaw, b.cam.yaw), pitch: m(a.cam.pitch, b.cam.pitch), h: Math.exp(m(Math.log(a.cam.h), Math.log(b.cam.h)))}, shift: [m(a.shift[0], b.shift[0]), m(a.shift[1], b.shift[1])], dash: Object.fromEntries(['k', 'x', 'y', 'w', 'yaw', 'pitch', 'roll', 'arc'].map(k => [k, m(a.dash[k], b.dash[k])])), bike: m(a.bike, b.bike), e: m(a.e, b.e), plug: m(a.plug, b.plug)}; };

// ---- the page around it
const sec = Object.fromEntries(['start', 'looks', 'race', 'inside', 'go'].map(k => [k, $('#' + k)])), fieldBox = $('.fields'), names = $('.names'), gears = $('.gears'), lk = $('.words'), F = {};
for (const l of LOOKS) { const i = document.createElement('i'); i.style.background = l.bg; if (l.k === 4) i.style.background = 'radial-gradient(70% 90% at 70% 45%,#2a1a6e,#0a0818 60%,#050508)'; if (l.k === 5) i.style.background = 'linear-gradient(#35a9f2,#8bd4ff 74%,#5fbf4a 74.2%,#3f9a35)'; if (l.k === 1) i.style.background = 'linear-gradient(#eef0f3,#d3d8df)'; fieldBox.append(i); F[l.name] = i; const g = document.createElement('button'); g.type = 'button'; g.role = 'tab'; g.textContent = l.name; g.setAttribute('aria-label', l.name); g.addEventListener('click', () => jump(LOOKS.indexOf(l))); gears.append(g); l.g = g; }
for (const [k, c] of [['race', '#121216'], ['inside', '#ffffff'], ['go', '#e01010']]) { const i = document.createElement('i'); i.style.background = c; i.className = 'sc'; fieldBox.append(i); F[k] = i; }
names.remove(); lk.innerHTML = LOOKS.map((l, i) => `<div class="one" data-i="${i}"><b style="font-family:${l.f},Outfit;--z:${l.z}">${l.name}</b><p>${l.text}</p></div>`).join(''); const ones = [...lk.children];
const INK = {race: '#ffffff', inside: '#101014', go: '#ffffff'}; let look = -1, zi = 10, tidy = 0;
function jump(i) { const s = sec.looks, r = s.offsetHeight - innerHeight; scrollTo({top: s.offsetTop + r * (i + .5) / LOOKS.length, behavior: still ? 'auto' : 'smooth'}); }
function setLook(i, quick) {
  if (i === look) return; const before = look; look = i; const l = LOOKS[i], el = F[l.name]; el.style.zIndex = ++zi % 90 + 10; if (zi % 90 === 89) { for (const q of LOOKS) if (q !== l) F[q.name].style.zIndex = 1; } el.classList.remove('on'); el.classList.toggle('up', i < before); if (!quick) void el.offsetWidth; else el.style.transition = 'none'; el.classList.add('on'); if (quick) requestAnimationFrame(() => { el.style.transition = ''; });
  clearTimeout(tidy); tidy = setTimeout(() => { for (const q of LOOKS) if (q !== l) F[q.name].classList.remove('on'); }, 850); ones.forEach((o, k) => o.classList.toggle('on', k === i)); LOOKS.forEach((q, k) => q.g.setAttribute('aria-selected', k === i)); sec.looks.style.setProperty('--sc', l.ink); sec.looks.style.setProperty('--sb', l.bg); want(l.k);
}

// ---- the firmware
let drawn = 0, X = null, S = null, shown = -1, wantK = TV, wantT = 0, booted = false, boots = false; const want = k => { wantK = k; wantT = performance.now(); };
async function firmware() { const r = await fetch('torq2/torq2.wasm?v=241'); X = (await WebAssembly.instantiate(await r.arrayBuffer(), {env: {sinf: Math.sin, cosf: Math.cos, expf: Math.exp, fmodf: (a, b) => a % b}})).instance.exports; X.init(TV, 0); shown = TV; for (let i = 0; i < 150; i++) X.frame(1 / 30, -1, 30); }

// ---- the circuit behind the race part: five riders, you in the middle of them
const trk = $('#trk'), cars = $('.cars'), CAR = [['YOU', '#ffffff', 0], ['R6', '#ff1e1e', 14], ['R5', '#7ee03c', -22], ['R4', '#ff5fa2', -46], ['R3', '#9a6bff', -84]].map(([n, c, d]) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = `<circle r="15" fill="${c}"/><text x="24" y="7">${n}</text>`; cars.append(g); return {g, d, q: Math.random() * 6}; }); let total = 0;
function circuit(t) { if (!total) total = trk.getTotalLength(); const base = t * 34; for (const c of CAR) { const at = ((base + c.d + 9 * Math.sin(t * .21 + c.q)) % 1000 + 1000) % 1000 / 1000 * total, p = trk.getPointAtLength(at); c.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); } }

// ---- every picture
const stage = $('#stage'), cv = $('#gl'), stripe = $('.stripe'), hero = $('.hero'), dock = $('.dock'), track = $('.track'), tags = [...document.querySelectorAll('.tags li')], leads = $('.leads'), three = [...document.querySelectorAll('.three li')]; let W = 0, H = 0, tallW = false, tops = {}, sp = -1, last = 0, flip = 0;
let sy = 0, sh = 0, sx = 0; const pin1 = $('.pin', sec.start); function measure() { tallW = innerWidth / innerHeight <= 1 || (innerWidth <= 860 && innerWidth / innerHeight <= 1.5); root.classList.toggle('wide', !tallW); root.classList.toggle('tall', tallW); { const l = $('.hero .ln+.ln'); { let y = 0; for (let e = l; e && e !== pin1 && e !== sec.start; e = e.offsetParent) y += e.offsetTop; /* only up to the pinned part: its own place changes while you scroll */ if (!tallW) y -= $('.hero').offsetHeight / 2; sh = l.offsetHeight * 1.24; sy = y - l.offsetHeight * .10; } sx = Math.max(6, hero.offsetLeft - sh * .33); root.style.setProperty('--sy', (sy + sh).toFixed(1) + 'px'); } for (const k in sec) tops[k] = [sec[k].offsetTop, sec[k].offsetHeight - $('.pin', sec[k]).offsetHeight]; const w = stage.clientWidth, h = stage.clientHeight; if (S && (w !== W || h !== H)) { W = w; H = h; S.size(w, h, Math.min(devicePixelRatio || 1, tallW ? 2 : 1.75)); } W = w; H = h; if (tallW) room(); else low(); }
// phones: the 3D parts take the room that the words leave, whatever the size of the window
let TT = TALL, LT = null;
function room() {
  const top = $('header.top .bar').getBoundingClientRect().bottom, px = p => 1 - 2 * p / H, of = s => $(s).offsetTop, box = (s, k, w) => { const a = of(s) - top - 14, h = Math.max(60, Math.min(a, w * W * k)); return {y: px(top + 4 + a / 2), w: h / (k * W)}; };
  const T = Object.fromEntries(Object.entries(TALL).map(([k, v]) => [k, {...v, shift: [...v.shift], cam: {...v.cam}, dash: {...v.dash}}])), on = (k, q) => Object.assign(T[k].dash, q), vh = pin1.clientHeight; /* the small height: it stays the same when the phone hides its address bar */
  const hb = hero.offsetTop + hero.offsetHeight + 16, free = vh - 42 - hb, u = Math.min(free / 13.2, H / 24); T.hero.cam.h = H / u; T.hero.shift[1] = px(vh - 42 - 6.2 * u); { const w = Math.min(.62, free * .70 / (.78 * W)); on('hero', {w, y: px(vh - 44 - w * W * .39)}); }
  on('meet', box('.look', .80, .86)); on('look', box('.look', .80, .88)); on('race', box('.racing', .94, .74)); on('shut', box('.parts', .96, .66)); on('free', box('.plug', .94, .60)); on('plug', box('.plug', .94, .60));
  { const b = of('.parts'), a = b - top - 14, m = Math.max(70, a - 118), w = Math.min(.43, m / (1.23 * W)); on('apart', {w, y: px(top + 60 + m / 2)}); LT = {lcd: [.05, (b - 32) / H], sd: [.40, (b - 32) / H], usb: [.72, (b - 32) / H], chip: [.05, (top + 26) / H]}; }
  TT = T;
}
// low, wide windows (a phone held sideways): the same picture as on a laptop, only the dash gets smaller and stays clear of the menu
let WW = WIDE, LW = null;
function low() {
  const s = Math.min(1, 1.74 * H / W), g = clamp((1 - s) / .2), top = 62 / H; LW = H < 560 ? {lcd: [.50, .82], chip: [.55, Math.max(.15, (top * H + 6) / H)], sd: [.67, .82], usb: [.85, .82]} : null;
  WW = s > .99 ? WIDE : Object.fromEntries(Object.entries(WIDE).map(([k, v]) => [k, {...v, dash: {...v.dash, w: v.dash.w * s * (k === 'apart' ? 1 - .12 * g : 1), y: lerp(v.dash.y, k === 'hero' ? -.30 : k === 'look' || k === 'meet' ? -(top - .12) : k === 'apart' ? -.02 : -top * .8, g)}}]));
}
const at = (k, y) => (y - tops[k][0]) / Math.max(1, tops[k][1]), posOf = ([k, p]) => tops[k][0] + tops[k][1] * p;
function pose(y) { const A = tallW ? TT : WW; let i = 0; while (i < STOPS.length - 2 && y > posOf(STOPS[i + 1])) i++; const a = posOf(STOPS[i]), b = posOf(STOPS[i + 1]); return mix(A[STOPS[i][2]], A[STOPS[i + 1][2]], io(clamp((y - a) / Math.max(1, b - a)))); }
function edge(k, y) { const top = tops[k][0] - y, on = top < H; F[k].style.visibility = on ? 'visible' : 'hidden'; if (on) F[k].style.transform = `translate3d(0,${(top <= 0 ? -64 : top - 64 * (1 - top / H)).toFixed(1)}px,0)`; return top; }
const DOT = {lcd: ['lcd', -.30, -.22, .05], chip: ['pcb', -.232, .053, .05], sd: ['pcb', .345, -.16, .035], usb: ['mid', .49, .09, 0]}, LAB = {wide: {lcd: [.53, .84], chip: [.60, .15], sd: [.72, .84], usb: [.88, .84]}, tall: {lcd: [.05, .475], chip: [.05, .125], sd: [.40, .475], usb: [.72, .475]}};
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.1, (now - last) / 1000 || .016); if (dt < .012) return; last = now; if (root.classList.contains('open') || (root.classList.contains('shut') && S && X && drawn > 8)) return; const y0 = scrollY; sp = sp < 0 || still ? y0 : Math.abs(y0 - sp) < .3 ? y0 : sp + (y0 - sp) * (1 - Math.exp(-dt * 11)); const y = sp, end = tops.go[0] + tops.go[1] + H * 1.05; if (y0 > end + 40 && y > end) { stage.style.visibility = 'hidden'; return; } stage.style.visibility = 'visible';
  const p = at('start', y), pl = at('looks', y), pi = at('inside', y), pg = at('go', y), t = now / 1000;
  // the red stripe grows until the whole page is red
  const g = io(part(p, .78, 1)), gone = tallW ? io(part(p, .15, .30)) : 0; /* phones: the stripe leaves with the headline */ stripe.style.clipPath = g > .999 ? 'none' : `inset(${lerp(sy, 0, g).toFixed(1)}px ${lerp(-sh, 0, g).toFixed(1)}px ${lerp(H - sy - sh, 0, g).toFixed(1)}px ${lerp(sx + (W + 40 - sx) * gone, 0, g).toFixed(1)}px round ${lerp(sh / 2, 0, g ** 4).toFixed(1)}px)`; stripe.style.background = g ? `rgb(${Math.round(lerp(255, 212, g))},${Math.round(lerp(26, 0, g))},${Math.round(lerp(26, 0, g))})` : ''; const a = 1 - part(y0 / Math.max(1, tops.start[1]), .16, .30), d = part(p, .40, .52) * (1 - part(p, .72, .80)); hero.style.opacity = a.toFixed(3); hero.style.visibility = a > .01 ? 'visible' : 'hidden'; dock.style.opacity = d.toFixed(3); dock.style.visibility = d > .01 ? 'visible' : 'hidden'; dock.style.translate = `0 ${((1 - part(p, .40, .52)) * 40).toFixed(1)}px`;
  const inLooks = pl > -.06; if (inLooks) setLook(clamp(Math.floor(clamp(pl, 0, .9999) * LOOKS.length), 0, LOOKS.length - 1), look < 0); else if (look >= 0) { look = -1; for (const l of LOOKS) F[l.name].classList.remove('on'); ones.forEach(o => o.classList.remove('on')); want(TV); } sec.looks.classList.toggle('on', inLooks);
  const e = {race: edge('race', y), inside: edge('inside', y), go: edge('go', y)}; const full = lerp(sy, 0, g) < 24; let ink = '#101014'; if (full) ink = '#ffffff'; if (look >= 0) ink = LOOKS[look].ink; for (const k in e) if (e[k] < 40) ink = INK[k]; const fl = tops.go[0] + sec.go.offsetHeight; if (y0 > fl - 40) ink = '#101014'; const red = full && look <= 0 && e.race > 40 || (e.go < 40 && y0 < fl - 40), fk = ink + red; if (flip !== fk) { flip = fk; const q = root.style; q.setProperty('--hc', ink); q.setProperty('--lr', red ? ink : '#ff1a1a'); q.setProperty('--tb', red ? '#ffffff' : '#ea1111'); q.setProperty('--tc', red ? '#101014' : '#ffffff'); q.setProperty('--th', red ? '#e8e8ed' : '#c40000'); }
  const rv = part(e.race, H * .5, 0) * (1 - part(-e.inside, -H * .5, 0)); track.style.opacity = rv.toFixed(2); if (rv > .01) circuit(t); if (e.race < H * .6 && e.inside > H * .4 && wantK !== TV) want(TV); if (look >= 0 && e.race > H * .6 && wantK !== LOOKS[look].k) want(LOOKS[look].k);
  // the screen starts when the cable goes in
  const s = pose(y); s.lit = 1; if (pg > -.2) { const on = s.plug > .97; if (!on) { s.lit = pg > .02 ? .0 : 1 - part(pg, -.2, .02); booted = false; } else if (!booted) { booted = true; if (X) X.page(6); } } three.forEach((l, i) => l.classList.toggle('on', pg > [.05, .40, .66][i]));
  if (X) { if (wantK !== shown && now - wantT > 140) { shown = wantK; X.look(shown); } if (touching) press(now); const q = X.frame(dt, -1, 30); if (q && S) S.picture(new Uint8Array(X.memory.buffer, q, 307200)); }
  if (!S) return; if (!still) { s.dash.y += Math.sin(t * 1.1) * .012 * (1 - s.dash.k); s.dash.yaw += Math.sin(t * .7) * .02 * (1 - s.dash.k) + mx * .10 * (1 - s.dash.k); s.dash.pitch += my * .06 * (1 - s.dash.k); s.roll = intro < 1 ? -26 * (1 - (1 - (1 - intro) ** 3)) : 0; if (intro < 1 && !root.classList.contains('shut')) intro = Math.min(1, intro + dt / 1.7); } S.pose(s); S.draw(); drawn++;
  // labels for the parts
  const k = part(pi, .30, .62) * (1 - part(-(e.go - H), 0, H * .4)), A = tallW ? LT || LAB.tall : LW || LAB.wide; let L = ''; tags.forEach((li, i) => { const key = li.dataset.k, v = clamp(k * 2.2 - i * .3), [px, py] = A[key], X0 = px * W, Y0 = py * H; li.style.opacity = v.toFixed(2); if (v < .01) return; const w = li.offsetWidth, h = li.offsetHeight, right = X0 + w > W - 16, lx = right ? W - 16 - w : X0; li.style.transform = `translate(${lx.toFixed(1)}px,${(Y0 - h / 2).toFixed(1)}px)`; const q = S.point(...DOT[key]), ty = key === 'chip' ? Y0 + h / 2 + 6 : Y0 - h / 2 - 6, tx = lx + (key === 'chip' ? w * .6 : tallW ? 20 : 24); L += `<g opacity="${v.toFixed(2)}"><path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}"/><circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="6"/></g>`; }); leads.innerHTML = L;
}
let mx = 0, my = 0, intro = still || scrollY > 200 ? 1 : 0; if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { mx += ((e.clientX / innerWidth - .5) * 2 - mx) * .2; my += ((e.clientY / innerHeight - .5) * 2 - my) * .2; }, {passive: true});

// ---- the screen can be tapped, held and swiped
let touching = null; const pin = $('.pin', sec.looks);
function press(now) { const n = X.need(touching.x, touching.y); if (n && !touching.used && !touching.far && now - touching.t > n * 1000) { touching.used = true; X.hold(touching.x, touching.y); } }
pin.addEventListener('pointerdown', e => { if (!S || !X || e.button || e.target.closest('button,a')) return; const h = S.hit(e.clientX, e.clientY); if (!h) return; touching = {x: h[0], y: h[1], t: performance.now(), px: e.clientX, py: e.clientY, used: false, far: false}; X.touch(1); });
addEventListener('pointermove', e => { if (!touching || touching.used) return; const dx = e.clientX - touching.px, dy = e.clientY - touching.py; if (Math.hypot(dx, dy) > 14) touching.far = true; if (Math.abs(dx) > 70 && Math.abs(dy) < Math.abs(dx) * .6) { touching.used = true; X.swipe(dx > 0 ? 1 : -1); } }, {passive: true});
const up = tap => { if (!touching) return; if (tap && !touching.used && !touching.far) X.tap(touching.x, touching.y); touching = null; X.touch(0); }; addEventListener('pointerup', () => up(true)); addEventListener('pointercancel', () => up(false)); pin.addEventListener('contextmenu', e => { if (S && S.hit(e.clientX, e.clientY)) e.preventDefault(); });
if (matchMedia('(hover: hover)').matches) pin.addEventListener('pointermove', e => { pin.style.cursor = S && S.hit(e.clientX, e.clientY) ? 'pointer' : ''; }, {passive: true});

measure(); addEventListener('resize', measure); addEventListener('load', measure); document.fonts.ready.then(measure); requestAnimationFrame(frame);
function begin() { firmware().catch(e => console.warn('firmware demo', e)); import('./stage/stage.js?v=4').then(m => m.Stage(cv, {base: 'stage/'})).then(s => { S = s; W = 0; measure(); cv.classList.add('lit'); window.torqStage = s; }).catch(e => { root.classList.add('nogl'); console.warn('3D', e.message); }); }
const left = (window.TORQ_OPEN || 0) - Date.now(); if (root.classList.contains('shut') && left > 45000 && location.hash !== '#opening') setTimeout(begin, left - 40000); else begin();      // behind the closed door nothing is loaded until shortly before it opens
