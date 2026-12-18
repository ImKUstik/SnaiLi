'use strict';
/* ===================== Новогодняя сцена: ёлка и гирлянды, которые можно трогать =====================
   Рисуется на canvas #nytree позади улитки. Ёлка «пушистая» (кончики лап — пружинки), гирлянды — верёвки
   с физикой: за них можно потянуть пальцем/мышкой, ёлку можно «пошерстить». Когда активна Новогодняя улитка,
   лампочки горят ярче и бегут быстрее. */
const NYS = (() => {
  const Z = { boost: false, on: false };
  let fr = 0, terr, cv, g, W = 0, H = 0, dpr = 1, raf = 0, last = 0, T = 0;
  const ptr = { x: -999, y: -999, vx: 0, vy: 0, down: false, grab: null, in: false, t: 0 };
  let geo = {}, tiers = [], tips = [], ropes = [], balls = [], lights = [];
  const hsh = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
  const COLS = ['#ff4d4d', '#ffd23d', '#4de07a', '#4db8ff', '#ff7bd3'];
  const GL = {}; const glow = c => GL[c] || (GL[c] = (() => { const k = document.createElement('canvas'); k.width = k.height = 48; const x = k.getContext('2d'), q = x.createRadialGradient(24, 24, 0, 24, 24, 24); q.addColorStop(0, c); q.addColorStop(.25, c + 'cc'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(0, 0, 48, 48); return k })());

  function layout() {
    const r = terr.getBoundingClientRect(); if (r.width < 50) return;
    W = r.width; H = r.height; dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const Ht = H * .90, base = H * .95, cx = W * .78, Wt = W * .46, top = base - Ht;
    geo = { Ht, base, cx, Wt, top };
    tiers = []; tips = []; balls = []; lights = []; ropes = [];
    for (let i = 0; i < 5; i++) {
      const yT = top + Ht * i * .17, yB = yT + Ht * .31, hw = W * (.10 + .034 * i), n = 5 + i * 2;
      const t = { i, yT, yB, hw, tips: [] };
      for (let k = 0; k < n; k++) {
        const fx = 2 * k / (n - 1) - 1, tp = { x0: cx + hw * fx, y0: yB + (k % 2 ? 7 : 0) + 2, ox: 0, oy: 0, vx: 0, vy: 0, ph: hsh(i * 31 + k) * 6.28, t: t, k: k };
        t.tips.push(tp); tips.push(tp);
      }
      tiers.push(t);
      t.tips.forEach((tp, k) => { if (i >= 1 && k % 2 === 1 && k > 0 && k < n - 1) balls.push({ tp, r: 4.8 + hsh(i * 7 + k) * 2.4, len: 11 + hsh(k + i) * 9, a: 0, av: 0, c: ['#ff3b4a', '#ffd23d', '#4db8ff', '#c77dff', '#ff9a3c'][(i + k) % 5] }) });
      /* мелкие огоньки по краю яруса */
      for (let m = 0; m < 5 + i * 2; m++) { const f = (m + .5) / (5 + i * 2), s = m % 2 ? 1 : -1; lights.push({ f, i, side: s, c: COLS[(m + i) % 5], ph: hsh(i * 13 + m) * 6.28 }) }
    }
    /* верёвки-гирлянды: проверлет-физика */
    const mk = (ax, ay, bx, by, slack, n, bulbEvery) => { const d = Math.hypot(bx - ax, by - ay), pts = []; for (let i = 0; i < n; i++) { const u = i / (n - 1); pts.push({ x: ax + (bx - ax) * u, y: ay + (by - ay) * u + Math.sin(u * Math.PI) * 6, px: 0, py: 0 }); pts[i].px = pts[i].x; pts[i].py = pts[i].y }
      return { pts, rest: d * slack / (n - 1), n, bulbEvery, flash: 0, ph: Math.random() * 6 } };
    const t1 = tiers[1], t2 = tiers[2], t3 = tiers[3];
    ropes.push(mk(6, H * .05, cx - 4, top + Ht * .07, 1.16, 22, 2));
    ropes.push(mk(cx + 4, top + Ht * .07, W - 6, H * .08, 1.12, 14, 2));
    const e = (t, f) => [cx - t.hw * f, cx + t.hw * f, t.yT + (t.yB - t.yT) * f];
    let q = e(t2, .55); ropes.push(mk(q[0] + 4, q[2], q[1] - 4, q[2], 1.34, 14, 2));
    q = e(t3, .62); ropes.push(mk(q[0] + 6, q[2], q[1] - 6, q[2], 1.34, 16, 2));
    ropes.forEach(r => { for (let it = 0; it < 80; it++) step(r, .016, true) });
  }

  function step(r, dt, calm) {
    const p = r.pts, n = r.n, gv = 1100, damp = calm ? .9 : .985;
    for (let i = 1; i < n - 1; i++) {
      const a = p[i]; if (ptr.grab && ptr.grab.r === r && ptr.grab.i === i) { a.x = ptr.x; a.y = ptr.y; a.px = a.x; a.py = a.y; continue }
      const vx = (a.x - a.px) * damp, vy = (a.y - a.py) * damp; a.px = a.x; a.py = a.y; a.x += vx; a.y += vy + gv * dt * dt;
      if (!calm && ptr.in && !ptr.grab) { const dx = a.x - ptr.x, dy = a.y - ptr.y, d = Math.hypot(dx, dy); if (d < 34) { const f = (1 - d / 34); a.x += ptr.vx * dt * f * .85; a.y += ptr.vy * dt * f * .85 } }
    }
    for (let it = 0; it < 7; it++) {
      for (let i = 0; i < n - 1; i++) { const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .001, df = (d - r.rest) / d * .5, fa = i === 0 ? 0 : 1, fb = i + 1 === n - 1 ? 0 : 1;
        const gA = ptr.grab && ptr.grab.r === r && ptr.grab.i === i ? 0 : fa, gB = ptr.grab && ptr.grab.r === r && ptr.grab.i === i + 1 ? 0 : fb, s = gA + gB || 1;
        a.x += dx * df * 2 * gA / s; a.y += dy * df * 2 * gA / s; b.x -= dx * df * 2 * gB / s; b.y -= dy * df * 2 * gB / s }
    }
  }


  /* ---------- ёлочные игрушки (покупаются за ❄️, вешаются перетаскиванием) и снеговик ---------- */
  Z.ORN = {
    b_red: { ic: '🔴', t: 'Красный шар', pr: 15, c: '#ff3b4a' }, b_gold: { ic: '🟡', t: 'Золотой шар', pr: 15, c: '#ffcf33' }, b_blue: { ic: '🔵', t: 'Синий шар', pr: 15, c: '#3fa9ff' },
    star: { ic: '⭐', t: 'Звёздочка', pr: 25 }, bow: { ic: '🎀', t: 'Бантик', pr: 25 }, bell: { ic: '🔔', t: 'Колокольчик', pr: 30 }, cane: { ic: '🍬', t: 'Леденец', pr: 30 },
    flake: { ic: '❄️', t: 'Снежинка', pr: 35 }, snail: { ic: '🐌', t: 'Улиточка', pr: 60 },
    magic: { ic: '🔮', t: 'Волшебный шар', rare: 1 }, heart: { ic: '❤️', t: 'Сердечко', rare: 1 }, gem: { ic: '💎', t: 'Хрустальный', rare: 1 }, rainbow: { ic: '🌈', t: 'Радужная', rare: 1 }
  };
  Z.edit = false; const os = new WeakMap(); let snowSt = 0, snowAnim = 0, snowWob = 0;
  const hungList = () => { try { return (S && S.ny && S.ny.hung) || [] } catch (e) { return [] } };
  const ost = o => { let q = os.get(o); if (!q) { q = { a: 0, av: 0, ph: Math.random() * 6 }; os.set(o, q) } return q };
  const opos = o => ({ x: geo.cx + o.u * geo.Wt / 2, y: geo.top + o.v * geo.Ht });
  /* внутри ли точка силуэта ёлки (в координатах u,v) */
  Z.inTree = (u, v) => v > .05 && v < .985 && Math.abs(u) * geo.Wt / 2 <= W * .035 + W * .215 * v;
  Z.toUV = (cx_, cy_) => { const r = terr.getBoundingClientRect(), x = cx_ - r.left, y = cy_ - r.top; return { u: (x - geo.cx) / (geo.Wt / 2), v: (y - geo.top) / geo.Ht } };
  Z.hit = (cx_, cy_) => { if (!geo.cx) return null; const r = terr.getBoundingClientRect(), x = cx_ - r.left, y = cy_ - r.top; let best = null, bd = 20; hungList().forEach(o => { const q = opos(o), d = Math.hypot(q.x - x, q.y + 12 - y); if (d < bd) { bd = d; best = o } }); return best };
  Z.kick = (o, f) => { const q = ost(o); q.av += f };
  Z.setSnow = (n, anim) => { n = Math.max(0, Math.min(5, n | 0)); if (n !== snowSt && anim) snowAnim = 1; snowSt = n };
  Z.snowStage = () => snowSt; Z.wobbleSnow = () => { snowWob = 1 };
  function ornDraw(t, x, y, a, drag) {
    const d = Z.ORN[t]; if (!d) return; const L = 11, ex = x + Math.sin(a) * L, ey = y + Math.cos(a) * L;
    g.strokeStyle = 'rgba(255,230,160,.85)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
    if (d.c) { const r = 8, rr = g.createRadialGradient(ex - 3, ey + r - 3, 1, ex, ey + r, r * 1.3); rr.addColorStop(0, '#fff'); rr.addColorStop(.3, d.c); rr.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = rr; g.beginPath(); g.arc(ex, ey + r, r, 0, 7); g.fill(); g.fillStyle = '#e6c25a'; g.fillRect(ex - 2, ey - 1, 4, 3) }
    else { g.save(); g.translate(ex, ey + 8); g.rotate(a * .6); g.font = '17px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(d.ic, 0, 0); g.restore() }
    if (Z.edit) { g.strokeStyle = drag ? '#fff' : 'rgba(255,255,255,.55)'; g.lineWidth = 1.2; g.setLineDash([3, 3]); g.beginPath(); g.arc(ex, ey + 8, 12, 0, 7); g.stroke(); g.setLineDash([]) }
  }
  function ornUpdate(dt) { hungList().forEach(o => { const q = ost(o), p = opos(o); let f = -30 * q.a - 2.2 * q.av + Math.sin(T * 1.3 + q.ph) * .5;
      if (ptr.in && Z.dragging !== o) { const d = Math.hypot(p.x - ptr.x, p.y + 12 - ptr.y); if (d < 34) q.av += ptr.vx * .0016 * (1 - d / 34) }
      q.av += f * dt; q.a += q.av * dt; q.a = Math.max(-1.2, Math.min(1.2, q.a)) }) }
  function ornDrawAll() { hungList().forEach(o => { const q = ost(o), p = opos(o); ornDraw(o.t, p.x, p.y, q.a, Z.dragging === o) }) }
  /* снеговик: растёт от снежков из мини-игры */
  function snowmanDraw() {
    if (!snowSt && !snowAnim) return; const x = W * .2, by = geo.base + 2, u = Math.min(1.15, H / 420); let k = 1;
    if (snowAnim > 0) { snowAnim = Math.max(0, snowAnim - .03); k = 1 + Math.sin(snowAnim * Math.PI) * .12 }
    snowWob = Math.max(0, snowWob - .02); const wob = Math.sin(T * 14) * snowWob * .08;
    g.save(); g.translate(x, by); g.rotate(wob); g.scale(k, k); g.scale(u, u);
    const ball = (cx_, cy_, r) => { const q = g.createRadialGradient(cx_ - r * .35, cy_ - r * .4, 1, cx_, cy_, r); q.addColorStop(0, '#fff'); q.addColorStop(.7, '#eaf2ff'); q.addColorStop(1, '#a9bfdc'); g.fillStyle = q; g.beginPath(); g.arc(cx_, cy_, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,150,190,.5)'; g.lineWidth = 1; g.stroke() };
    g.fillStyle = 'rgba(120,150,190,.25)'; g.beginPath(); g.ellipse(0, 0, 34, 7, 0, 0, 7); g.fill();
    if (snowSt >= 1) ball(0, -24, 24);
    if (snowSt >= 2) ball(0, -62, 18);
    if (snowSt >= 3) ball(0, -92, 13);
    if (snowSt >= 4) { g.fillStyle = '#222'; g.fillRect(-12, -113, 24, 5); g.fillRect(-8, -126, 16, 14); g.fillStyle = '#d33'; g.fillRect(-8, -114, 16, 3); g.fillStyle = '#d63a3a'; g.fillRect(-14, -81, 28, 6); g.fillRect(6, -81, 6, 18) }
    if (snowSt >= 5) { g.fillStyle = '#111'; g.beginPath(); g.arc(-4.5, -95, 1.7, 0, 7); g.arc(4.5, -95, 1.7, 0, 7); g.fill(); g.fillStyle = '#ff8a1f'; g.beginPath(); g.moveTo(0, -92); g.lineTo(13, -90); g.lineTo(0, -88); g.fill();
      g.fillStyle = '#111'; [-8, -3, 3, 8].forEach((m, i) => { g.beginPath(); g.arc(m, -86 + Math.abs(i - 1.5) * -.2 + 1.5 * (i % 3 === 0 ? 0 : 1) * .5, 1.1, 0, 7); g.fill() }); [-66, -56, -24, -12].forEach(yy => { g.beginPath(); g.arc(0, yy, 1.8, 0, 7); g.fill() });
      g.strokeStyle = '#6b4226'; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(-16, -62); g.lineTo(-34, -74); g.moveTo(16, -62); g.lineTo(34, -76); g.stroke() }
    g.restore();
  }

  function update(dt) {
    T += dt; const boost = Z.boost ? 1 : 0, sp = Math.hypot(ptr.vx, ptr.vy);
    /* пружинки лап */
    for (const tp of tips) {
      let fx = -70 * tp.ox - 5.5 * tp.vx + Math.sin(T * 1.2 + tp.ph) * (7 + boost * 4), fy = -70 * tp.oy - 5.5 * tp.vy + Math.cos(T * 1.5 + tp.ph) * 2.5;
      if (ptr.in) { const dx = tp.x0 + tp.ox - ptr.x, dy = tp.y0 + tp.oy - ptr.y, d = Math.hypot(dx, dy), R = 70; if (d < R) { const f = 1 - d / R; tp.vx += ptr.vx * f * .05 * (ptr.down ? 2 : 1) + dx / (d + 1) * f * (sp > 30 ? 28 : 5); tp.vy += ptr.vy * f * .035 + dy / (d + 1) * f * (sp > 30 ? 12 : 2) } }
      tp.vx += fx * dt; tp.vy += fy * dt; tp.ox += tp.vx * dt; tp.oy += tp.vy * dt; tp.ox = Math.max(-30, Math.min(30, tp.ox)); tp.oy = Math.max(-18, Math.min(18, tp.oy));
    }
    balls.forEach(b => { const tv = b.tp.vx, f = -26 * b.a - 2.6 * b.av - tv * .035; b.av += f * dt; b.a += b.av * dt; b.a = Math.max(-1.1, Math.min(1.1, b.a)) });
    ornUpdate(dt);
    ropes.forEach(r => { step(r, dt, false); r.flash = Math.max(0, r.flash - dt * 1.5) });
    ptr.vx *= .85; ptr.vy *= .85;
  }

  /* ---------- рисование ---------- */
  const star5 = (x, y, R, r, rot) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r : R; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) } g.closePath() };

  function tierPath(t, off) {
    const cx = geo.cx, tp = t.tips; g.beginPath(); g.moveTo(cx + (off || 0), t.yT);
    const last = tp[tp.length - 1], first = tp[0];
    g.lineTo(last.x0 + last.ox, last.y0 + last.oy);
    for (let k = tp.length - 2; k >= 0; k--) { const a = tp[k + 1], b = tp[k], ax = a.x0 + a.ox, ay = a.y0 + a.oy, bx = b.x0 + b.ox, by = b.y0 + b.oy; g.quadraticCurveTo((ax + bx) / 2, Math.min(ay, by) - 9 - 3 * Math.sin(T * 2 + k), bx, by) }
    g.closePath();
  }

  function draw() {
    g.clearRect(0, 0, W, H);
    const { cx, base, top, Ht } = geo, boost = Z.boost;
    /* сугроб и подарки */
    g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.ellipse(cx, base + 3, W * .24, H * .03, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(190,210,235,.7)'; g.beginPath(); g.ellipse(cx, base + 7, W * .21, H * .016, 0, 0, 7); g.fill();
    /* ствол */
    g.fillStyle = '#6b4226'; g.fillRect(cx - 9, base - Ht * .06, 18, Ht * .08);
    /* ярусы: нижние рисуем первыми, верхние поверх */
    for (let i = 4; i >= 0; i--) {
      const t = tiers[i];
      tierPath(t, 0); let q = g.createLinearGradient(0, t.yT, 0, t.yB + 10); q.addColorStop(0, '#2f8d4d'); q.addColorStop(.55, '#1f6b3a'); q.addColorStop(1, '#0f4526'); g.fillStyle = q; g.fill();
      g.save(); tierPath(t, 0); g.clip();
      /* светлый бок и тёмный низ, хвоя */
      const sh = g.createLinearGradient(cx - t.hw, 0, cx + t.hw, 0); sh.addColorStop(0, 'rgba(120,230,150,.28)'); sh.addColorStop(.45, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,20,10,.35)'); g.fillStyle = sh; g.fillRect(cx - t.hw - 20, t.yT, t.hw * 2 + 40, t.yB - t.yT + 24);
      g.lineCap = 'round';
      for (let k = 0; k < t.tips.length; k++) { const tp = t.tips[k], x = tp.x0 + tp.ox, y = tp.y0 + tp.oy;
        for (let m = 0; m < 5; m++) { const a = Math.PI / 2 + (m - 2) * .33 + tp.ox * .02, L = 15 + hsh(i * 50 + k * 7 + m) * 9; g.strokeStyle = m % 2 ? '#2f9b57' : '#176133'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x - Math.cos(a) * L * .85, y - Math.sin(a) * L * .85); g.lineTo(x + Math.cos(a) * 3 + tp.ox * .05, y + Math.sin(a) * 3) ; g.stroke() } }
      /* внутренние «лапки» — тоже шевелятся от ближайших кончиков */
      for (let m = 0; m < 14 + i * 4; m++) { const u = hsh(i * 99 + m), v = hsh(i * 77 + m * 3), y = t.yT + (t.yB - t.yT) * (.25 + v * .6), w = t.hw * ((y - t.yT) / (t.yB - t.yT)), x = cx + (u * 2 - 1) * w * .92, tp = t.tips[Math.min(t.tips.length - 1, Math.floor(u * t.tips.length))];
        g.strokeStyle = m % 3 ? 'rgba(80,190,110,.55)' : 'rgba(10,60,30,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (u - .5) * 12 + tp.ox * .5, y + 9 + tp.oy * .3); g.stroke() }
      g.restore();
      tierPath(t, 0); g.strokeStyle = 'rgba(8,50,26,.85)'; g.lineWidth = 1.6; g.stroke();
      /* снег на верхней кромке */
      g.fillStyle = 'rgba(255,255,255,.95)'; for (let m = 0; m < 4 + i; m++) { const f = (m + .6) / (4.6 + i), s = m % 2 ? 1 : -1, y = t.yT + (t.yB - t.yT) * f * .9, w = t.hw * f * .9; g.beginPath(); g.ellipse(cx + s * w * (.55 + hsh(m + i) * .4), y, 6 + hsh(m) * 4, 2.6, s * .35, 0, 7); g.fill() }
      /* шары на ниточках */
      balls.forEach(b => { if (b.tp.t !== t) return; const x = b.tp.x0 + b.tp.ox, y = b.tp.y0 + b.tp.oy, ex = x + Math.sin(b.a) * b.len, ey = y + Math.cos(b.a) * b.len;
        g.strokeStyle = 'rgba(255,230,160,.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - 1); g.lineTo(ex, ey); g.stroke();
        const rr = g.createRadialGradient(ex - b.r * .35, ey + b.r * .6 - b.r * .5, 1, ex, ey + b.r, b.r * 1.3); rr.addColorStop(0, '#fff'); rr.addColorStop(.25, b.c); rr.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = rr; g.beginPath(); g.arc(ex, ey + b.r, b.r, 0, 7); g.fill(); g.fillStyle = '#e6c25a'; g.fillRect(ex - 1.8, ey - 1, 3.6, 3) });
    }
    /* огоньки по краям ярусов */
    g.globalCompositeOperation = 'lighter';
    lights.forEach(l => { const t = tiers[l.i], y = t.yT + (t.yB - t.yT) * l.f * .92, w = t.hw * l.f * .92, x = geo.cx + l.side * w, on = .35 + .65 * Math.abs(Math.sin(T * (boost ? 4.2 : 2.2) + l.ph)); g.globalAlpha = on * (boost ? 1 : .8); g.drawImage(glow(l.c), x - 7, y - 7, 14, 14) });
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    /* звезда */
    g.save(); const sx = cx, sy = top - 2, sc = 1 + .06 * Math.sin(T * 3); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .75 + (boost ? .25 : 0); g.drawImage(glow('#ffe27a'), sx - 34, sy - 34, 68, 68); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    star5(sx, sy, 15 * sc, 6.5 * sc, Math.sin(T * .8) * .12); g.fillStyle = '#ffd93d'; g.fill(); g.strokeStyle = '#c99a00'; g.lineWidth = 1.4; g.stroke(); star5(sx - 1, sy - 1, 8 * sc, 3.4 * sc, Math.sin(T * .8) * .12); g.fillStyle = '#fff6c0'; g.fill(); g.restore();
    /* подарки под ёлкой */
    [[-.17, '#e8283a', '#ffd93d', 30, 24], [.13, '#2d8cff', '#fff', 26, 30], [.01, '#8f55e0', '#ffd93d', 20, 18]].forEach((b, n) => { const bx = cx + geo.Wt * b[0] - b[3] / 2, by = base - b[4] + 2; g.fillStyle = b[1]; g.fillRect(bx, by, b[3], b[4]); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(bx, by + b[4] * .75, b[3], b[4] * .25); g.fillStyle = b[2]; g.fillRect(bx + b[3] / 2 - 2.5, by, 5, b[4]); g.fillRect(bx, by + b[4] * .35, b[3], 4); g.beginPath(); g.ellipse(bx + b[3] / 2 - 5, by - 3, 5, 3.4, -.4, 0, 7); g.ellipse(bx + b[3] / 2 + 5, by - 3, 5, 3.4, .4, 0, 7); g.fill() });
    ornDrawAll(); snowmanDraw();
    /* гирлянды */
    ropes.forEach(r => {
      const p = r.pts; g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = '#173a26'; g.lineWidth = 3.2; g.beginPath(); p.forEach((a, i) => i ? g.lineTo(a.x, a.y) : g.moveTo(a.x, a.y)); g.stroke();
      g.strokeStyle = 'rgba(90,200,120,.55)'; g.lineWidth = 1.1; g.setLineDash([3, 4]); g.beginPath(); p.forEach((a, i) => i ? g.lineTo(a.x, a.y - 1) : g.moveTo(a.x, a.y - 1)); g.stroke(); g.setLineDash([]);
      for (let i = 1; i < r.n - 1; i += r.bulbEvery) { const a = p[i], c = COLS[(i + (r.ph | 0)) % 5], run = Math.sin(T * (boost ? 5 : 2.6) - i * .9 + r.ph) * .5 + .5, on = Math.min(1, .3 + .7 * run + r.flash), nx = p[i + 1].x - p[i - 1].x, ny = p[i + 1].y - p[i - 1].y, ang = Math.atan2(ny, nx) - Math.PI / 2;
        g.save(); g.translate(a.x, a.y); g.fillStyle = '#222'; g.fillRect(-2.2, -1, 4.4, 4);
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = on; g.drawImage(glow(c), -16, -6, 32, 32); g.globalCompositeOperation = 'source-over'; g.globalAlpha = .55 + .45 * on; g.fillStyle = c; g.beginPath(); g.ellipse(0, 8, 3.8, 5.6, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(-1.2, 6.4, 1, 1.8, 0, 0, 7); g.fill(); g.restore() }
    });
    /* искры от улитки-новогодней */
    if (boost) { g.fillStyle = '#fff6b0'; for (let i = 0; i < 10; i++) { const ph = (T * .35 + hsh(i)) % 1; g.globalAlpha = Math.sin(ph * Math.PI) * .9; g.beginPath(); g.arc(cx + (hsh(i + 5) - .5) * geo.Wt * 1.1, base - ph * Ht, 1.6 + hsh(i + 3) * 1.6, 0, 7); g.fill() } g.globalAlpha = 1 }
  }

  function loop(now) {
    raf = 0; if (!Z.on || document.hidden) return;
    if ((fr++ % 20) === 0) { try { Z.boost = !!(S && S.pets && P().sp === 'newyear') } catch (e) { } }
    const dt = Math.min(.033, (now - (last || now)) / 1000); last = now; update(dt); draw(); raf = requestAnimationFrame(loop);
  }
  const rel = e => { const r = terr.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, in: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom } };
  function onMove(e) { if (!Z.on) return; const o = rel(e), now = performance.now(), dt = Math.max(8, now - ptr.t) / 1000; if (o.in && ptr.in) { ptr.vx = (o.x - ptr.x) / dt * .6 + ptr.vx * .4; ptr.vy = (o.y - ptr.y) / dt * .6 + ptr.vy * .4; ptr.vx = Math.max(-1400, Math.min(1400, ptr.vx)); ptr.vy = Math.max(-1400, Math.min(1400, ptr.vy)) } ptr.x = o.x; ptr.y = o.y; ptr.in = o.in; ptr.t = now }
  function onDown(e) { if (!Z.on) return; onMove(e); ptr.down = true; if (!ptr.in) return;
    if (!Z.edit) { const ho = Z.hit(e.clientX, e.clientY); if (ho) { Z.kick(ho, (Math.random() < .5 ? -1 : 1) * 7); try { if (A.on) { const bl = ho.t === 'bell'; A.tone(bl ? 1760 : 2200 + Math.random() * 500, 0, bl ? .5 : .25, 'sine', .05) } } catch (_) { } }
      if (snowSt) { const r = terr.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top; if (Math.abs(sx - W * .2) < 34 && sy > geo.base - 135 && sy < geo.base + 6) { snowWob = 1; try { if (A.on) A.tone(520, 0, .2, 'triangle', .05, 300) } catch (_) { } } } }
    let best = null, bd = 34; ropes.forEach(r => r.pts.forEach((a, i) => { if (i === 0 || i === r.n - 1) return; const d = Math.hypot(a.x - ptr.x, a.y - ptr.y + 6); if (d < bd) { bd = d; best = { r, i } } }));
    if (best) { ptr.grab = best; best.r.flash = 1; try { if (A.on) A.tone(1568 + Math.random() * 300, 0, .25, 'sine', .04) } catch (_) { } } }
  function onUp() { if (ptr.down && ptr.grab) { try { if (A.on) A.tone(988, 0, .3, 'triangle', .035, 700) } catch (_) { } } ptr.down = false; ptr.grab = null }
  addEventListener('pointermove', onMove, { passive: true }); addEventListener('pointerdown', onDown, { passive: true }); addEventListener('pointerup', onUp, { passive: true }); addEventListener('pointercancel', onUp, { passive: true });

  Z.set = on => {
    on = !!on; if (on === Z.on) return; Z.on = on;
    if (on) { terr = document.getElementById('terr'); if (!terr) { Z.on = false; return }
      if (!cv) { cv = document.createElement('canvas'); cv.id = 'nytree'; g = cv.getContext('2d'); terr.insertBefore(cv, document.getElementById('decor')); if (window.ResizeObserver) new ResizeObserver(() => { if (Z.on) layout() }).observe(terr); else addEventListener('resize', () => { if (Z.on) layout() }) }
      cv.style.display = 'block'; layout(); last = 0; if (!raf) raf = requestAnimationFrame(loop)
    } else if (cv) { cv.style.display = 'none' }
  };
  document.addEventListener('visibilitychange', () => { if (Z.on && !document.hidden && !raf) { last = 0; raf = requestAnimationFrame(loop) } });
  Z.debug = () => ({ W, H, tips: tips.length, ropes: ropes.length, maxOx: Math.max(...tips.map(t => Math.abs(t.ox))), sag: ropes.map(r => Math.round(Math.max(...r.pts.map(p => p.y)) - r.pts[0].y)) });
  Z.poke = (x, y, vx, vy) => { ptr.x = x; ptr.y = y; ptr.vx = vx; ptr.vy = vy; ptr.in = true };
  return Z;
})();
