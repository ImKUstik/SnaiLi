/* ====== ПОЛЗАНИЕ ПО СТЕНКАМ И ПОТОЛКУ ====== */
const WALL = (function () {
  const Wl = { on: false, tok: 0, raf: 0 }, $e = id => document.getElementById(id), P2 = Math.PI, DS = 4;
  function loop(W, H) {
    const L = W * .06, R = W * .94, T = H * .07, B = H * .86, rc = Math.min(W, H) * .21, pts = [];
    const seg = (x0, y0, x1, y1, nx, ny, tag) => { const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / DS)), tx = (x1 - x0) / len, ty = (y1 - y0) / len; for (let i = 0; i < n; i++) pts.push({ x: x0 + (x1 - x0) * i / n, y: y0 + (y1 - y0) * i / n, tx, ty, nx, ny, tag }); };
    const arc = (cx, cy, a0, a1) => { const n = Math.max(4, Math.round(Math.abs(a1 - a0) * rc / DS)), s = Math.sign(a1 - a0); for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, ca = Math.cos(a), sa = Math.sin(a); pts.push({ x: cx + ca * rc, y: cy + sa * rc, tx: -sa * s, ty: ca * s, nx: -ca, ny: -sa, tag: 'c' }); } };
    seg(L, B - rc, L, T + rc, 1, 0, 'L'); arc(L + rc, T + rc, P2, P2 * 1.5); seg(L + rc, T, R - rc, T, 0, 1, 'T'); arc(R - rc, T + rc, -P2 / 2, 0); seg(R, T + rc, R, B - rc, -1, 0, 'R'); arc(R - rc, B - rc, 0, P2 / 2); seg(R - rc, B, L + rc, B, 0, -1, 'F'); arc(L + rc, B - rc, P2 / 2, P2);
    const idx = tag => { let a = -1, b = -1; pts.forEach((q, i) => { if (q.tag === tag) { if (a < 0) a = i; b = i; } }); return [a, b]; };
    return { pts, N: pts.length, L, R, T, B, L_: idx('L'), R_: idx('R'), F_: idx('F') };
  }
  const mod = (n, N) => ((n % N) + N) % N;
  Wl.start = function () {
    if (Wl.on || typeof S === 'undefined' || !S) return false; const p = P(), sp = SP[p.sp], box = $e('snailbox'), t = $e('terr');
    if (!box || !t || p.sleep || SS.busy || SS.hide || (p.sp === 'stunt' ? (p.energy < 8 || p.hunger < 8) : (p.mood < 28 || p.energy < 14)) || (sp.climb || 1) < .2 || document.hidden || !$e('modal').hidden || !RS.cv) return false;
    const W = t.clientWidth, H = t.clientHeight, G = loop(W, H), N = G.N, dir = box.classList.contains('left') ? 1 : -1, x0 = SS.x / 100 * W;
    let i0 = G.F_[0], bd = 1e9; for (let i = G.F_[0]; i <= G.F_[1]; i++) { const d = Math.abs(G.pts[i].x - x0); if (d < bd) { bd = d; i0 = i; } }
    const isS = p.sp === 'stunt' && stuntStage(p) >= 1; if (isS) { stuntDrain(p, 3, 3.5); save(); } const lap = (sp.climb || 1) >= .6 && Math.random() < (isS ? .65 : .35), wallLen = G.L_[1] - G.L_[0] + 1, up = Math.max(20, Math.round(wallLen * (.3 + Math.random() * .7) * Math.min(1, sp.climb || 1))), legs = [];
    if (dir === 1) {
      if (lap) { legs.push({ to: N + G.F_[0] + Math.floor(Math.random() * Math.max(1, i0 - G.F_[0])), d: 1, pause: 1600, hide: true, say: 'Ура, весь потолок мой! 🌿' }); }
      else { legs.push({ to: N + G.L_[0] + up, d: 1, pause: 2200, hide: Math.random() < .5, say: 'Какой отсюда вид! ✨' }); legs.push({ to: i0 - 10, d: -1 }); }
    } else {
      if (lap) { legs.push({ to: i0 - N + 1 + Math.floor(Math.random() * Math.max(1, G.F_[1] - i0)), d: -1, pause: 1600, hide: true, say: 'Ух, головокружительно! 🌀' }); }
      else { legs.push({ to: G.R_[1] - up, d: -1, pause: 2200, hide: Math.random() < .5, say: 'Какой отсюда вид! ✨' }); legs.push({ to: i0 + 10, d: 1 }); }
    }
    Wl.G = G; Wl.u = i0; Wl.d = dir; Wl.legs = legs; Wl.leg = 0; Wl.wait = 0; Wl.on = true; Wl.tok++; const tok = Wl.tok;
    SS.busy = true; clearTimeout(wTimer); box.classList.remove('left'); box.style.transition = 'none'; box.style.bottom = 'auto'; box.style.transformOrigin = '50% 100%'; Wl.sp = sp; Wl.W = W; Wl.last = performance.now(); Wl.sc = 1; Wl.tx = 0;
    const lf = i0 >= 0 ? 1 : 1; SS.crawl = true; render();
    Wl.trail = []; Wl.dpr = Math.min(devicePixelRatio || 1, 1.5);
    { const ov = document.createElement('canvas'); ov.width = Math.round(W * Wl.dpr); ov.height = Math.round(H * Wl.dpr); ov.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:7;filter:drop-shadow(0 6px 5px rgba(0,0,0,.35))'; t.appendChild(ov); Wl.ov = ov; box.classList.add('warp'); }
    const step = now => {
      if (!Wl.on || Wl.tok !== tok) return; Wl.raf = requestAnimationFrame(step); const dt = Math.min(.05, (now - Wl.last) / 1000); Wl.last = now;
      if (P().sleep) { Wl.abort(); return; }
      const lg = Wl.legs[Wl.leg];
      if (Wl.wait > 0) { Wl.wait -= dt; if (Wl.wait <= 0) { SS.hide = false; SS.crawl = true; if (!Wl.legs[Wl.leg + 1]) { Wl.finish(); return; } Wl.leg++; Wl.d = Wl.legs[Wl.leg].d; } }
      else if (lg) {
        const v = Wl.W * .075 * Math.max(.5, Math.min(1.1, 1.15 - (Wl.sp.wt || 30) / 900)) * spdMul() / DS; Wl.u += Wl.d * v * dt;
        if (P().sp === 'stunt' && stuntStage(P()) >= 2 && Wl.onFloor && !Wl.jt) { Wl.jt = 1; if (Math.random() < .5 && box.animate) { box.animate([{ translate: '0 0' }, { translate: '0 -' + Math.round(Wl.W * .13) + 'px', offset: .5 }, { translate: '0 0' }], { duration: 650, easing: 'ease-out' }); try { A.sfx('pop'); } catch (e) { } } setTimeout(() => { Wl.jt = 0; }, 900); }
        if ((Wl.d > 0 && Wl.u >= lg.to) || (Wl.d < 0 && Wl.u <= lg.to)) { Wl.u = lg.to; SS.crawl = false; if (lg.pause) { Wl.wait = lg.pause / 1000; if (lg.hide) SS.hide = true; if (lg.say) say(lg.say, 2400); } else { if (!Wl.legs[Wl.leg + 1]) { Wl.finish(); return; } Wl.leg++; Wl.d = Wl.legs[Wl.leg].d; SS.crawl = true; } }
      }
      place(); warp();
    };
    function ptAt(G, f) { const i = Math.floor(f), q = f - i, a = G.pts[mod(i, N)], b = G.pts[mod(i + 1, N)]; return { x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q, tx: a.tx, ty: a.ty, nx: a.nx, ny: a.ny }; }
    function warp() {
      const cv = RS.cv, ov = Wl.ov, G = Wl.G; if (!cv || !ov || !cv.width) return; const g = ov.getContext('2d'), dp = Wl.dpr; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, ov.width, ov.height);
      const w = cv.width, h = cv.height, k = w / 440, cssK = (cv.clientWidth / w) * Wl.sc, ox = w / 2 - 12 * k, oy = h - 14 * k, d = Wl.d, u = Wl.u;
      /* слизистый след */
      Wl.trail.push(u); if (Wl.trail.length > 400) Wl.trail.shift();
      g.lineCap = 'round'; g.lineJoin = 'round'; for (let j = Wl.trail.length - 2, n = 0; j > 0 && n < 90; j -= 2, n++) { const p0 = ptAt(G, Wl.trail[j]), p1 = ptAt(G, Wl.trail[j + 1]); g.strokeStyle = `rgba(235,250,255,${Math.max(0, .26 - n * .0028)})`; g.lineWidth = 5 * dp; g.beginPath(); g.moveTo(p0.x * dp, p0.y * dp); g.lineTo(p1.x * dp, p1.y * dp); g.stroke(); }
      const rs_ = RS.lastRes, shX = ox + (rs_ ? (rs_.shellC[0] + 24) * k : 40 * k), s00 = (shX - ox) * cssK;
      /* изгиб тела: чем он сильнее, тем дальше назад отодвигаем панцирь, чтобы он не давил на голову */
      const pa = ptAt(G, u + d * (s00 + 95) / DS), pb = ptAt(G, u + d * (s00 - 95) / DS); let bend = Math.abs(Math.atan2(pa.tx * pb.ty - pa.ty * pb.tx, pa.tx * pb.tx + pa.ty * pb.ty)); Wl.bend = (Wl.bend || 0) + (bend - (Wl.bend || 0)) * .12; const SH = Math.min(1, Wl.bend / 1.2) * 50 * Wl.sc;
      const wf = s => { const q = (s - s00) / 60; return q < -1 ? Math.max(0, 1 + (q + 1) / 1.7) : q > 1 ? Math.max(0, 1 - (q - 1) / 1.7) : 1; }, F = s => s - SH * wf(s);
      const s0 = F(s00), pc = ptAt(G, u + d * s0 / DS), T0 = [pc.tx * d, pc.ty * d], STEP = 2;
      for (let sx = 0; sx < w; sx += STEP) {
        const s_ = (sx - ox) * cssK, s = F(s_), fp = Math.max(.7, Math.min(1.4, (F(s_ + 2) - F(s_ - 2)) / 4)), pp = ptAt(G, u + d * s / DS); let Tx = pp.tx * d, Ty = pp.ty * d, px = pp.x, py = pp.y;
        const dd = Math.abs(s_ - s00) / cssK, wg = .62 * (1 - Math.max(0, Math.min(1, (dd - 66) / 46)));
        if (wg > 0) { const rx = pc.x + T0[0] * (s - s0), ry = pc.y + T0[1] * (s - s0); px += (rx - px) * wg; py += (ry - py) * wg; Tx += (T0[0] - Tx) * wg; Ty += (T0[1] - Ty) * wg; const L = Math.hypot(Tx, Ty) || 1; Tx /= L; Ty /= L; }
        let nx = pp.nx, ny = pp.ny; { const cx = -Ty, cy = Tx; const sg = (cx * nx + cy * ny) >= 0 ? 1 : -1; nx = cx * sg; ny = cy * sg; }
        const stretch = 1 + .06 * Math.sin(u * .35 - s * .05) * (SS.crawl ? 1 : 0);
        g.setTransform(Tx * cssK * dp * stretch * fp, Ty * cssK * dp * stretch * fp, -nx * cssK * dp, -ny * cssK * dp, px * dp, py * dp);
        g.drawImage(cv, sx, 0, STEP + 1, h, 0, -oy, STEP + 1, h);
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
    }
    function place() {
      const G = Wl.G, i = Math.floor(Wl.u), f = Wl.u - i, a = G.pts[mod(i, N)], b = G.pts[mod(i + 1, N)], x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f;
      const tx = a.tx * Wl.d, ty = a.ty * Wl.d, det = tx * (-a.ny) - (-a.nx) * ty, ang = Math.atan2(ty, tx) * 180 / P2;
      const onFloor = a.tag === 'F', sc = 1; Wl.sc += (sc - Wl.sc) * .12;
      Wl.x = x; box.style.left = x.toFixed(1) + 'px'; box.style.top = y.toFixed(1) + 'px'; box.style.transform = `translate(-50%,-100%) rotate(${ang.toFixed(1)}deg)${det < 0 ? ' scaleY(-1)' : ''} scale(${Wl.sc.toFixed(3)})`; Wl.x = x; Wl.onFloor = onFloor; Wl.tagNow = a.tag;
    }
    Wl.raf = requestAnimationFrame(step); return true;
  };
  function restore() {
    const box = $e('snailbox'), W = Wl.W || 600; let x = Wl.x == null ? W / 2 : Wl.x; x = Math.max(W * .12, Math.min(W * .88, x));
    box.style.cssText = box.style.cssText.replace(/(left|top|bottom|transform|transform-origin|transition)[^;]*;?/g, ''); box.style.left = (x / W * 100) + '%'; box.style.transition = 'none'; SS.x = x / W * 100;
    box.classList.toggle('left', Wl.d > 0); box.classList.remove('warp'); if (Wl.ov) { Wl.ov.remove(); Wl.ov = null; }
  }
  Wl.finish = function () { if (!Wl.on) return; Wl.on = false; cancelAnimationFrame(Wl.raf); restore(); SS.crawl = false; SS.hide = false; SS.busy = false; render(); wTimer = setTimeout(wander, rnd(2500, 6000)); };
  Wl.abort = function () { if (!Wl.on) return; Wl.on = false; Wl.tok++; cancelAnimationFrame(Wl.raf); restore(); SS.crawl = false; SS.hide = false; if (SS.busy && !SS.keepBusy) SS.busy = false; };
  return Wl;
})();
function climbReset() { WALL.abort(); }
function wander() {
  clearTimeout(wTimer);
  if (WALL.on) { wTimer = setTimeout(wander, 3000); return; }
  { const pp = P(); if (Math.random() < (pp.sp === 'stunt' && stuntStage(pp) >= 1 ? .6 : .36) && WALL.start()) return; }
  if (typeof stuntWander === 'function' && stuntWander()) return;
  wanderOld();
}

/* ====== ЯЙЦО, ПОМЁТ, ВЕС ====== */
const HATCH = {
  show(p, done) {
    const o = document.createElement('div'); o.id = 'hatch'; o.innerHTML = `<div class="hbox"><div class="egg"><i></i></div><h3>Что-то шевелится…</h3><p>Нажимай на яйцо, чтобы помочь!</p><div class="hb"><b></b></div></div>`;
    document.body.appendChild(o); let n = 0; const egg = o.querySelector('.egg'), bar = o.querySelector('.hb b'), h3 = o.querySelector('h3'); const NEED = 6;
    const crack = () => { n++; egg.classList.remove('shake'); void egg.offsetWidth; egg.classList.add('shake'); egg.dataset.c = Math.min(4, Math.floor(n / NEED * 5)); bar.style.width = (n / NEED * 100) + '%'; try { A.sfx('tap') } catch (e) { } if (n >= NEED) { egg.onclick = null; egg.classList.add('pop'); h3.textContent = 'Привет, мир! 🐌'; try { A.sfx('win') } catch (e) { } setTimeout(() => { o.classList.add('out'); setTimeout(() => { o.remove(); done && done() }, 500) }, 900) } };
    egg.onclick = crack; setTimeout(() => { if (o.parentNode && n < NEED) { n = NEED - 1; crack() } }, 14000);
  }
};
const WASTE = {
  n(p) { return clamp(Math.floor((88 - p.clean) / 11), 0, 6) },
  draw(p) {
    const t = document.getElementById('terr'); if (!t) return; let w = document.getElementById('waste'); if (!w) { w = document.createElement('div'); w.id = 'waste'; t.appendChild(w); }
    const n = WASTE.n(p); if (w.dataset.n == n && w.dataset.sp == p.sp) return; w.dataset.n = n; w.dataset.sp = p.sp; w.innerHTML = '';
    for (let i = 0; i < n; i++) { const b = document.createElement('button'); b.className = 'drop'; b.textContent = '💩'; b.style.left = (10 + (i * 37 + 13) % 78) + '%'; b.style.setProperty('--r', ((i * 53) % 40 - 20) + 'deg'); b.title = 'Убрать'; b.onclick = e => { e.stopPropagation(); const q = P(); q.clean = clamp(q.clean + 8); try { A.sfx('tap') } catch (x) { } b.classList.add('gone'); setTimeout(() => { w.dataset.n = -1; try { render() } catch (x) { } }, 260); try { toast('Чисто! ✨') } catch (x) { } }; w.appendChild(b); }
  }
};

/* ====== ЖИВОЙ ФОН (параллакс от мыши) и цветные эмодзи на canvas ====== */
const LIVE = (function () {
  const L = { m: { x: .5, y: .4, px: -1, py: -1 } };
  addEventListener('pointermove', e => { L.m.x = e.clientX / innerWidth; L.m.y = e.clientY / innerHeight; L.m.px = e.clientX; L.m.py = e.clientY; const bg = document.getElementById('pageBg'), fx = document.getElementById('pageFx'); if (bg) bg.style.transform = `translate(${(.5 - L.m.x) * 28}px,${(.5 - L.m.y) * 18}px) scale(1.06)`; if (fx) fx.style.transform = `translate(${(.5 - L.m.x) * 54}px,${(.5 - L.m.y) * 34}px) scale(1.1)`; }, { passive: true });
  const ft = CanvasRenderingContext2D.prototype.fillText, RE = /\p{Extended_Pictographic}/u;
  CanvasRenderingContext2D.prototype.fillText = function (t, x, y, w) { if (typeof t === 'string' && RE.test(t) && this.font.indexOf('Noto Color') < 0) { const f = this.font; try { this.font = f + ',"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji"'; } catch (e) { } ft.call(this, t, x, y, w); this.font = f; return; } return ft.call(this, t, x, y, w); };
  L.preload = () => { try { let s = '🐌🌿🍃💧'; if (typeof FOODS !== 'undefined') for (const k in FOODS) s += FOODS[k].e; document.fonts.load('32px "Noto Color Emoji"', s); [...s].forEach(ch => document.fonts.load('32px "Noto Color Emoji"', ch)); } catch (e) { } };
  setTimeout(L.preload, 800);
  return L;
})();

TS.page();

