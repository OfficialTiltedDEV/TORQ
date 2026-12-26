// The Silverstar page. You scroll, and the star flies into the dash, the dash goes through its looks and onto the scooter. The screen runs the real firmware (torq.wasm).
import {Night} from './stage.js?v=1';
const V2 = '2.4.0-beta', V1 = '0.16.1-beta';                                       // the versions this page installs. They also stand in index.html, for people without scripts
const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)], root = document.documentElement, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, io = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2, part = (p, a, b) => clamp((p - a) / (b - a)), bump = x => Math.exp(-x * x), TAU = 2 * Math.PI;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- installing
{ const pick = {look: '-v2', board: ''}, ib = $('#ib'), serial = 'serial' in navigator;
  const show = () => { ib.setAttribute('manifest', `../firmware/manifest-silverstar${pick.look}${pick.board}.json`); const f = pick.look === '-v2' ? `torq-${V2}-silverstar` : `torq-${V1}-silverstar${pick.look}`; for (const a of $$('.dl')) a.href = `../firmware/${f}${pick.board}.bin`; };
  const group = (all, attr, use) => all.forEach((b, i) => { b.tabIndex = b.getAttribute(attr) === 'true' ? 0 : -1; b.addEventListener('click', () => { all.forEach(q => { q.setAttribute(attr, q === b); q.tabIndex = q === b ? 0 : -1; }); use(b, i); }); b.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); const n = all[(i + d + all.length) % all.length]; n.click(); n.focus(); } }); });
  for (const id of ['look', 'board']) group($$(`#${id} button`), 'aria-checked', b => { pick[id] = b.dataset.v; show(); }); const tabs = $$('#way button'); group(tabs, 'aria-selected', b => { for (const t of tabs) $('#' + t.getAttribute('aria-controls')).hidden = t !== b; }); show();
  if (!serial) { ib.hidden = true; $('#noserial').hidden = false; $('#t-wifi').click(); }                                                       // phones, Safari and Firefox can't use the cable
  $('#copy').addEventListener('click', async e => { const u = location.origin + location.pathname + '#install'; try { await navigator.clipboard.writeText(u); e.target.textContent = 'Copied'; } catch (_) { prompt('Copy this link', u); } }); }
for (const v of $$('video')) { v.addEventListener('click', () => v.paused ? v.play().catch(() => {}) : v.pause()); if (still) { v.removeAttribute('autoplay'); v.pause(); } else new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => {}) : v.pause()).observe(v); }

// ---------------------------------------------------------------- the looks
const LOOKS = [
  {k: 1, name: 'Drive', f: 'n-drive', c: '#2d62d8', text: 'Your scooter on the road ahead, with roughly how far you need to stop.'},
  {k: 6, name: 'Formula', f: 'n-tv', c: '#c40000', text: 'Race against your own last rides. Every kilometre is a lap.'},
  {k: 2, name: 'X-ray', f: 'n-xray', c: '#1470c4', text: 'See inside your G2. The motor and battery light up as they work.'},
  {k: 4, name: 'Halo', f: 'n-halo', c: '#6a45e8', text: 'Black and calm. Your speed is a line of light around the edge.'},
  {k: 0, name: 'Flood', f: 'n-flood', c: '#3434b4', text: 'The screen fills with colour as you speed up. Too fast, and it all turns red.'},
  {k: 3, name: 'Blocks', f: 'n-blocks', c: '#c98d00', text: 'Loud colours and simple shapes, so one glance is enough.'},
  {k: 5, name: 'Arcade', f: 'n-arcade', c: '#1f8fd6', text: 'Your ride as a pixel game: hearts for the battery, points for every metre.'}];
const chips = $('#chips'), aura = $('.aura'); let look = 0, own = false, lastAuto = 0;
LOOKS.forEach((l, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = l.name; b.addEventListener('click', () => { own = true; choose(i, true); }); b.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); own = true; choose((i + d + LOOKS.length) % LOOKS.length, true); chips.children[look].focus(); } }); chips.append(b); l.b = b; });
function choose(i, start) { look = i; const l = LOOKS[i]; LOOKS.forEach((q, k) => { q.b.setAttribute('aria-checked', k === i); q.b.tabIndex = k === i ? 0 : -1; }); $('#lname').textContent = l.name; $('#lname').style.fontFamily = l.f + ',Outfit'; $('#ltext').textContent = l.text; aura.style.setProperty('--c', l.c); const c = chips, b = l.b; if (c.scrollWidth > c.clientWidth) c.scrollTo({left: b.offsetLeft - (c.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth'}); if (start && X) { X.look(l.k); lit = 1; } lastAuto = performance.now(); }

// ---------------------------------------------------------------- the firmware on the screen
let X = null, lit = 0, hold = false, landed = false;
async function firmware() { const r = await fetch('torq.wasm?v=240'); const x = (await WebAssembly.instantiate(await r.arrayBuffer(), {env: {sinf: Math.sin, cosf: Math.cos, expf: Math.exp, fmodf: (a, b) => a % b}})).instance.exports; x.init(1, 0); x.light(1); for (let i = 0; i < 160; i++) x.frame(1 / 30, -1, 30); X = window.silverX = x; }
function onlyStar() { X.start(1, 0); for (let i = 0; i < 74; i++) X.frame(1 / 30, -1, 30); if (look) choose(0); }                                                     // the star is there, its name is about to come
$('#replay').addEventListener('click', () => { if (!X) return; hold = false; landed = true; lit = 1; X.start(1, 1); });

// ---------------------------------------------------------------- where things are. Every part has an empty box in the page (.slot), and the 3D fills it
const stage = $('#stage'), cv = $('#gl'), KEY = ['top', 'start', 'looks', 'one'], sec = Object.fromEntries(KEY.map(k => [k, $('#' + k)])), pin = Object.fromEntries(KEY.map(k => [k, $('.pin', sec[k])])), beats = $$('.beat', sec.one), flat = $('.flat'), seen = {}, words = {top: $$('.txt', pin.top), start: $$('.txt', pin.start), looks: $$('.txt,.which,.chips', pin.looks), one: []}; let S = null, W = 0, H = 0, tops = {}, P = {}, vh = 0;
const front = {at: [2.02, 12.86, 0], yaw: -Math.PI / 2, pitch: .698, h: 2.4};
function measure() {
  for (const k of KEY) tops[k] = [sec[k].offsetTop, sec[k].offsetHeight - pin[k].offsetHeight]; vh = pin.top.clientHeight; const w = stage.clientWidth, h = stage.clientHeight, tall = innerWidth / innerHeight < 1; root.classList.toggle('tl', tall); if (S && (w !== W || h !== H)) S.size(w, h, Math.min(devicePixelRatio || 1, tall ? 2 : 1.75)); W = w; H = h;
  const X_ = p => 2 * p / W - 1, Y_ = p => 1 - 2 * p / H, box = k => { const a = $('.slot', pin[k]).getBoundingClientRect(), b = pin[k].getBoundingClientRect(); return {x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, w: a.width, h: a.height}; }, free = {k: 0, yaw: 0, pitch: 0, roll: 0, arc: 1};
  const h0 = box('top'), R = Math.min(h0.h / 2.62, h0.w / 2.64), s0 = box('start'), l0 = box('looks'), o0 = box('one'), dw = (b, m = 1) => Math.min(b.w * .96, b.h / .80 * .98) * m / W, far = (b, wide, high) => H * Math.max(wide / b.w, high / b.h);
  const star = {x: X_(h0.x + R * .02), y: Y_(h0.y - R * .19), w: 2 * R / W}, dA = {...free, x: X_(s0.x), y: Y_(s0.y), w: dw(s0), yaw: tall ? -.10 : -.24, pitch: .06, roll: .008}, dB = {...free, x: X_(l0.x), y: Y_(l0.y), w: dw(l0, .98)}, at = [X_(o0.x), Y_(o0.y)], bar = {...free, k: 1, x: at[0], y: at[1], w: dw(o0, .6)};
  P = {hero: {cam: front, shift: [0, star.y], dash: {...free, x: 0, y: Y_(vh * 1.75), w: dA.w * .8, yaw: .5, pitch: -1.1}, bike: 0, star}, land: {cam: front, shift: [dA.x, dA.y], dash: dA, bike: 0, star}, look: {cam: front, shift: [dB.x, dB.y], dash: dB, bike: 0, star},
    dock: {cam: {at: [2, 12.2, 0], yaw: -1.02, pitch: .40, h: far(o0, 7.0, 4.6)}, shift: at, dash: bar, bike: 1, star}, side: {cam: {at: [.3, 6.3, 0], yaw: -.16, pitch: .05, h: far(o0, 13.2, 15)}, shift: at, dash: bar, bike: 1, star}, front: {cam: {at: [.5, 6.3, 0], yaw: .98, pitch: .03, h: far(o0, 9.6, 15)}, shift: at, dash: bar, bike: 1, star}}; P.auraY = l0.y; P.auraX = l0.x;
}
const STOPS = [['top', 0, 'hero'], ['top', .25, 'hero'], ['start', .10, 'land'], ['start', 1, 'land'], ['looks', .02, 'look'], ['looks', 1, 'look'], ['one', .08, 'dock'], ['one', .30, 'dock'], ['one', .64, 'side'], ['one', .94, 'front'], ['one', 1, 'front']], posOf = ([k, p]) => tops[k][0] + tops[k][1] * p, at = (k, y) => (y - tops[k][0]) / Math.max(1, tops[k][1]);
const mix = (a, b, t) => { const m = (p, q) => lerp(p ?? 0, q ?? 0, t); return {cam: {at: a.cam.at.map((v, i) => lerp(v, b.cam.at[i], t)), yaw: m(a.cam.yaw, b.cam.yaw), pitch: m(a.cam.pitch, b.cam.pitch), h: Math.exp(m(Math.log(a.cam.h), Math.log(b.cam.h)))}, shift: [m(a.shift[0], b.shift[0]), m(a.shift[1], b.shift[1])], dash: Object.fromEntries(['k', 'x', 'y', 'w', 'yaw', 'pitch', 'roll', 'arc'].map(k => [k, m(a.dash[k], b.dash[k])])), bike: m(a.bike, b.bike), e: 0, plug: 0}; };
function pose(y) { let i = 0; while (i < STOPS.length - 2 && y > posOf(STOPS[i + 1])) i++; const a = posOf(STOPS[i]), b = posOf(STOPS[i + 1]); return mix(P[STOPS[i][2]], P[STOPS[i + 1][2]], io(clamp((y - a) / Math.max(1, b - a)))); }

// ---------------------------------------------------------------- every picture
let last = 0, sp = -1, clock = 0, mx = 0, my = 0, yaw = 0, spin = 0, held = null, ti = still || scrollY > 80 ? 99 : 0, drawn = 0;
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.1, (now - last) / 1000 || .016); if (dt < .012) return; last = now; const y0 = scrollY, was = sp; sp = sp < 0 || still ? y0 : Math.abs(y0 - sp) < .3 ? y0 : sp + (y0 - sp) * (1 - Math.exp(-dt * 11)); const y = sp, end = flat.offsetTop; if (y0 > end + 30 && y > end) { stage.style.visibility = 'hidden'; return; } stage.style.visibility = 'visible'; clock += dt;
  const q = part(y, posOf(STOPS[1]), posOf(STOPS[2])), pl = at('looks', y), po = at('one', y);
  { const a = part(po, -.24, -.05) * (1 - part(po, .30, .40)), b = part(po, .46, .58); for (const [e, v] of [[beats[0], a], [beats[1], b]]) { e.style.opacity = v.toFixed(3); e.style.visibility = v > .01 ? 'visible' : 'hidden'; } beats[0].style.transform = `translateY(${(part(po, .30, .40) * -30).toFixed(1)}px)`; beats[1].style.transform = `translateY(${((1 - b) * 40).toFixed(1)}px)`; }
  // the words come and go with their part of the story
  for (const k of KEY) { const [a, b] = tops[k], v = (k === 'top' ? 1 : part(y, a - .50 * vh, a - .10 * vh)) * (1 - part(y, a + b + .03 * vh, a + b + .34 * vh)); if (v !== seen[k]) { seen[k] = v; for (const e of words[k]) { e.style.opacity = v.toFixed(3); e.style.visibility = v > .01 ? 'visible' : 'hidden'; } } }
  const near = part(pl, -.35, 0) * (1 - part(po, -.35, 0)); aura.style.opacity = (near * .42).toFixed(3); if (near > .01) { aura.style.left = P.auraX + 'px'; aura.style.top = P.auraY + 'px'; }
  if (!own && !still && X && pl > .02 && pl < 1 && po < -.2) { if (!lastAuto) lastAuto = now; if (now - lastAuto > 6200) choose((look + 1) % LOOKS.length, true); } else if (!own) lastAuto = now;
  // the star lands on its own picture on the screen, and the firmware goes on from there
  if (X) { if (q < .9 && !hold) { hold = true; landed = false; lit = 0; } if (hold && q >= .9 && !landed) { onlyStar(); landed = true; } if (landed && hold && q > .992) hold = false; if (landed && q < .86) { landed = false; hold = true; } }
  if (hold) lit = part(q, .985, .998); else lit = Math.min(1, lit + dt * 4);
  if (X && (!hold || landed)) { if (touching) press(now); const f = X.frame(hold ? 0 : dt, -1, 30); if (f && S) S.S.picture(new Uint8Array(X.memory.buffer, f, 307200)); }
  if (!S) return; const s = pose(y), e = io(q); s.lit = lit; const calm = still ? 0 : 1 - s.dash.k; s.dash.y += Math.sin(clock * 1.1) * .010 * calm; s.dash.yaw += (Math.sin(clock * .7) * .02 + mx * .10) * calm; s.dash.pitch += my * .06 * calm; S.pose(s);
  // the emblem: flies in when the page opens, turns with your finger, and lands
  if (S && ti < 99) ti += Math.min(dt, .05); const inn = part(ti, .55, 1.25), pop = 1 - (1 - inn) ** 4 * .97, sn = (1 - part(ti, .55, 1.95)) ** 4 * TAU * 1.75; if (!held) { yaw += spin * dt; spin *= Math.exp(-dt * 1.7); if (Math.abs(spin) < 1.4) yaw += (Math.round(yaw / TAU) * TAU - yaw) * (1 - Math.exp(-dt * 1.9)); }
  const hush = 1 - e, a = q >= .9985 || !hold ? (q >= .985 ? 0 : 1) : 1 - part(q, .988, .9985), H0 = P.hero.star, L = P.land.dash; S.emblemAt({x: lerp(H0.x, L.x, e), y: lerp(H0.y, L.y, e), w: Math.exp(lerp(Math.log(H0.w), Math.log(L.w * .40), e)), yaw: (yaw + (still ? 0 : .17 * Math.sin(clock * .55)) + mx * .28) * hush + e * TAU, pitch: ((still ? 0 : .05 * Math.sin(clock * .43)) + my * .14) * hush, land: io(part(e, .55, 1)), a: inn > 0 ? a : 0, spin: sn, size: pop * (1 + .07 * Math.sin(Math.PI * part(ti, .98, 1.58))), grow: io(part(ti, 1.15, 2.1)), fly: part(ti, 2.02, 2.32), line: io(part(ti, 1.7, 2.15)), spark: ti > 2.3 ? 1 + 1.6 * bump((ti - 2.3) * 5) + .10 * Math.sin(clock * 3.1) : 0, halo: (.30 + .8 * bump((ti - .75) * 5.5)) * (1 - .8 * e)});
  const fly = ti < .75 ? .04 + 1.9 * ti * ti : 1.11 * Math.exp(-(ti - .75) / .13), wind = still || was < 0 ? 0 : clamp(Math.abs(sp - was) / dt / vh * .30, 0, .75), v = fly + wind + .010; S.sky.far.value += (sp < was ? -wind + fly + .010 : v) * dt * (still ? 0 : 1); S.sky.streak.value = still ? 0 : (fly + wind) * 13; S.sky.dim.value = lerp(1, .55, part(pl, -.4, 0));
  S.lights(s.bike); S.draw(); if (++drawn === 2) cv.classList.add('lit');
}
if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { mx += ((e.clientX / innerWidth - .5) * 2 - mx) * .2; my += ((e.clientY / innerHeight - .5) * 2 - my) * .2; }, {passive: true});

// ---------------------------------------------------------------- your hands: spin the star, tap the screen
pin.top.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button')) return; held = {x: e.clientX, t: performance.now()}; spin = 0; pin.top.classList.add('held'); });
addEventListener('pointermove', e => { if (!held) return; const n = performance.now(), d = (e.clientX - held.x) * .0085; yaw += d; spin = lerp(spin, d / Math.max(.008, (n - held.t) / 1000), .5); held = {x: e.clientX, t: n}; }, {passive: true});
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { if (held && performance.now() - held.t > 90) spin = 0; held = null; pin.top.classList.remove('held'); });
let touching = null; function press(now) { const n = X.need(touching.x, touching.y); if (n && !touching.used && !touching.far && now - touching.t > n * 1000) { touching.used = true; X.hold(touching.x, touching.y); } }
for (const p of [pin.start, pin.looks]) { p.addEventListener('pointerdown', e => { if (!S || !X || hold || e.button || e.target.closest('button,a')) return; const h = S.S.hit(e.clientX, e.clientY); if (!h) return; own = true; touching = {x: h[0], y: h[1], t: performance.now(), px: e.clientX, py: e.clientY, used: false, far: false}; X.touch(1); }); p.addEventListener('contextmenu', e => { if (S && S.S.hit(e.clientX, e.clientY)) e.preventDefault(); }); if (matchMedia('(hover: hover)').matches) p.addEventListener('pointermove', e => { p.style.cursor = S && S.S.hit(e.clientX, e.clientY) ? 'pointer' : ''; }, {passive: true}); }
addEventListener('pointermove', e => { if (!touching || touching.used) return; const dx = e.clientX - touching.px, dy = e.clientY - touching.py; if (Math.hypot(dx, dy) > 14) touching.far = true; if (Math.abs(dx) > 70 && Math.abs(dy) < Math.abs(dx) * .6) { touching.used = true; X.swipe(dx > 0 ? 1 : -1); } }, {passive: true});
const up = tap => { if (!touching) return; if (tap && !touching.used && !touching.far) X.tap(touching.x, touching.y); touching = null; X.touch(0); }; addEventListener('pointerup', () => up(true)); addEventListener('pointercancel', () => up(false));

// the links in the header go to the moment that shows the most
const SPOT = {start: .30, looks: .30, one: .97}; function jump(k, soft) { const y = k in SPOT ? tops[k][0] + tops[k][1] * SPOT[k] : k === 'top' ? 0 : $('#' + k).getBoundingClientRect().top + scrollY - 10; scrollTo({top: y, behavior: soft && !still && Math.abs(y - scrollY) < innerHeight * 6 ? 'smooth' : 'auto'}); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const k = a.getAttribute('href').slice(1); if (!$('#' + k)) return; e.preventDefault(); history.replaceState(null, '', k === 'top' ? location.pathname : '#' + k); jump(k, k !== 'install' && k !== 'phone'); });

choose(0); measure(); addEventListener('resize', measure); addEventListener('load', measure); document.fonts.ready.then(measure); if (location.hash.slice(1) in SPOT) jump(location.hash.slice(1)); requestAnimationFrame(frame); firmware().catch(e => console.warn('firmware', e));
Night(cv, {base: '../stage/'}).then(n => { S = n; W = 0; measure(); window.silver = n; }).catch(e => { root.classList.add('nogl'); console.warn('3D', e.message); });
