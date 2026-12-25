// TORQ Ride 2: runs TORQ's own system (ride.wasm, from src/os2 and src/phone) on the whole screen and connects it to the G2 over Bluetooth.
(() => {
  'use strict';
  const $ = i => document.getElementById(i), cv = $('screen'), g = cv.getContext('2d', {alpha: false, desynchronized: true}), A = window.TORQ_APP || {}, KEY = 'torq-ride-2' + (A.id ? '-' + A.id : ''), LIST = KEY + '-list', LOOKS = ['Flood', 'Drive', 'X-ray', 'Blocks', 'Halo', 'Arcade', 'Formula'];
  const LIVE = 0, SEARCH = 1, NODATA = 2, DEMO = 3, OFF = 4, RIDE = 0, BOOT = 6; const store = {get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }};
  let x = null, img = null, imgKey = '', W = 0, H = 0, scale = 1, cost = 8, saveAt = 0, started = false;
  const rides = () => { try { return JSON.parse(store.get(LIST) || '[]'); } catch (e) { return []; } };

  // ---------------------------------------------------------------- what the system asks the page to do (the numbers are in src/phone/pages.h)
  const env = {sinf: Math.sin, cosf: Math.cos, expf: Math.exp, fmodf: (a, b) => a % b, host(what, a) {
    switch (what) {
      case 1: saveAt = performance.now() + 400; return 1;
      case 2: { const l = rides(); l.push({n: x.done(0), at: Date.now(), km: +x.done(1).toFixed(3), s: Math.round(x.done(2)), avg: +x.done(3).toFixed(1), top: +x.done(4).toFixed(1)}); store.set(LIST, JSON.stringify(l.slice(-2000))); x.set(3, l.length); return 1; }
      case 3: return send([0xF0, 0x4C, 0x03, a]);                                    // riding mode: 1 eco, 2 sport, 3 race. The same bytes the board sends
      case 4: return send(a ? [0xF0, 0x52, 0x03, 0x32, 0x16, 0x18, 0x15, 0x32, 0x19, 0x18, 0x15] : [0xF0, 0x52, 0x03, 0x32, 0x16, 0x5E, 0x1A, 0x32, 0x19, 0xEA, 0x24]);   // the KuKirin app's own 20 km/h limit, on or off. Off means the factory speeds
      case 5: ask = 'connect'; return 1; case 6: drop(); return 1; case 7: a ? awake() : asleep(); saveAt = performance.now() + 400; return 1; case 8: ask = 'full'; return 1; case 9: ask = 'export'; return rides().length ? 1 : 0;
      case 10: $('dim').style.opacity = ((255 - a) / 255 * .85).toFixed(2); return 1;
    } return 0; }};
  let ask = '';                                                                     // Bluetooth, full screen and saving are only allowed right after a tap, so they wait until the tap has been handled
  function asked() { const q = ask; ask = ''; if (q === 'connect') connect(); if (q === 'full') full(); if (q === 'export') exportRides(); }

  // ---------------------------------------------------------------- the screen: real pixels, but never more than the phone can draw in time
  const safe = s => parseFloat(getComputedStyle($('safe')).getPropertyValue('padding-' + s)) || 0;
  function size() {
    const w = cv.clientWidth || innerWidth, h = cv.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, 2.5) * scale; H = Math.round(h * d); W = x.size(Math.round(w * d), H, safe('top') * d, safe('bottom') * d); if (W * H > 3.3e6) { scale *= .9; size(); return; } cv.width = W; cv.height = H; imgKey = '';
  }
  function draw(dt) {
    const t = performance.now(), p = x.frame(dt, Math.round(1000 / Math.max(16, gap))); if (p) { const k = p + '/' + x.memory.buffer.byteLength + '/' + W + '/' + H; if (k !== imgKey || !img.data.length) { img = new ImageData(new Uint8ClampedArray(x.memory.buffer, p, W * H * 4), W, H); imgKey = k; } const a = x.rows(0), b = x.rows(1); g.putImageData(img, 0, 0, 0, a, W, b - a); }
    cost += (performance.now() - t - cost) * .05;
  }
  let last = 0, gap = 33, slow = 0;
  function loop(now) {
    requestAnimationFrame(loop); if (!x || document.hidden) return; const want = cost < 8 ? 15 : 30; if (now - last < want - 2) return; const dt = Math.min(.25, (now - last) / 1000); gap += ((now - last) - gap) * .1; last = now; link(now); draw(dt); if (saveAt && now > saveAt) save(); if (hold && !hold.used && !hold.far) { const n = x.need(hold.x, hold.y); if (n && now - hold.t > n * 1000) { hold.used = true; x.hold(); } }
    if (cost > 24) { if (++slow > 60 && scale > .55) { slow = 0; scale *= .82; cost = 12; size(); } } else slow = 0; nav();
  }
  // ---------------------------------------------------------------- the finger
  let hold = null; const at = e => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * W), Math.round((e.clientY - r.top) / r.height * H)]; };
  cv.addEventListener('pointerdown', e => { if (!x || e.button) return; const [X, Y] = at(e); hold = {x: X, y: Y, cx: e.clientX, cy: e.clientY, t: performance.now(), used: false, far: false}; x.touch(1); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
  cv.addEventListener('pointermove', e => { if (!hold || hold.used) return; const dx = e.clientX - hold.cx, dy = e.clientY - hold.cy; if (Math.hypot(dx, dy) > 12) hold.far = true; if (Math.abs(dx) > 55 && Math.abs(dy) < Math.abs(dx) * .7) { hold.used = true; x.swipe(dx > 0 ? 1 : -1); } else if (dy > 70 && Math.abs(dx) < dy * .6 && x.get(10)) { hold.used = true; x.page(RIDE); } });
  cv.addEventListener('pointerup', () => { if (hold && !hold.used && !hold.far) x.tap(hold.x, hold.y); hold = null; x && x.touch(0); asked(); if (x && x.get(5) && started) awake(); });
  cv.addEventListener('pointercancel', () => { hold = null; x && x.touch(0); }); cv.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => { if (!x || !started || e.ctrlKey || e.metaKey) return; if (e.key === 'Escape' || e.key === 'Backspace') x.back(); else if (e.key === 'ArrowLeft') x.swipe(1); else if (e.key === 'ArrowRight') x.swipe(-1); else if (e.key === 'Enter' && e.target === document.body) x.page(x.get(0) === RIDE ? 1 : RIDE); });
  // the phone's back button closes the menu instead of the app
  let deep = false; function nav() { const d = x.get(0) !== RIDE && x.get(0) !== BOOT; if (d && !deep) { deep = true; try { history.pushState({menu: 1}, ''); } catch (e) {} } else if (!d && deep) deep = false; }
  addEventListener('popstate', () => { if (deep) { x.back(); deep = false; } });

  // ---------------------------------------------------------------- the scooter
  let dev = null, wr = null, want = false, tries = 0, timer = 0, dataAt = 0, state = OFF, lastA = 0, lastAat = 0, odd = 0;
  const set = (s, joining) => { state = s; if (x) x.link(s, joining ? 1 : 0); };
  function packet(d) {                                                              // the same reading as on the board (src/g2_ble.h and onG2 in src/os2/main.cpp)
    if (d.length !== 20 || !x) return; const u = i => d[i] | d[i + 1] << 8, now = performance.now(); let v, volt = 0, load, flags;
    if (d[0] === 0x27 && d[1] === 0x22) { const k = u(12); if (k > 120) return; v = u(10) * 25 / 529; if (Math.abs(v - k) > 2) v = k; volt = u(4) / 100; if (!(volt > 20 && volt < 80)) volt = 0; load = u(6); flags = d[18]; if (k > 5 && lastAat && now - lastAat < 1000) { if (Math.abs(lastA - k) > 8) { if (odd < 9) odd += 3; } else if (odd) odd--; } }
    else if (d[0] === 0xF2 && d[1] === 0xB0) { v = u(13) * 25 / 529; load = u(5); flags = d[17]; lastA = v; lastAat = now; if (odd >= 6) v = -1; } else return;
    if (v > 120) return; x.data(v, volt, load, flags & 8 ? 1 : 0); dataAt = now; tries = 0; if (want && state !== LIVE) { set(LIVE); started = true; panel(false); }
  }
  function link(now) { if (state === LIVE && now - dataAt > 3000) set(NODATA); }
  async function connect(all) {
    if (!navigator.bluetooth) { panel(true); return; } let d; try { d = await navigator.bluetooth.requestDevice(all ? {acceptAllDevices: true, optionalServices: [0xfff0]} : {filters: [{services: [0xfff0]}, {namePrefix: 'G2'}, {namePrefix: 'KUKIRIN'}], optionalServices: [0xfff0]}); } catch (e) { if (e.name !== 'NotFoundError') note(e.message); return; }
    if (dev && dev !== d) { want = false; try { dev.gatt.disconnect(); } catch (e) {} } dev = d; name(d.name); d.removeEventListener('gattserverdisconnected', lost); d.addEventListener('gattserverdisconnected', lost); want = true; tries = 0; x.leave(); set(SEARCH, true); start(); gatt();
  }
  function lost() { wr = null; if (!want) return; set(SEARCH, true); x.say(0); later(); }
  function later() { clearTimeout(timer); if (want) timer = setTimeout(gatt, Math.min(8000, 700 * 2 ** tries++)); }
  async function gatt() {
    if (!want || !dev) return; set(SEARCH, true);
    try { const s = await (await dev.gatt.connect()).getPrimaryService(0xfff0), n = await s.getCharacteristic(0xfff2); n.addEventListener('characteristicvaluechanged', e => { const v = e.target.value; packet(new Uint8Array(v.buffer, v.byteOffset, v.byteLength)); }); await n.startNotifications(); try { wr = await s.getCharacteristic(0xfff1); } catch (e) { wr = null; } dataAt = performance.now(); if (state !== LIVE) set(NODATA); } catch (e) { if (tries === 2) x.say(2); later(); }
  }
  let sending = Promise.resolve(); function send(b) { if (!wr || !want) return 0; const c = wr, d = Uint8Array.from(b); sending = sending.then(() => c.properties.writeWithoutResponse && c.writeValueWithoutResponse ? c.writeValueWithoutResponse(d) : c.writeValue(d)).catch(() => x.say(1)); return 1; }
  function drop() { want = false; clearTimeout(timer); wr = null; try { dev && dev.gatt.connected && dev.gatt.disconnect(); } catch (e) {} set(OFF); }
  function name(n) { const a = new Uint8Array(x.memory.buffer, x.name(), 24); a.fill(0); a.set(new TextEncoder().encode((n || 'G2').replace(/[^ -~]/g, '')).slice(0, 22)); }

  // ---------------------------------------------------------------- keeping everything on this phone
  function save() { saveAt = 0; if (!x) return; const p = x.keep(), b = new Uint8Array(x.memory.buffer, p, x.keepSize()); let s = ''; for (let i = 0; i < b.length; i += 4096) s += String.fromCharCode(...b.subarray(i, i + 4096)); store.set(KEY, JSON.stringify({at: Date.now(), d: btoa(s)})); }
  function load() {
    try { const k = JSON.parse(store.get(KEY)); if (k) { const s = atob(k.d); if (s.length === x.keepSize()) { const b = new Uint8Array(x.memory.buffer, x.room(), s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return x.restore(Date.now() - k.at > 18e5 ? 1 : 0); } } } catch (e) {} return 0;
  }
  setInterval(() => { if (x && state === LIVE && x.get(4)) save(); }, 10000); addEventListener('pagehide', () => x && save()); document.addEventListener('visibilitychange', () => { if (document.hidden) x && save(); else { last = performance.now(); if (started && x.get(5)) awake(); } });
  async function exportRides() {
    const l = rides(); if (!l.length) return; const two = n => String(n).padStart(2, '0'), f = t => { const d = new Date(t); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`; }; const csv = 'ride,finished,distance_km,time_s,average_kmh,top_kmh\n' + l.map(r => [r.n, f(r.at), r.km.toFixed(2), r.s, r.avg, r.top].join()).join('\n') + '\n', file = new File([csv], 'torq-rides.csv', {type: 'text/csv'});
    try { if (navigator.canShare && navigator.canShare({files: [file]}) && matchMedia('(pointer: coarse)').matches) { await navigator.share({files: [file]}); return; } } catch (e) { if (e.name === 'AbortError') return; } const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = 'torq-rides.csv'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); x.say(3);
  }
  // ---------------------------------------------------------------- the screen stays on, and full screen
  let lock = null, busy = false; async function awake() { if (!('wakeLock' in navigator) || (lock && !lock.released) || busy || document.hidden) return; busy = true; try { lock = await navigator.wakeLock.request('screen'); } catch (e) {} busy = false; } function asleep() { try { lock && lock.release(); } catch (e) {} lock = null; }
  const root = document.documentElement; async function full() { try { if (document.fullscreenElement) await document.exitFullscreen(); else await root.requestFullscreen({navigationUI: 'hide'}); } catch (e) {} } document.addEventListener('fullscreenchange', () => { x && x.set(2, document.fullscreenElement ? 1 : 0); setTimeout(size, 60); });

  // ---------------------------------------------------------------- the panel you see first
  const P = $('panel'); function panel(on) { if (on) { P.hidden = false; requestAnimationFrame(() => P.classList.add('on')); } else { P.classList.remove('on'); setTimeout(() => { P.hidden = true; }, 450); } }
  function note(t) { const n = $('note'); n.textContent = t || ''; n.hidden = !t; }
  function start() { if (started) return; started = true; panel(false); x.boot(); if (x.get(5)) awake(); }
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  $('go').addEventListener('click', () => connect(false)); $('demo').addEventListener('click', () => { x.leave(); start(); x.demo(1); x.boot(); }); $('all').addEventListener('click', () => connect(true));
  if (!navigator.bluetooth) { $('go').disabled = true; $('all').hidden = true; $('hint').innerHTML = ios ? '<b>On an iPhone</b>, Safari can\'t use Bluetooth. Install the free <a href="https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055">Bluefy browser</a> and open this page in it.' : 'This browser can\'t use Bluetooth. Open this page in <b>Chrome</b> on Android, or in Chrome or Edge on a computer.'; }

  // ---------------------------------------------------------------- start
  async function pictures() {                                                       // the large scooter pictures for Drive and X-ray. Everything works without them, only the scooter is missing until they are here
    const put = (i, b, w, h) => { const p = x.memory.grow(Math.ceil(b.length / 65536)) * 65536; new Uint8Array(x.memory.buffer).set(b, p); x.tex(i, p, w, h); imgKey = ''; }, get = async f => { const b = await createImageBitmap(await (await fetch((A.base || '') + 'art/' + f)).blob()), c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const q = c.getContext('2d', {willReadFrequently: true}); q.drawImage(b, 0, 0); return [q, b.width, b.height]; }, art = A.art || '';
    for (const [i, f] of ['behind_day', 'behind_night', 'parked_day', 'parked_night'].entries()) { const [q, w, h] = await get(art + f + '.webp'), d = q.getImageData(0, 0, w, h).data; for (let k = 0; k < d.length; k += 4) { const a = d[k + 3]; d[k] = d[k] * a / 255; d[k + 1] = d[k + 1] * a / 255; d[k + 2] = d[k + 2] * a / 255; } put(i, d, w, h); }
    const [q] = await get('xray.webp'), L = await (await fetch((A.base || '') + 'art/xray.json')).json(); for (const [i, X, Y, w, h] of L) { const d = q.getImageData(X, Y, w, h).data, o = new Uint8Array(w * h); for (let k = 0; k < o.length; k++) o[k] = d[k * 4]; put(i, o, w, h); }
  }
  (async () => {
    try { const r = await fetch((A.base || '') + (A.wasm || 'ride.wasm') + '?v=' + (window.TORQ_RIDE || '')); if (!r.ok) throw Error(r.status); x = (await WebAssembly.instantiate(await r.arrayBuffer(), {env})).instance.exports; } catch (e) { note('TORQ Ride couldn\'t start in this browser. ' + e.message); return; }
    let odo = 0; try { odo = +(JSON.parse(store.get('torq-app-ride')) || {}).odo || 0; } catch (e) {} x.init(odo); const known = load(); x.set(0, navigator.bluetooth ? 1 : 0); x.set(1, root.requestFullscreen ? 1 : 0); x.set(3, rides().length); env.host(10, x.get(2)); const m = location.hash.match(/look=([\w-]+)/); if (m) { const k = LOOKS.findIndex(l => l.toLowerCase() === m[1].toLowerCase()); if (k >= 0) x.look(k); } else if (A.look !== undefined && !known) x.look(A.look);
    size(); addEventListener('resize', size); addEventListener('orientationchange', () => setTimeout(size, 200)); x.demo(1); x.page(RIDE); window.TORQ = {x, packet: d => { want = true; packet(Uint8Array.from(d)); }, start, state: () => state, size}; requestAnimationFrame(loop); root.classList.add('ready'); pictures().catch(e => console.warn('pictures', e));
  })();
  if ('serviceWorker' in navigator) { const had = !!navigator.serviceWorker.controller; let done = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !done && !started) { done = true; location.reload(); } }); navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {}); }
})();
