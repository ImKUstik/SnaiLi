/* ---- рисование: ливрея на раковине, двигатель, шлем ---- */
(function () {
  const hexPat = (() => { const c = document.createElement('canvas'); c.width = 12; c.height = 20.78 | 0 || 21; const g = c.getContext('2d'); g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = 1; const r = 6, h = Math.sqrt(3) * r; g.beginPath(); [[6, 0], [12, h / 2], [12, h * 1.5], [6, h * 2], [0, h * 1.5], [0, h / 2]].forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.stroke(); return c; })();
  const chrome = (g, x0, y0, x1, y1) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, '#f6fafc'); q.addColorStop(.45, '#9aa6ae'); q.addColorStop(1, '#4d565c'); return q; };
  function flame(g, len, wid, t) {
    if (len < 3) return; g.save(); g.globalCompositeOperation = 'lighter'; const j = k => 1 + .14 * Math.sin(t * 60 + k * 2.1);
    [[1, 'rgba(255,80,10,.6)'], [.7, 'rgba(255,170,40,.8)'], [.42, 'rgba(255,240,170,.92)'], [.2, 'rgba(170,220,255,.95)']].forEach(([k, col], i) => { const L = len * k * j(i), w = wid * k; g.fillStyle = col; g.beginPath(); g.moveTo(0, -w); g.bezierCurveTo(-L * .3, -w * 1.25, -L * .7, -w * .5, -L, 0); g.bezierCurveTo(-L * .7, w * .5, -L * .3, w * 1.25, 0, w); g.closePath(); g.fill(); });
    g.fillStyle = 'rgba(255,220,130,.95)'; for (let i = 0; i < 6; i++) { const ph = (t * 3 + i * .31) % 1; g.beginPath(); g.arc(-ph * len * 1.1, (((i * 37) % 7) / 7 - .5) * wid * 2.4 * (1 + ph), 1.3, 0, 7); g.fill(); } g.restore();
  }
  /* двигатель на панцире (масштаб сгенерирован под спрайт) */
  function engine(g, bx, by, t, mv, st) {
    g.save(); g.translate(bx, by); g.scale(.95, .95);
    const spin = t * (10 + mv * 70), pulse = .5 + .5 * Math.sin(t * 8);
    g.fillStyle = '#24150c'; g.beginPath(); g.ellipse(0, 0, 25, 7, 0, 0, 7); g.fill(); g.strokeStyle = '#c9a24a'; g.lineWidth = 2; g.stroke();
    g.translate(0, -2); g.lineCap = 'round';
    g.strokeStyle = '#2a3136'; g.lineWidth = 17; g.beginPath(); g.moveTo(-14, -26); g.lineTo(-54, -24); g.lineTo(-92, -17); g.stroke();
    g.strokeStyle = chrome(g, 0, -40, 0, -10); g.lineWidth = 12; g.beginPath(); g.moveTo(-14, -26); g.lineTo(-54, -24); g.lineTo(-92, -17); g.stroke();
    g.fillStyle = chrome(g, 0, -30, 0, -2); g.beginPath(); g.moveTo(-88, -27); g.lineTo(-102, -34); g.lineTo(-102, 0); g.lineTo(-88, -7); g.closePath(); g.fill(); g.strokeStyle = '#2a3136'; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = `rgba(255,${120 + 80 * pulse | 0},40,${.4 + .5 * (mv > .1 ? 1 : pulse * .6)})`; g.beginPath(); g.ellipse(-102, -17, 3, 13, 0, 0, 7); g.fill();
    g.fillStyle = chrome(g, -18, -50, 22, 0); g.beginPath(); g.arc(0, -24, 25, 0, 7); g.fill(); g.strokeStyle = '#2a3136'; g.lineWidth = 2.4; g.stroke();
    g.strokeStyle = 'rgba(30,40,46,.7)'; g.lineWidth = 2; g.beginPath(); for (let a = 0; a < 15; a += .15) { const r = 3 + a * 1.45; a ? g.lineTo(Math.cos(a) * r, -24 + Math.sin(a) * r) : g.moveTo(3, -24); } g.stroke();
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.fillStyle = '#39434a'; g.beginPath(); g.arc(Math.cos(a) * 20, -24 + Math.sin(a) * 20, 2.2, 0, 7); g.fill(); }
    g.fillStyle = chrome(g, 0, -42, 0, -8); g.beginPath(); g.roundRect(20, -40, 34, 32, [3, 8, 8, 3]); g.fill(); g.strokeStyle = '#2a3136'; g.lineWidth = 2; g.stroke();
    g.fillStyle = '#10161a'; g.beginPath(); g.ellipse(54, -24, 8, 14, 0, 0, 7); g.fill();
    g.strokeStyle = '#9ee8ff'; g.lineWidth = 2.2; for (let k = 0; k < 6; k++) { const a = spin + k * Math.PI / 3; g.beginPath(); g.moveTo(54, -24); g.lineTo(54 + Math.cos(a) * 7, -24 + Math.sin(a) * 13); g.stroke(); }
    g.save(); g.translate(-102, -17); flame(g, st >= 2 ? 34 + mv * 70 : 18 + mv * 46, 8 + mv * 4, t); g.restore();
    g.restore();
  }
  /* шлем */
  function helmet(g, cx, cy, t) {
    g.save(); g.translate(cx - 2, cy - 4); g.scale(1.55, 1.55);
    const q = g.createRadialGradient(-8, -12, 2, 0, 0, 30); q.addColorStop(0, '#4a5a9e'); q.addColorStop(1, '#101534');
    g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, 28, 25, -.12, 0, 7); g.fill(); g.strokeStyle = '#0a0d22'; g.lineWidth = 2; g.stroke();
    g.save(); g.beginPath(); g.ellipse(0, 0, 28, 25, -.12, 0, 7); g.clip();
    g.fillStyle = '#d3262e'; g.beginPath(); g.moveTo(-34, -6); g.lineTo(34, -22); g.lineTo(34, -12); g.lineTo(-34, 4); g.closePath(); g.fill();
    g.fillStyle = '#ffc400'; g.fillRect(-34, 6, 70, 3); g.restore();
    g.fillStyle = '#0b0f22'; g.beginPath(); g.moveTo(-4, -2); g.bezierCurveTo(8, -9, 24, -6, 27, 5); g.bezierCurveTo(20, 15, 4, 15, -4, 8); g.closePath(); g.fill(); g.strokeStyle = '#6a7ab8'; g.lineWidth = 1.4; g.stroke();
    g.fillStyle = 'rgba(160,200,255,.5)'; g.beginPath(); g.ellipse(14, -1, 8, 2.4, -.2, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-12, -14, 9, 4, -.6, 0, 7); g.fill();
    g.restore();
  }
  RS.meowT = -9;
  RS.meow = function () { RS.meowT = performance.now() / 1000; try { if (A.on) { A.tone(520, 0, .1, 'triangle', .1, 820); A.tone(820, .1, .3, 'triangle', .1, 430); A.tone(1040, .12, .22, 'sine', .035, 700); } } catch (e) { } try { say('Мяу! 🐱', 1800); } catch (e) { } };
  document.addEventListener('click', e => { try { if (e.target.closest && e.target.closest('#snailbox') && P().sp === 'cat' && !P().sleep) RS.meow(); } catch (_) { } });
  setInterval(() => { try { if (hasS() && P().sp === 'cat' && !P().sleep && !document.hidden && Math.random() < .5) RS.meow(); } catch (_) { } }, 14000);
  RS.cat = function (g, res, o) {
    const hd = res.head, t = o.t || 0, tw = Math.sin(t * 2.3) * .05 + (Math.sin(t * .7) > .96 ? .25 : 0), mw = t - RS.meowT, mo = res.mouth;
    const ear = (dx, s) => {
      g.save(); g.translate(hd[0] + dx, hd[1] - 26); g.rotate(s * (.32 + tw)); g.scale(1.15, 1.15);
      g.beginPath(); g.moveTo(-11, 2); g.quadraticCurveTo(-12, -16, 0, -30); g.quadraticCurveTo(12, -16, 11, 2); g.closePath();
      const q = g.createLinearGradient(-11, 0, 11, 0); q.addColorStop(0, '#f0a050'); q.addColorStop(1, '#d0782e'); g.fillStyle = q; g.fill(); g.strokeStyle = 'rgba(120,60,20,.7)'; g.lineWidth = 1.6; g.stroke();
      g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-6, -11, 0, -21); g.quadraticCurveTo(6, -11, 6, 0); g.closePath(); g.fillStyle = '#ffb5c2'; g.fill();
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-6, -14, 1.6, 6, .3, 0, 7); g.fill(); g.restore();
    };
    ear(-8, -1); ear(14, 1);
    /* носик и рот */
    g.fillStyle = '#ff8fa3'; g.beginPath(); g.moveTo(mo[0] + 14, mo[1] - 6); g.lineTo(mo[0] + 22, mo[1] - 6); g.lineTo(mo[0] + 18, mo[1] - 1); g.closePath(); g.fill();
    if (mw >= 0 && mw < .7) { const op = Math.sin(mw / .7 * Math.PI) * 8; g.fillStyle = '#7a2638'; g.beginPath(); g.ellipse(mo[0] + 12, mo[1] + 3, 6, 2 + op, .2, 0, 7); g.fill(); g.fillStyle = '#ff7a8f'; g.beginPath(); g.ellipse(mo[0] + 12, mo[1] + 3 + op * .5, 3.5, op * .5, .2, 0, 7); g.fill(); }
    g.save(); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 1.2; g.lineCap = 'round'; const mx = mo[0] + 20, my = mo[1] - 3; [-4, 1, 6].forEach((dy, k) => { g.beginPath(); g.moveTo(mx, my + dy * .6); g.quadraticCurveTo(mx + 14, my + dy * 1.2 - 4, mx + 26, my + dy * 1.7 - 5 + tw * 18 + (mw >= 0 && mw < .7 ? -3 : 0)); g.stroke(); }); g.restore();
  };
  RS.stunt = function (g, res, o) {
    const t = o.t || 0, st = o.stage || 0, mv = Math.min(1, o.crawl || 0), sc = res.shellC, hd = res.head;
    /* ливрея на раковине: тёмно-синяя «карбоновая» сетка, красная диагональ, жёлтая нашивка */
    g.save(); g.translate(sc[0] + 24, sc[1] + 18); g.rotate(.25); g.beginPath(); g.ellipse(0, 0, 80, 62, 0, 0, 7); g.clip(); g.rotate(-.25);
    const pat = g.createPattern(hexPat, 'repeat'); g.fillStyle = pat; g.fillRect(-90, -70, 180, 140);
    g.fillStyle = 'rgba(211,38,46,.92)'; g.beginPath(); g.moveTo(-90, -38); g.lineTo(-62, -52); g.lineTo(90, 26); g.lineTo(78, 52); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.moveTo(-72, -22); g.lineTo(-66, -28); g.lineTo(88, 50); g.lineTo(82, 56); g.closePath(); g.fill();
    g.save(); g.translate(14, -6); g.rotate(-.22); g.fillStyle = '#ffc400'; g.strokeStyle = '#a77800'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, 27, 11, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#111'; g.font = '800 10px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ТУРБО', 0, 1); g.restore();
    const gl = g.createLinearGradient(-60, -60, 40, 20); gl.addColorStop(0, 'rgba(255,255,255,.22)'); gl.addColorStop(.5, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(-90, -70, 180, 140);
    g.restore();
    if (st >= 1) engine(g, sc[0] + 18, sc[1] - 44, t, mv, st);
    if (st >= 2) helmet(g, hd[0] - 14, hd[1] - 14, t);
  };
})();

/* ---- эволюция по часам ---- */
function xpMul() { return coinMul(); }
function stuntDrain(p, e, h) { p.energy = Math.max(0, p.energy - e * .3); p.hunger = Math.max(0, p.hunger - h * .3); }
function stuntWander() {
  try {
    const p = P(); if (!p || p.sp !== 'stunt' || p.sleep || SS.busy) return false; const st = stuntStage(p); if (st < 1 || Math.random() < .15) return false;
    if (p.energy < 8 || p.hunger < 8) { if (Math.random() < .5) toast('🏎️ Трюкач выдохлась: накорми и дай отдохнуть'); return false; }
    const x = rnd(8, 92), box = $('#snailbox'), w = $('#terr').clientWidth || 400, dur = Math.max(300, Math.abs(x - SS.x) / 100 * w / (w * .075 * spdMul()) * 1000);
    stuntDrain(p, st === 2 ? 2.4 : 1.5, st === 2 ? 2.8 : 1.9); save();
    if (st >= 2 && Math.random() < .65 && box.animate) { const n = dur > 1200 ? 2 : 1, h = ri(70, 130), kf = []; for (let i = 0; i <= n * 8; i++) { const ph = (i / 8) % 1, y = -Math.sin(Math.min(1, ph * 1) * Math.PI) * h; kf.push({ translate: '0 ' + (i % 8 === 0 && i ? 0 : y) + 'px' }); } box.animate(kf, { duration: Math.max(600, dur), easing: 'linear' }); try { A.sfx('pop'); } catch (e) { } }
    moveTo(x).then(() => { wTimer = setTimeout(wander, rnd(400, 1300)); });
    return true;
  } catch (e) { return false; }
}
function stuntCheck() {
  if (typeof hasS !== 'function' || !hasS()) return;
  Object.keys(S.pets || {}).forEach(k => {
    const p = S.pets[k]; if (p.sp !== 'stunt') return; const st = stuntStage(p), seen = p.sst || 0;
    if (st > seen) {
      p.sst = st; save(); try { render(); } catch (e) { }
      if (P() === p) { A.sfx('win'); toast(st === 1 ? '🏎️ Из панциря вырос двигатель! Монеты ×4' : '⛑️ Шлем! Теперь она умеет прыгать!', 'gold'); try { hist(st === 1 ? 'Трюкач: вырос двигатель' : 'Трюкач: появился шлем, монеты ×4'); } catch (e) { } }
    }
  });
}
setInterval(stuntCheck, 5000);
/* админ: ускорить рост (добавить часы жизни) и удача */
function stuntAddHours(h) { if (!S.pets.stunt) { S.pets.stunt = newPet('stunt', pick(NAMES)); S.unl = S.unl || {}; } const p = S.pets.stunt; p.born -= h * STUNT_H; save(); try { render(); } catch (e) { } stuntCheck(); return p; }

/* ====== СВЕЧЕНИЯ И УКРАШЕНИЯ ПАНЦИРЕЙ ПО ВИДАМ ====== */
(function () {
  const TAUU = Math.PI * 2, P0 = RS.paint;
  const GLOW = { grinch: '#8aff4a', newyear: '#ff8a8a', rainbow: 'rb', crystal: '#9fdcff', golden: '#ffd24d', sakura: '#ffb0cf', jade: '#6fe0a0', amber: '#ffb040', obsidian: '#9a6bff', ghost: '#d4e6ff', galaxy: '#8f7bff', lava: '#ff6a1a', pearl: '#ffe3f4', ruby: '#ff2a55', moon: '#b8ccff', sun: '#ffc83a', festive: 'fe', aurora: 'au', frost: '#bfe8ff' };
  const ORE = {
    obsidian: { c: ['#6b5a9a', '#1d1730', '#0a0716'], gl: '#c9b0ff', n: 8 }, amber: { c: ['#ffd36a', '#f09a1a', '#a85a08'], gl: '#fff2c0', n: 7 },
    jade: { c: ['#a6f0c4', '#3fbf80', '#1d7a52'], gl: '#eafff4', n: 5, spike: 1, pal: ['#1f9a62', '#d5ffe8', '#46c88c'] }, ruby: { c: ['#ff8aa0', '#e0123c', '#7a0620'], gl: '#ffe0e8', n: 8 },
    golden: { c: ['#fff0a0', '#f0b820', '#a8740a'], gl: '#fffbe0', n: 7, round: 1 }, crystal: { c: ['#f2fbff', '#8fd0f5', '#4a90d0'], gl: '#fff', n: 5, spike: 1 },
    lava: { c: ['#5a3a30', '#2a1a16', '#120a08'], gl: '#ffa040', n: 7, crack: 1 }, pearl: { c: ['#ffffff', '#f5dcee', '#d6b4cc'], gl: '#fff', n: 7, round: 1, pearl: 1 }
  };
  const SPOTS = [[-46, -30, 1], [4, -56, 1.15], [50, -26, 1], [-14, -12, .8], [34, 16, .95], [-52, 12, .85], [10, 26, .7], [62, 2, .7], [-26, -50, .7]];
  const hash = (i, j) => { const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };
  function shade(c, k) { const n = parseInt(c.slice(1), 16), r = Math.max(0, Math.min(255, (n >> 16) * k)), gg = Math.max(0, Math.min(255, ((n >> 8) & 255) * k)), b = Math.max(0, Math.min(255, (n & 255) * k)); return `rgb(${r | 0},${gg | 0},${b | 0})` }
  /* огранённая призма-кристалл: левая и правая грани, верхняя пирамида, блик, внутренний свет */
  function prism(g, w, h, c, gl, t, seed, ore) {
    const tp = h * .3, hw = w / 2;
    g.save(); g.shadowColor = gl; g.shadowBlur = 8 + 4 * Math.sin(t * 2 + seed);
    /* боковые грани */
    let q = g.createLinearGradient(-hw, 0, hw, 0); q.addColorStop(0, shade(c[0], .75)); q.addColorStop(1, shade(c[1], .8));
    g.beginPath(); g.moveTo(-hw, 0); g.lineTo(-hw, -(h - tp)); g.lineTo(0, -h); g.lineTo(0, 0); g.closePath(); g.fillStyle = shade(c[1], 1.0); g.fill();
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); g.lineTo(hw, -(h - tp)); g.lineTo(hw, 0); g.closePath(); g.fillStyle = shade(c[2], 1.1); g.fill(); g.shadowBlur = 0;
    /* центральная грань */
    q = g.createLinearGradient(0, -h, 0, 0); q.addColorStop(0, c[0]); q.addColorStop(.5, c[1]); q.addColorStop(1, shade(c[1], .7));
    g.beginPath(); g.moveTo(-hw * .55, 0); g.lineTo(-hw * .55, -(h - tp * .9)); g.lineTo(0, -h); g.lineTo(hw * .55, -(h - tp * .9)); g.lineTo(hw * .55, 0); g.closePath(); g.fillStyle = q; g.fill();
    /* рёбра */
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-hw * .55, 0); g.lineTo(-hw * .55, -(h - tp * .9)); g.lineTo(0, -h); g.moveTo(hw * .55, 0); g.lineTo(hw * .55, -(h - tp * .9)); g.lineTo(0, -h); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-hw, 0); g.lineTo(-hw, -(h - tp)); g.lineTo(0, -h); g.lineTo(hw, -(h - tp)); g.lineTo(hw, 0); g.stroke();
    /* внутренний блик и мерцание */
    g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.moveTo(-hw * .35, -h * .15); g.lineTo(-hw * .35, -h * .6); g.lineTo(-hw * .12, -h * .72); g.lineTo(-hw * .12, -h * .2); g.closePath(); g.fill();
    const tw = Math.max(0, Math.sin(t * 2 + seed * 1.7)); if (tw > .8) { g.globalAlpha = (tw - .8) / .2; g.fillStyle = '#fff'; star(g, 0, -h * .82, 5 + w * .25); g.globalAlpha = 1 }
    g.restore();
  }
  function cabochon(g, r, c, gl, t, seed, pearl) {
    g.save(); g.shadowColor = gl; g.shadowBlur = 6; const q = g.createRadialGradient(-r * .35, -r * .4, 1, 0, 0, r * 1.05); q.addColorStop(0, pearl ? '#fff' : c[0]); q.addColorStop(.55, pearl ? '#f6e2f0' : c[1]); q.addColorStop(1, pearl ? '#bf96b8' : c[2]);
    g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, r, r * .88, 0, 0, TAUU); g.fill(); g.shadowBlur = 0; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-r * .35, -r * .4, r * .3, r * .17, -.6, 0, TAUU); g.fill(); g.restore();
  }
  function chunk(g, cx, cy, r, o, i, t) {
    g.save(); g.translate(cx, cy);
    if (o.round || o.pearl) cabochon(g, r * .9, o.c, o.gl, t, i, o.pearl);
    else if (o.crack) { /* лавовый камень с раскалёнными трещинами */
      g.rotate(hash(i, 2) - .5); cabochon(g, r, o.c, '#ff7a20', t, i, 0);
      g.strokeStyle = `rgba(255,${130 + 70 * Math.sin(t * 3 + i)},30,.95)`; g.lineWidth = 2; g.lineCap = 'round'; g.shadowColor = '#ff8a30'; g.shadowBlur = 6; g.beginPath(); g.moveTo(-r * .6, -r * .1); g.lineTo(-r * .1, r * .2); g.lineTo(r * .2, -r * .3); g.lineTo(r * .65, r * .1); g.stroke();
    } else { /* кластер из 1-3 призм */
      const n = o.spike ? 3 : 2 + (i % 2), rot = (hash(i, 4) - .5) * .7 - .1;
      g.rotate(rot); for (let k = 0; k < n; k++) { const dx = (k - (n - 1) / 2) * r * .9, hh = r * (2.2 + hash(i, k) * 1.3) * (k === (n - 1) >> 1 ? 1.2 : .8), ww = r * (1.0 + hash(i, k + 5) * .3); g.save(); g.translate(dx, k === (n - 1) >> 1 ? 0 : r * .25); g.rotate((k - (n - 1) / 2) * .28); prism(g, ww, hh, o.c, o.gl, t, i + k, 1); g.restore() }
    }
    g.restore();
  }
  function star(g, x, y, s) { g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s * .8, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s * .8, y); g.quadraticCurveTo(x, y, x, y - s); g.fill() }
  function partyHat(g, x, y, rot, s, t) {
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
    const bw = 25, bh = 7, hh = 62;
    /* тень от колпака на панцире */
    g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(2, 3, bw + 3, bh + 2, 0, 0, TAUU); g.fill();
    /* конус */
    const cone = () => { g.beginPath(); g.moveTo(-bw, 0); g.lineTo(-2, -hh); g.quadraticCurveTo(0, -hh - 3, 2, -hh); g.lineTo(bw, 0); g.ellipse(0, 0, bw, bh, 0, 0, Math.PI); g.closePath() };
    cone(); let q = g.createLinearGradient(-bw, 0, bw, 0); q.addColorStop(0, '#9c1424'); q.addColorStop(.28, '#ff5468'); q.addColorStop(.5, '#e8283a'); q.addColorStop(.8, '#b81a2c'); q.addColorStop(1, '#7a0c1a'); g.fillStyle = q; g.fill();
    g.save(); cone(); g.clip();
    /* золотые полосы, повторяющие изгиб основания */
    for (let k = 0; k < 3; k++) { const yy = -14 - k * 17, ww = bw * (1 + yy / hh * 1.0) * .98; g.beginPath(); g.ellipse(0, yy, Math.max(2, ww), Math.max(1.5, bh * (1 + yy / hh)), 0, 0, Math.PI); g.lineWidth = 5; g.strokeStyle = k % 2 ? '#7bd8ff' : '#ffd93d'; g.stroke() }
    /* горошек */
    g.fillStyle = 'rgba(255,255,255,.9)'; [[-10, -14], [8, -22], [-3, -40], [10, -8], [-12, -30], [3, -52]].forEach(p => { g.beginPath(); g.ellipse(p[0], p[1], 2.6, 2.2, 0, 0, TAUU); g.fill() });
    /* блик и тень по бокам */
    q = g.createLinearGradient(-bw, 0, bw, 0); q.addColorStop(0, 'rgba(0,0,0,.28)'); q.addColorStop(.3, 'rgba(255,255,255,.28)'); q.addColorStop(.42, 'rgba(255,255,255,0)'); q.addColorStop(.75, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.4)'); g.fillStyle = q; g.fillRect(-bw - 2, -hh - 6, bw * 2 + 4, hh + 20);
    g.restore();
    g.strokeStyle = 'rgba(90,10,20,.7)'; g.lineWidth = 1.6; cone(); g.stroke();
    /* ободок снизу */
    g.beginPath(); g.ellipse(0, 0, bw, bh, 0, 0, TAUU); g.strokeStyle = '#ffd93d'; g.lineWidth = 3; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.beginPath(); g.ellipse(0, -1, bw - 2, bh - 1.5, 0, Math.PI * 1.1, Math.PI * 1.7); g.stroke();
    /* помпон на кончике */
    const px = 0, py = -hh - 3, pr = 8 + Math.sin((t || 0) * 5) * .4;
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAUU; g.fillStyle = k % 2 ? '#ffe680' : '#ffcf3a'; g.beginPath(); g.arc(px + Math.cos(a) * pr * .6, py + Math.sin(a) * pr * .6, pr * .5, 0, TAUU); g.fill() }
    q = g.createRadialGradient(px - 2, py - 3, 1, px, py, pr); q.addColorStop(0, '#fffbe0'); q.addColorStop(.6, '#ffd93d'); q.addColorStop(1, '#c99a00'); g.fillStyle = q; g.beginPath(); g.arc(px, py, pr * .75, 0, TAUU); g.fill();
    g.restore();
  }
  const CC = ['#ff4d6d', '#ffd93d', '#4dd2ff', '#7bff8a', '#c77dff', '#ff9a3c'];
  function popper(g, x, y, t) {
    g.save(); g.translate(x, y); g.rotate(-.8);
    g.fillStyle = '#ffd24d'; g.strokeStyle = '#b07a00'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-10, 0); g.lineTo(10, 0); g.lineTo(5, 28); g.lineTo(-5, 28); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#e8283a'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-9 + k * 1, 5 + k * 8); g.lineTo(9 - k * 1, 5 + k * 8); g.lineTo(8 - k, 9 + k * 8); g.lineTo(-8 + k, 9 + k * 8); g.fill() }
    g.restore();
    const ph = (t % 4.5) / 4.5, bt = ph < .3 ? ph / .3 : 1; if (ph >= .3 && ph > .95) return;
    if (ph < .6) { const e = ph / .6; for (let i = 0; i < 26; i++) { const a = -.8 - Math.PI / 2 + (hash(i, 5) - .5) * 1.5, sp = 40 + hash(i, 9) * 90, d = sp * (1 - Math.pow(1 - e, 2)), gy = 60 * e * e; g.save(); g.translate(x + Math.cos(a) * d * .9 + Math.sin(a) * 0, y + Math.sin(a) * d + gy); g.rotate(e * 8 + i); g.globalAlpha = 1 - e * .8; g.fillStyle = CC[i % 6]; g.fillRect(-2.5, -1.5, 5, 3); g.restore() } }
  }
  function sparkles(g, cx, cy, col, t, n, R) {
    g.fillStyle = col; for (let i = 0; i < n; i++) { const ph = (t * .5 + hash(i, 2)) % 1, a = hash(i, 3) * TAUU + t * .3, r = R * (.55 + hash(i, 4) * .5); g.globalAlpha = Math.sin(ph * Math.PI) * .9; star(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r * .75 - ph * 10, 2 + hash(i, 6) * 3) } g.globalAlpha = 1;
  }
  function moonDeco(g, cx, cy, t) {
    g.save(); g.translate(cx, cy);
    g.fillStyle = 'rgba(70,90,150,.28)'; [[-36, 8, 10], [30, -28, 7], [20, 30, 8], [-20, -34, 5], [44, 10, 5]].forEach(p => { g.beginPath(); g.arc(p[0], p[1], p[2], 0, TAUU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.beginPath(); g.arc(p[0] - 1, p[1] - 1, p[2], .6, 3.6); g.stroke() });
    g.shadowColor = '#cfe0ff'; g.shadowBlur = 12 + 5 * Math.sin(t * 2); g.fillStyle = '#f7faff'; g.beginPath(); g.arc(0, -2, 24, 0, TAUU); g.arc(10, -7, 20, 0, TAUU, true); g.fill('evenodd'); g.shadowBlur = 0;
    g.fillStyle = '#fff'; [[-36, -22, 3], [38, 26, 2.4], [-8, 30, 2], [40, -6, 2]].forEach((p, i) => { g.globalAlpha = .6 + .4 * Math.sin(t * 3 + i * 2); star(g, p[0], p[1], p[2] + 2) }); g.globalAlpha = 1; g.restore();
  }
  function sunRays(g, C, t) { g.save(); g.globalCompositeOperation = 'destination-over'; g.translate(C[0] + 4, C[1] - 6); g.rotate(t * .25); for (let i = 0; i < 12; i++) { g.rotate(TAUU / 12); const q = g.createLinearGradient(0, 0, 0, -100); q.addColorStop(0, 'rgba(255,214,80,.55)'); q.addColorStop(1, 'rgba(255,170,40,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(-7, -50); g.lineTo(0, -100 - 8 * Math.sin(t * 2 + i)); g.lineTo(7, -50); g.fill() } g.restore() }
  function auroraBands(g, C, t) { g.save(); g.beginPath(); g.ellipse(C[0], C[1] - 4, 70, 58, .25, 0, TAUU); g.clip(); g.globalCompositeOperation = 'lighter'; for (let b = 0; b < 4; b++) { g.beginPath(); for (let x = -80; x <= 80; x += 8) { const y = Math.sin(x * .05 + t * 1.2 + b * 1.4) * 14 + (b - 1.5) * 24; x === -80 ? g.moveTo(C[0] + x, C[1] + y) : g.lineTo(C[0] + x, C[1] + y) } g.strokeStyle = `hsla(${150 + b * 45 + 30 * Math.sin(t * .6)},95%,62%,.38)`; g.lineWidth = 11; g.lineCap = 'round'; g.stroke() } g.restore() }
  /* ---- новогодняя улитка: колпак Деда Мороза, гирлянда, снег ---- */
  function santaHat(g, x, y, rot, s, t) {
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
    const bw = 27, bh = 8;
    g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(2, 4, bw + 3, bh + 2, 0, 0, TAUU); g.fill();
    const sway = Math.sin(t * 1.6) * 3;
    const hatP = () => { g.beginPath(); g.moveTo(-bw + 2, 0); g.bezierCurveTo(-bw + 4, -34, -10, -62, 26 + sway, -48); g.bezierCurveTo(30 + sway, -34, bw - 2, -14, bw - 2, 0); g.closePath() }; hatP();
    let q = g.createLinearGradient(-bw, 0, bw, 0); q.addColorStop(0, '#9c1424'); q.addColorStop(.35, '#f0384a'); q.addColorStop(.7, '#d1202f'); q.addColorStop(1, '#7a0c1a'); g.fillStyle = q; g.fill(); g.strokeStyle = 'rgba(90,10,20,.65)'; g.lineWidth = 1.5; g.stroke();
    q = g.createLinearGradient(-bw, 0, bw, 0); q.addColorStop(0, 'rgba(0,0,0,.25)'); q.addColorStop(.3, 'rgba(255,255,255,.22)'); q.addColorStop(.45, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = q; g.save(); hatP(); g.clip(); g.fillRect(-bw, -66, bw * 2 + 10, 70); g.restore();
    /* меховой ободок */
    g.fillStyle = '#fff'; g.strokeStyle = 'rgba(150,160,190,.8)'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(0, 0, bw + 3, bh + 3, 0, 0, TAUU); g.fill(); g.stroke();
    g.fillStyle = 'rgba(190,205,235,.55)'; for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(-18 + k * 6, 2 + (k % 2) * 3, 2.2, 0, TAUU); g.fill() }
    /* помпон */
    const px = 26 + sway, py = -46 + Math.abs(sway) * .4, pr = 9;
    const pq = g.createRadialGradient(px - 2, py - 3, 1, px, py, pr); pq.addColorStop(0, '#fff'); pq.addColorStop(1, '#d6e2f5'); g.fillStyle = pq; g.beginPath(); g.arc(px, py, pr, 0, TAUU); g.fill(); g.strokeStyle = 'rgba(150,160,190,.8)'; g.stroke();
    g.restore();
  }
  function garland(g, C, t) {
    /* провисающая нить по верху панциря и лампочки, мигающие по очереди */
    const R = 66, N = 9, cols = ['#ff4d4d', '#ffd23d', '#4de07a', '#4db8ff', '#ff7bd3'];
    g.save(); g.strokeStyle = '#1f3d2a'; g.lineWidth = 2; g.beginPath(); const pts = [];
    for (let i = 0; i <= N; i++) { const a = Math.PI * (1.08 + i / N * .84), sag = Math.sin(i / N * Math.PI) * 7; pts.push([C[0] + Math.cos(a) * R, C[1] + Math.sin(a) * R * .86 + sag]) }
    pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
    pts.forEach((p, i) => { if (i === 0 || i === N) return; const on = .45 + .55 * Math.abs(Math.sin(t * 2.4 + i * 1.3)), c = cols[i % cols.length];
      g.shadowColor = c; g.shadowBlur = 10 * on; g.globalAlpha = .55 + .45 * on; g.fillStyle = c; g.beginPath(); g.ellipse(p[0], p[1] + 5, 3.4, 4.6, 0, 0, TAUU); g.fill(); g.shadowBlur = 0; g.globalAlpha = 1; g.fillStyle = '#2a2a2a'; g.fillRect(p[0] - 1.6, p[1] - 1, 3.2, 3) });
    g.restore();
  }
  function nySnow(g, C, t) {
    /* три сияющих шарика-огонька летают вокруг раковины */
    [['#ff4d4d', 0], ['#ffd23d', 2.09], ['#4db8ff', 4.19]].forEach(o => { const a = t * 1.1 + o[1], x = C[0] + Math.cos(a) * 84, y = C[1] - 6 + Math.sin(a) * 34, back = Math.sin(a) < 0;
      g.save(); g.globalAlpha = back ? .55 : 1; g.shadowColor = o[0]; g.shadowBlur = 12; g.fillStyle = o[0]; g.beginPath(); g.arc(x, y, back ? 3.6 : 5, 0, TAUU); g.fill(); g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x - 1.4, y - 1.6, 1.4, 0, TAUU); g.fill(); g.restore() });
    g.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { const ph = (t * .22 + hash(i, 11)) % 1; g.globalAlpha = Math.sin(ph * Math.PI) * .9; g.beginPath(); g.arc(C[0] + (hash(i, 12) - .5) * 230 + Math.sin(t + i) * 6, C[1] - 120 + ph * 190, 1.4 + hash(i, 13) * 1.8, 0, TAUU); g.fill() } g.globalAlpha = 1;
  }
  function frostDeco(g, C, t) { const ICE = { spike: 1, c: ['#bfe6ff', '#e6f6ff', '#7fb8ea'], gl: '#fff' }; [[-38, -42, 9], [6, -60, 12], [44, -34, 10], [-58, -4, 7]].forEach((s, i) => chunk(g, C[0] + s[0], C[1] + s[1], s[2], ICE, i + 3, t)); g.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { const ph = (t * .35 + hash(i, 8)) % 1; g.globalAlpha = Math.sin(ph * Math.PI) * .9; star(g, C[0] + (hash(i, 9) - .5) * 190, C[1] - 80 + ph * 130, 2.4) } g.globalAlpha = 1 }
  /* ---- 3D-руда: кластеры, растущие из каменной породы, посаженные на панцирь ---- */
  const MATRIX = { obsidian: ['#5a5470', '#2a2634', '#100e16'], ruby: ['#9a7a72', '#5e4642', '#2a1e1c'], jade: ['#8aa094', '#566c5e', '#2a382f'], crystal: ['#d0dce8', '#94a8bc', '#566a80'], amber: ['#a8844e', '#6e5028', '#33241a'], golden: ['#9a7c54', '#5e4830', '#2c2218'], lava: ['#4a3430', '#221614', '#0a0606'], pearl: ['#efe0ea', '#c8b0c0', '#8c748a'] };
  const STYLE = { obsidian: 'prism', ruby: 'prism', jade: 'prism', crystal: 'prism', amber: 'nugget', golden: 'nugget', lava: 'rock', pearl: 'pearl' };
  function mound(g, w, h, m, seed) {
    const n = 12, pts = []; for (let k = 0; k < n; k++) { const a = k / n * TAUU, rr = 1 + (hash(seed, k) - .5) * .3; pts.push([Math.cos(a) * w / 2 * rr, Math.sin(a) * h * (Math.sin(a) < 0 ? 1 : .5) * rr]) }
    g.beginPath(); for (let k = 0; k <= n; k++) { const p = pts[k % n], q = pts[(k + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; k === 0 ? g.moveTo(mx, my) : g.quadraticCurveTo(p[0], p[1], mx, my) } g.closePath();
    const q = g.createRadialGradient(-w * .22, -h * .6, 1, 0, 0, w * .62); q.addColorStop(0, m[0]); q.addColorStop(.55, m[1]); q.addColorStop(1, m[2]); g.fillStyle = q; g.fill(); g.lineWidth = 1.1; g.strokeStyle = 'rgba(0,0,0,.55)'; g.stroke();
    g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,.14)'; for (let k = 0; k < 7; k++) { g.beginPath(); g.arc((hash(seed, k + 20) - .5) * w * .8, (hash(seed, k + 30) - .6) * h * .9, 1 + hash(seed, k) * 1.6, 0, TAUU); g.fill() } g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(-w, h * .15, w * 2, h); g.restore();
  }
  function nugget(g, r, c, gl, t, seed, dark) {
    const n = 9, pts = []; for (let k = 0; k < n; k++) { const a = k / n * TAUU + hash(seed, 3), rr = r * (.78 + hash(seed, k) * .38); pts.push([Math.cos(a) * rr, Math.sin(a) * rr * .85]) }
    g.save(); g.shadowColor = dark ? '#ff7a20' : gl; g.shadowBlur = dark ? 6 : 7;
    g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = c[1]; g.fill(); g.shadowBlur = 0; g.clip();
    for (let k = 0; k < n; k++) { const p = pts[k], q = pts[(k + 1) % n], ang = Math.atan2((p[1] + q[1]) / 2, (p[0] + q[0]) / 2), lit = Math.cos(ang + 2.4) * .5 + .5; g.beginPath(); g.moveTo(0, -r * .1); g.lineTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.closePath(); g.fillStyle = lit > .5 ? shade(c[0], .75 + lit * .45) : shade(c[2], .8 + lit * .9); g.fill() }
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.beginPath(); pts.forEach(p => { g.moveTo(0, -r * .1); g.lineTo(p[0], p[1]) }); g.stroke();
    if (dark) { g.strokeStyle = `rgba(255,${130 + 70 * Math.sin(t * 3 + seed)},30,.95)`; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(-r * .6, -r * .1); g.lineTo(-r * .1, r * .25); g.lineTo(r * .2, -r * .3); g.lineTo(r * .65, r * .1); g.stroke() }
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-r * .3, -r * .35, r * .26, r * .13, -.6, 0, TAUU); g.fill(); g.restore();
    g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 1.2; g.stroke();
  }
  function oreCluster(g, x, y, ang, r, sp, od, t, seed) {
    const st = STYLE[sp] || 'prism', m = MATRIX[sp] || MATRIX.obsidian;
    g.save(); g.translate(x, y);
    g.save(); g.rotate(ang + Math.PI / 2); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8; g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(2, r * .15, r * 1.35, r * .5, 0, 0, TAUU); g.fill(); g.restore();
    g.rotate(ang + Math.PI / 2);
    const K = st === 'prism' ? [[0, 0, 1.6, .7], [.6, .42, 1.0, .46], [-.55, -.38, .8, .4]] : st === 'pearl' ? [[0, -.2, .85], [.75, 0, .6]] : [[0, -.3, .95], [.7, 0, .65]];
    K.forEach((q, k) => {
      g.save();
      if (st === 'prism') { g.translate(q[0] * r, r * .05); g.rotate(q[1]); prism(g, q[3] * r * 1.35, q[2] * r * 2.05, od.c, od.gl, t, seed + k, 1) }
      else if (st === 'pearl') { g.translate(q[0] * r, -r * (.1 - q[1] * .5)); cabochon(g, q[2] * r * .85, od.c, od.gl, t, seed + k, 1) }
      else { g.translate(q[0] * r, -r * (.25 - q[1] * .5)); g.rotate(hash(seed, k) - .5); nugget(g, q[2] * r * 1.05, od.c, od.gl, t, seed + k, st === 'rock') }
      g.restore();
    });
    g.save(); g.translate(0, r * .12); mound(g, r * 1.95, r * .42, m, seed); g.restore();
    g.restore();
  }
  function oreSet(g, C, sp, od, t) {
    const rx = 70, ry = 57, rot = .22, cs = Math.cos(rot), sn = Math.sin(rot), list = [];
    [-158, -124, -92].forEach((deg, i) => { const a = deg * Math.PI / 180, ex = Math.cos(a) * rx, ey = Math.sin(a) * ry, px = ex * cs - ey * sn, py = ex * sn + ey * cs, na = Math.atan2(Math.sin(a) / ry, Math.cos(a) / rx); const nx = Math.cos(na), ny = Math.sin(na), ma = Math.atan2(nx * sn + ny * cs, nx * cs - ny * sn); list.push([C[0] + px * .97, C[1] + py * .97, ma + (hash(i, 3) - .5) * .35, 17 + hash(i, 7) * 8]) });
    list.sort((a, b) => a[1] - b[1]).forEach((c, i) => oreCluster(g, c[0], c[1], c[2], c[3], sp, od, t, i + sp.length * 3));
  }
  RS.paint = function (ctx, sp, x, y, k, o) {
    o = o || {}; if (sp === 'stunt' && (o.stage || 0) >= 2 && o.stalkK == null) o = Object.assign({}, o, { stalkK: .02 });
    const res = P0.call(RS, ctx, sp, x, y, k, o); if (!res) return res; if (o.shadow === false) RS.lastRes = res;
    const t = o.t != null ? o.t : Date.now() / 1000, gc = GLOW[sp], od = ORE[sp];
    if (!gc && !od && sp !== 'festive' && sp !== 'moon') return res; if (sp === 'frost') { /* continue */ }
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    const C = [res.shellC[0] + 24, res.shellC[1] + 18];
    if (gc) {
      let col = gc; if (gc === 'rb') col = `hsl(${(t * 40) % 360},95%,65%)`; else if (gc === 'au') col = `hsl(${150 + 90 * (.5 + .5 * Math.sin(t * .5))},90%,62%)`; else if (gc === 'fe') col = `hsl(${(t * 70) % 360},95%,68%)`;
      const pu = .22 + .08 * Math.sin(t * 2.2 + sp.length), q = ctx.createRadialGradient(C[0], C[1] - 6, 10, C[0], C[1] - 6, 118);
      ctx.save(); ctx.globalCompositeOperation = 'destination-over'; const hsl = col; q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = Math.min(.8, pu * 2.8); ctx.fillStyle = q; ctx.fillRect(C[0] - 130, C[1] - 130, 260, 220); ctx.restore();
      if (sp !== 'festive' && sp !== 'newyear') sparkles(ctx, C[0], C[1], col, t, sp === 'ruby' || sp === 'lava' || sp === 'amber' ? 4 : 5, 74);
    }
    if (od) oreSet(ctx, C, sp, od, t);
    if (sp === 'moon') moonDeco(ctx, C[0], C[1], t);
    if (sp === 'sun') sunRays(ctx, C, t); if (sp === 'aurora') auroraBands(ctx, C, t); if (sp === 'frost') frostDeco(ctx, C, t);
    if (sp === 'newyear') { garland(ctx, C, t); santaHat(ctx, C[0] - 2, C[1] - 54, -.1, 1.05, t); nySnow(ctx, C, t) }
    if (sp === 'grinch') { santaHat(ctx, C[0] + 2, C[1] - 52, .34, .95, t); const hb = 1 + .12 * Math.sin(t * 3); ctx.save(); ctx.translate(C[0] - 62, C[1] + 8); ctx.scale(hb, hb); ctx.fillStyle = '#e8283a'; ctx.strokeStyle = '#7a0c1a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, 8); ctx.bezierCurveTo(-14, -2, -8, -14, 0, -6); ctx.bezierCurveTo(8, -14, 14, -2, 0, 8); ctx.fill(); ctx.stroke(); ctx.restore() }
    if (sp === 'festive') { partyHat(ctx, C[0] - 4, C[1] - 52, -.12, 1.05, t); popper(ctx, C[0] + 78, C[1] - 40, t) }
    ctx.restore(); return res;
  };
})();

