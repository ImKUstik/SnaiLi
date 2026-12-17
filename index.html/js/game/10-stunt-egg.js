/* ====== АНИМАЦИЯ ПОКУПКИ ТРЮКАЧА: метеорит → яйцо → вылупление → турбо → умчалась ====== */
const STINTRO = (function () {
  const X = {}; let cv, g, W, H, raf, t0, done, skip, sparks = [], shards = [], flames = [], fired = {};
  const clamp01 = v => Math.max(0, Math.min(1, v)), ease = v => v * v * (3 - 2 * v), seg = (t, a, b) => clamp01((t - a) / (b - a));
  const rnd = (a, b) => a + Math.random() * (b - a);
  let stars = [];
  function sx(k) { try { A.sfx(k); } catch (e) { } }
  function bg(t, shake) {
    const gy = H * .78;
    let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#04061c'); q.addColorStop(.6, '#141a48'); q.addColorStop(1, '#2a2a5a'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    stars.forEach(s => { g.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 2 + s.p)); g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x * W, s.y * H * .7, s.r, 0, 7); g.fill(); }); g.globalAlpha = 1;
    q = g.createRadialGradient(W * .2, H * .2, 0, W * .2, H * .2, H * .2); q.addColorStop(0, 'rgba(255,250,225,1)'); q.addColorStop(.3, 'rgba(255,245,200,.85)'); q.addColorStop(1, 'rgba(255,245,200,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(W * .2, H * .2, H * .055, 0, 7); g.fill();
    g.save(); g.translate(shake[0], shake[1]);
    for (let i = 0; i < 9; i++) { const x = W * (i / 8) + (i % 2 ? 20 : -10), h = H * (.18 + (i * 37 % 10) / 60); g.fillStyle = '#0a1228'; g.beginPath(); g.moveTo(x - H * .06, gy); g.lineTo(x, gy - h); g.lineTo(x + H * .06, gy); g.fill(); g.beginPath(); g.moveTo(x - H * .045, gy - h * .35); g.lineTo(x, gy - h * 1.15); g.lineTo(x + H * .045, gy - h * .35); g.fill(); }
    q = g.createLinearGradient(0, gy, 0, H); q.addColorStop(0, '#2b3a46'); q.addColorStop(1, '#0c1018'); g.fillStyle = q; g.fillRect(-20, gy, W + 40, H - gy + 20);
    g.restore(); return gy;
  }
  function glow(x, y, r, a, col) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  function egg(x, y, s, wob, crack, glowA) {
    g.save(); g.translate(x, y); g.rotate(wob); g.scale(s, s);
    glow(0, -40, 130, glowA * .8, '120,255,170');
    let q = g.createRadialGradient(-18, -62, 6, 0, -40, 62); q.addColorStop(0, '#6a7a86'); q.addColorStop(.6, '#38444e'); q.addColorStop(1, '#171d24'); g.fillStyle = q;
    g.beginPath(); g.ellipse(0, -40, 46, 60, 0, 0, 7); g.fill(); g.strokeStyle = '#0a0e12'; g.lineWidth = 2; g.stroke();
    g.fillStyle = 'rgba(255,120,40,.5)'; g.beginPath(); g.ellipse(0, -8, 34, 10, 0, 0, 7); g.fill();
    g.strokeStyle = `rgba(150,255,190,${.4 + .6 * glowA})`; g.lineWidth = 3; g.shadowColor = '#7dffa8'; g.shadowBlur = 14 * glowA + 2; g.lineCap = 'round';
    const cr = [[-6, -98, 8, -80, -4, -66, 10, -50], [10, -50, -8, -38, 4, -22, -12, -8], [-4, -66, -26, -62, -34, -44], [10, -50, 30, -46, 40, -30], [4, -22, 22, -16, 28, -4]];
    cr.forEach((c, i) => { const n = Math.floor(clamp01(crack * cr.length - i) * (c.length / 2)); if (n < 2) return; g.beginPath(); g.moveTo(c[0], c[1]); for (let k = 1; k < n; k++)g.lineTo(c[k * 2], c[k * 2 + 1]); g.stroke(); });
    g.restore();
  }
  function flash(a) { if (a > .01) { g.fillStyle = `rgba(255,255,240,${a})`; g.fillRect(0, 0, W, H); } }
  function frame(now) {
    const t = (now - t0) / 1000, gy = H * .78, cx = W * .46; let shake = [0, 0];
    const imp = 2.4;
    if (t > imp && t < imp + .6) { const a = (1 - (t - imp) / .6) * 14; shake = [rnd(-a, a), rnd(-a, a)]; }
    if (t > 5.1 && t < 5.5) { const a = (1 - (t - 5.1) / .4) * 8; shake = [rnd(-a, a), rnd(-a, a)]; }
    bg(t, shake); g.save(); g.translate(shake[0], shake[1]);
    /* метеорит */
    if (t > .8 && t < imp) {
      const u = (t - .8) / (imp - .8), x = W * 1.05 + (cx - W * 1.05) * u * u * (3 - 2 * u) * 0 + (cx - W * 1.05) * u, y = -H * .1 + (gy - 20 + H * .1) * u * u; const r = 14 + u * 30;
      const ang = Math.atan2((gy + H * .1) * 2 * u, cx - W * 1.05);
      for (let i = 0; i < 26; i++) { const k = i / 26, tx = x - (cx - W * 1.05) * .5 * k * 1, ty = y - (gy + H * .1) * 2 * u * .3 * k; g.globalAlpha = (1 - k) * .75; glow(tx - (x - tx) * 0 + (W * 1.05 - cx) * 0, ty, r * (1.6 - k), 1, k < .3 ? '255,230,160' : '255,110,30'); } g.globalAlpha = 1;
      glow(x, y, r * 3, .9, '255,150,50'); g.fillStyle = '#ffeab0'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#ff8a2a'; g.beginPath(); g.arc(x - 3, y - 3, r * .6, 0, 7); g.fill();
      if (!fired.m) { fired.m = 1; sx('swish'); }
    }
    /* удар */
    if (t >= imp) {
      if (!fired.i) { fired.i = 1; sx('bad'); for (let i = 0; i < 70; i++)sparks.push({ x: cx, y: gy, vx: rnd(-420, 420), vy: rnd(-620, -120), l: rnd(.6, 1.6), a: 0, c: Math.random() < .5 ? '#ffd24d' : '#ff7a2a' }); }
      const u = seg(t, imp, imp + 1.2);
      g.strokeStyle = `rgba(190,170,140,${.7 * (1 - u)})`; g.lineWidth = 10 * (1 - u) + 1; g.beginPath(); g.ellipse(cx, gy + 6, 40 + u * W * .35, 8 + u * 28, 0, 0, 7); g.stroke();
      glow(cx, gy, 140 * (1 - u * .4), .6 * (1 - u * .6), '255,160,60');
      g.fillStyle = '#0a0d12'; g.beginPath(); g.ellipse(cx, gy + 6, 78, 14, 0, 0, 7); g.fill();
    }
    /* яйцо */
    if (t >= imp + .5 && t < 5.2) { const u = seg(t, imp + .5, 5.1), crack = seg(t, 3.2, 5.0), wob = Math.sin(t * (6 + u * 18)) * (.02 + u * .1) * (t > 3.4 ? 1 : 0); egg(cx, gy + 4, H / 560 * 1.15, wob, crack, .25 + crack * .75 + .15 * Math.sin(t * 9)); if (t > 3.4 && !fired.w) { fired.w = 1; sx('pop'); } }
    /* вылупление */
    const tb = 5.1;
    if (t >= tb) {
      if (!fired.b) { fired.b = 1; sx('win'); for (let i = 0; i < 18; i++)shards.push({ x: cx + rnd(-30, 30), y: gy - rnd(20, 90), vx: rnd(-380, 380), vy: rnd(-520, -120), r: rnd(0, 6), vr: rnd(-9, 9), s: rnd(8, 20) }); for (let i = 0; i < 50; i++)sparks.push({ x: cx, y: gy - 40, vx: rnd(-300, 300), vy: rnd(-500, -60), l: rnd(.5, 1.2), a: 0, c: '#8dffb0' }); }
      flash(Math.max(0, 1 - (t - tb) / .45) * .95);
      const k = H / 560 * .8;
      const su = seg(t, tb, tb + .5), ex = t < 6.6 ? cx : cx + (t - 6.6) * (t - 6.6) * W * 1.5;
      const stg = t > 6.0 ? 2 : 0, run = t > 6.6 ? 1 : 0;
      let ok = false; try { if (RS.spr && RS.spr.stunt) { ok = true; g.save(); g.globalAlpha = su; const bounce = t < 5.6 ? -Math.sin(su * Math.PI) * 20 : 0; RS.paint(g, 'stunt', ex - 22 * k, gy + 8 + bounce, k * (.6 + .4 * ease(su)), { t, crawl: run ? 1 : 0, phase: (t * 3) % 1, lift: t < 6 ? .6 : 0, look: { x: 400, y: -40 }, lookAmt: .6, shadow: false, stage: stg }); g.restore(); } } catch (e) { }
      if (!ok) { g.fillStyle = '#d3262e'; g.beginPath(); g.ellipse(ex, gy - 40, 50, 40, 0, 0, 7); g.fill(); }
      if (t > 5.5 && t < 6.2) { g.fillStyle = '#ffe14d'; g.font = `900 ${H * .14}px sans-serif`; g.textAlign = 'center'; g.globalAlpha = 1 - seg(t, 5.9, 6.2); g.fillText('!', cx + 70 * k, gy - 200 * k); g.globalAlpha = 1; }
      /* турбо зажигание */
      if (t > 6.0 && !fired.t) { fired.t = 1; sx('swish'); }
      if (t > 6.0 && t < 6.6) { glow(cx - 60 * k, gy - 120 * k, 120 * seg(t, 6, 6.6) + 20, .6, '255,200,90'); }
      if (t >= 6.6) {
        if (!fired.r) { fired.r = 1; sx('win'); }
        const u = (t - 6.6); for (let i = 0; i < 3; i++) { const r = ((u * 1.4 - i * .12)); if (r > 0 && r < 1) { g.strokeStyle = `rgba(255,255,255,${.8 * (1 - r)})`; g.lineWidth = 6 * (1 - r) + 1; g.beginPath(); g.ellipse(cx, gy - 40, r * W * .6, r * H * .35, 0, 0, 7); g.stroke(); } }
        for (let i = 0; i < 14; i++) { const yy = gy - 30 - i * 14 + Math.sin(i * 7) * 12, len = 120 + (i * 53 % 200) * Math.min(1, u * 2); g.strokeStyle = `rgba(255,${180 + i * 4},100,${.55 * Math.min(1, u * 3)})`; g.lineWidth = 3; g.beginPath(); g.moveTo(ex - 100 * k, yy * 1); g.lineTo(ex - 100 * k - len, yy); g.stroke(); }
      }
    }
    /* частицы */
    const dt = 1 / 60;
    sparks = sparks.filter(s => (s.a += dt) < s.l); sparks.forEach(s => { s.vy += 900 * dt; s.x += s.vx * dt; s.y += s.vy * dt; g.globalAlpha = 1 - s.a / s.l; g.fillStyle = s.c; g.beginPath(); g.arc(s.x, s.y, 3, 0, 7); g.fill(); }); g.globalAlpha = 1;
    shards.forEach(s => { if (t > 6.6) return; s.vy += 1100 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.r += s.vr * dt; if (s.y > gy + 20) { s.y = gy + 20; s.vy *= -.25; s.vx *= .6; } g.save(); g.translate(s.x, s.y); g.rotate(s.r); g.fillStyle = '#3a4650'; g.strokeStyle = '#7dffa8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-s.s / 2, s.s / 3); g.lineTo(0, -s.s / 2); g.lineTo(s.s / 2, s.s / 3); g.closePath(); g.fill(); g.stroke(); g.restore(); });
    g.restore();
    if (t > 2.4 && t < 2.55) flash((1 - (t - 2.4) / .15) * .9);
    if (t > 6.6 && t < 6.75) flash(.5 * (1 - (t - 6.6) / .15));
    /* затемнение */
    const fo = seg(t, 8.3, 9.1); if (fo > 0) { g.fillStyle = `rgba(0,0,0,${fo})`; g.fillRect(0, 0, W, H); }
    const fi = 1 - seg(t, 0, .5); if (fi > 0) { g.fillStyle = `rgba(0,0,0,${fi})`; g.fillRect(0, 0, W, H); }
    if (t >= 9.1 || skip) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }
  function finish() { if (done) return; done = 1; cancelAnimationFrame(raf); const d = X.cb; X.cb = null; if (cv) { cv.remove(); cv = null; } removeEventListener('resize', rs); if (d) try { d(); } catch (e) { console.error(e); } }
  function rs() { if (!cv) return; W = cv.width = innerWidth; H = cv.height = innerHeight; }
  X.playCanvas = function (cb) {
    X.cb = cb; done = 0; skip = 0; sparks = []; shards = []; fired = {}; stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + .4, p: Math.random() * 9 }));
    try { RS.need('stunt'); } catch (e) { }
    cv = document.createElement('canvas'); cv.id = 'stIntro'; cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:9999;background:#000;touch-action:none'; document.body.appendChild(cv); g = cv.getContext('2d'); rs(); addEventListener('resize', rs);
    const sk = document.createElement('button'); sk.textContent = 'Пропустить ⏭'; sk.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:10000;padding:8px 14px;border-radius:12px;border:0;background:rgba(255,255,255,.18);color:#fff;font:600 14px sans-serif'; sk.onclick = () => { skip = 1; sk.remove(); }; cv.addEventListener('remove', () => sk.remove()); document.body.appendChild(sk);
    const iv = setInterval(() => { if (!document.getElementById('stIntro')) { sk.remove(); clearInterval(iv); } }, 300);
    const start = () => { t0 = performance.now(); raf = requestAnimationFrame(frame); };
    let w = 0; const wait = setInterval(() => { w++; if ((RS.spr && RS.spr.stunt) || w > 12) { clearInterval(wait); start(); } }, 100);
  };
  /* видео: сначала turbo.mp4 рядом с HTML, затем встроенное, затем рисованная анимация */
  X.play = function (cb) {
    let fin = false, tries = 0, blobUrl = null; const v = document.createElement('video'), sk = document.createElement('button');
    v.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:9999;background:#000;object-fit:contain'; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
    sk.textContent = 'Пропустить ⏭'; sk.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:10000;padding:8px 14px;border-radius:12px;border:0;background:rgba(255,255,255,.22);color:#fff;font:600 14px sans-serif';
    const end = (ok) => { if (fin) return; fin = true; try { v.pause(); } catch (e) { } v.remove(); sk.remove(); if (blobUrl) URL.revokeObjectURL(blobUrl); if (ok) { if (cb) cb(); } else X.playCanvas(cb); };
    const next = () => {
      tries++;
      if (tries === 1) { v.src = 'turbo.mp4'; }
      else if (tries === 2 && typeof TURBO_B64 === 'string' && TURBO_B64.length > 100) { try { const bin = atob(TURBO_B64), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++)a[i] = bin.charCodeAt(i); blobUrl = URL.createObjectURL(new Blob([a], { type: 'video/mp4' })); v.src = blobUrl; } catch (e) { return end(false); } }
      else return end(false);
      v.load(); const p = v.play(); if (p && p.catch) p.catch(() => { v.muted = true; v.play().catch(() => { }); });
    };
    v.onerror = () => { if (!fin) next(); }; v.onended = () => end(true); sk.onclick = () => end(true);
    document.body.appendChild(v); document.body.appendChild(sk); next();
    setTimeout(() => { if (!fin && v.readyState < 2 && tries < 3) next(); }, 3500);
  };
  return X;
})();

/* ====== ОБУЧЕНИЕ ПРИ ПЕРВОМ ЗАХОДЕ ====== */
const TUT = (function () {
  const T = { on: false }; let i = 0, ov, hole, card, steps = [];
  const isMob = () => innerWidth < 700;
  function mk() {
    steps = [
      { sel: '#petName', t: '🏷️ Имя и вид', d: 'Здесь имя и вид улитки. Переименовать можно в Меню → Настройки. У Трюкача тут же пишутся правила: быстрая через 2 часа, прыгает через 4 часа.' },
      { sel: '#snailbox', t: '🐌 Это твоя улитка', d: 'Нажимай на неё — она обрадуется. Она сама ползает по террариуму, прячется в раковину и ложится спать, когда устала.' },
      { sel: '#statsL', alt: '#statsR', t: '📊 Показатели', d: 'Еда, энергия, настроение, чистота и влажность. Следи, чтобы шкалы не падали до нуля: тогда улитка заболеет.' },
      { sel: '[data-a="feed"]', t: '🍃 Покормить', d: 'У каждого вида свои любимые и опасные продукты. Любимое радует, а опасное вызывает расстройство.' },
      { sel: '[data-a="play"]', t: '🎮 Играть', d: 'Мини-игры приносят монеты и опыт. У каждой улитки есть любимая игра: в ней награда больше.' },
      { sel: '#terr', t: '🌿 Террариум', d: 'Тут живёт улитка. Он меняется днём и ночью, а ещё в разную погоду. Купленные декорации (камни, растения, цветы, домики) ставятся прямо сюда.' },
      { sel: '[data-a="care"]', t: '🧼 Уход', d: 'Убирай, увлажняй террариум и лечи. Чистая и влажная улитка быстрее растёт.' },
      { sel: '[data-a="diary"]', t: '📖 Дневник и объявления', d: 'Когда у дневника горит «!», разработчики написали новость. Загляни и прочитай.' },
      { sel: '[data-a="shop"]', t: '🛒 Магазин: террариумы', d: 'Во вкладке террариумов можно купить новые места: осенний лес, оазис, болото и вулкан. Некоторые карты дают только в награду, например Пляж или Кристальную пещеру в ежедневках.' },
      { sel: '[data-a="shop"]', t: '🪴 Магазин: декор', d: 'Декор делится на камушки, мох, растения, цветы и домики. В «Уходе» можно расставить до восьми предметов, как тебе нравится.' },
      { sel: '[data-a="shop"]', t: '🎩 Магазин: аксессуары', d: 'Шляпки, украшения и декор для раковины. Купи, нажми на предмет и улитка его наденет. Повторное нажатие снимает.' },
      { sel: '#snailbox', t: '✨ Особые улитки', d: 'У редких видов свои эффекты. Рубиновая светится красным, у обсидиановой и янтарной на панцире руда, у лунной полумесяц, у праздничной колпак и хлопушка с конфетти. Обычные улитки без свечения.' },
      { sel: '#snailbox', t: '🏎️ Трюкач', d: 'Через 2 часа у Трюкача растёт двигатель и монеты ×4. Через 4 часа появляется шлем, а рожки прячутся внутрь. Тогда она ещё и прыгает. Правила видны слева сверху.' },
      { sel: '[data-a="play"]', t: '🕹️ Мини-игры', d: 'Лабиринт, росинки, пазл с деталями, Флэппи-птичка, гонки и ещё много чего. В любимой игре улитки награда больше. Играть можно, пока хватает энергии.' },
      { sel: '[data-a="play"]', t: '🎲 Ставки', d: 'В играх есть ставки на гонку улиток: ставишь монеты на любимчика. Трюкач бежит быстрее всех, но выиграть могут все.' },
      { sel: '#btnMenu', t: '☰ Меню', d: 'Коллекция улиток, 🎁 ежедневные награды (монеты, уровни, карты, аксессуары, а на 30-й день Кото-улитка), коды и настройки. Улитки открываются по уровню и монетам: Трюкач требует 10 000 монет, 20 уровень и Рубиновую улитку.' },
      { sel: '#coins', alt: '#lvl', t: '🪙 Монеты и уровень', d: 'Зарабатывай монеты и опыт, повышай уровень и открывай новых улиток и карты. Удачи!' }
    ];
  }
  function el(s, alt) { let e = document.querySelector(s); if (!e || !e.offsetParent && getComputedStyle(e).position !== 'fixed') e = alt ? document.querySelector(alt) : e; return e; }
  function show() {
    const s = steps[i]; if (!s) return end(true);
    const e = el(s.sel, s.alt); if (!e) { i++; return show(); }
    const r = e.getBoundingClientRect(); if (r.width < 4) { i++; return show(); }
    const pad = 8, x = Math.max(4, r.left - pad), y = Math.max(4, r.top - pad), w = Math.min(innerWidth - 8, r.width + pad * 2), h = Math.min(innerHeight - 8, r.height + pad * 2);
    Object.assign(hole.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    const D = ov.querySelectorAll('.tt-d'), st = (e2, l, t2, w2, h2) => Object.assign(e2.style, { left: l + 'px', top: t2 + 'px', width: Math.max(0, w2) + 'px', height: Math.max(0, h2) + 'px' });
    st(D[0], 0, 0, innerWidth, y); st(D[1], 0, y + h, innerWidth, innerHeight - y - h); st(D[2], 0, y, x, h); st(D[3], x + w, y, innerWidth - x - w, h);
    card.innerHTML = `<div class="tt-n">${i + 1} / ${steps.length}</div><h3>${s.t}</h3><p>${s.d}</p><div class="tt-r"><button class="tt-skip" id="ttSkip">Пропустить обучение</button><button class="tt-next" id="ttNext">${i === steps.length - 1 ? 'Начать! 🌱' : 'Дальше →'}</button></div>`;
    const cw = Math.min(340, innerWidth - 24); card.style.width = cw + 'px';
    const below = y + h + 14 + 190 < innerHeight; let cy = below ? y + h + 14 : Math.max(10, y - 14 - 190); if (!below && y < 200) cy = Math.min(innerHeight - 200, y + h + 14);
    let cx = Math.max(12, Math.min(innerWidth - cw - 12, x + w / 2 - cw / 2)); card.style.left = cx + 'px'; card.style.top = cy + 'px';
    $('#ttNext').onclick = () => { try { A.sfx('pop'); } catch (e) { } i++; show(); }; $('#ttSkip').onclick = () => end(false);
  }
  function end(full) { if (!T.on) return; T.on = false; ov && ov.remove(); removeEventListener('resize', rs); try { S.tut = 1; save();  } catch (e) { } try { if (full) toast('Обучение пройдено! 🎓', 'gold'); } catch (e) { } const cb = T.cb; T.cb = null; if (cb) setTimeout(cb, 400); }
  function rs() { if (T.on) show(); }
  T.start = function (cb, force) {
    try { if (!force && S.tut) { if (cb) cb(); return; } } catch (e) { }
    if (T.on) return; mk(); i = 0; T.on = true; T.cb = cb;
    ov = document.createElement('div'); ov.id = 'tut'; ov.innerHTML = '<div class="tt-d"></div><div class="tt-d"></div><div class="tt-d"></div><div class="tt-d"></div><div class="tt-hole"></div><div class="tt-card"></div>'; document.body.appendChild(ov); hole = ov.querySelector('.tt-hole'); card = ov.querySelector('.tt-card');
    addEventListener('resize', rs); show();
  };
  return T;
})();


