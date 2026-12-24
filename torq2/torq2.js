// Runs TORQ 2.0 on a <canvas>. torq2.wasm is made from the firmware's own source (src/os2), so this is what the board draws.
// Torq2(canvas, {url, look: 0-5, first: show the welcome}) -> {look(k), light(on), speed(v or -1), button(), get(k), onchange, stop()}
window.Torq2 = async (cv, o = {}) => {
  const env = {sinf: Math.sin, cosf: Math.cos, expf: Math.exp, fmodf: (a, b) => a % b}, file = await fetch(o.url || 'torq2.wasm'); if (!file.ok) throw Error('torq2.wasm: ' + file.status);
  const x = (await WebAssembly.instantiate(await file.arrayBuffer(), {env})).instance.exports; x.init(o.look || 0, o.first ? 1 : 0);
  const Z = o.zoom || 3, small = document.createElement('canvas'); small.width = 320; small.height = 240; cv.width = 320 * Z; cv.height = 240 * Z;   // square pixels, then the page scales it smoothly
  const s = small.getContext('2d'), g = cv.getContext('2d', {alpha: false}); g.imageSmoothingEnabled = false; let img, v = -1, last = 0, fps = 30, id = 0, seen = '', on = true;
  const api = {x, look: k => x.look(k), light: k => x.light(k ? 1 : 0), speed: k => { v = k; }, button: l => x.button(l ? 1 : 0), get: k => x.get(k), onchange: null, stop() { on = false; cancelAnimationFrame(id); }, start() { if (!on) { on = true; last = 0; id = requestAnimationFrame(step); } }};
  function draw(dt) { const p = x.frame(dt, v, Math.round(fps)); if (p) { img = img || new ImageData(new Uint8ClampedArray(x.memory.buffer, p, 307200), 320, 240); s.putImageData(img, 0, 0); g.drawImage(small, 0, 0, cv.width, cv.height); }
    const now = [x.get(0), x.get(1), x.get(2), x.get(4)].join(); if (now !== seen) { seen = now; cv.style.filter = x.get(2) < 255 ? `brightness(${x.get(2) / 255})` : ''; api.onchange && api.onchange({page: x.get(0), look: x.get(1), light: x.get(4)}); } }
  function step(t) { id = requestAnimationFrame(step); if (!last) { last = t; return; } const dt = (t - last) / 1000; if (dt < .031) return; last = t; if (dt > .3) return; fps += (1 / dt - fps) * .05; if (down && !used) { const n = x.need(down.x, down.y); if (n && t - down.t > n * 1000 && !down.far) { used = true; x.hold(down.x, down.y); } } draw(dt); }   // 30 pictures a second, like the board at its best
  let down = null, used = false; const at = e => { const r = cv.getBoundingClientRect(); return {x: Math.round((e.clientX - r.left) / r.width * 320), y: Math.round((e.clientY - r.top) / r.height * 240)}; };
  cv.addEventListener('pointerdown', e => { if (e.button) return; const p = at(e); down = {x: p.x, y: p.y, t: performance.now(), far: false}; used = false; x.touch(1); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
  cv.addEventListener('pointermove', e => { if (!down || used) return; const p = at(e), dx = p.x - down.x, dy = p.y - down.y; if (Math.abs(dx) > 12 || Math.abs(dy) > 12) down.far = true; if (Math.abs(dx) > 60 && Math.abs(dy) < Math.abs(dx) * 2 / 3) { used = true; x.swipe(dx > 0 ? 1 : -1); } });
  cv.addEventListener('pointerup', e => { if (down && !used) { const p = at(e); if (Math.hypot(p.x - down.x, p.y - down.y) < 30) x.tap(down.x, down.y); } down = null; x.touch(0); }); cv.addEventListener('pointercancel', () => { down = null; x.touch(0); }); cv.addEventListener('contextmenu', e => e.preventDefault());
  draw(.02); id = requestAnimationFrame(step); return api;
};
