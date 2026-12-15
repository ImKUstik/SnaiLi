/* ====== ОБЪЯВЛЕНИЯ (из Firebase, управляются через админ-панель) ====== */
const ANN_TEXT = 'Были технические неполадки. Приносим извинения: некоторые игроки могли потерять свои данные. Спасибо, что остаётесь с нами!';
const NEWS = (function () {
  const N = { list: [], said: false };
  const stat = () => ({ i: 'ann1', t: 0, x: ANN_TEXT, st: 1 });
  const all = () => N.list.filter(n => !n.del).concat(N.list.some(n => n.i === 'ann1' && n.del) ? [] : [stat()]);
  const seen = () => (S.seenNews = S.seenNews || (S.ann1 ? ['ann1'] : []));
  N.fetch = async () => { if (!CODE_DB) { N.err = 'База не подключена'; return false; } try { const r = await fetch(dbU('board/p') + '?_=' + Date.now()); if (!r.ok) { N.err = 'Не удалось прочитать базу (HTTP ' + r.status + '). Обнови правила в Firebase из файла firebase_rules.txt'; return false; } N.err = ''; const j = await r.json(); N.list = j ? JSON.parse(j) : []; N.ok = true; N.upd(true); return true; } catch (e) { N.err = 'Нет связи с базой'; return false; } };
  N.unread = () => all().filter(n => !seen().includes(n.i));
  N.upd = (say) => { try { const u = N.unread(), d = $('#dotD'); if (d) d.hidden = !u.length; if (say && u.length && !N.said) { N.said = true; A.sfx('notify'); toast('📢 Новое объявление в дневнике', 'gold'); } } catch (e) { } };
  N.markSeen = () => { S.seenNews = all().map(n => n.i); S.ann1 = 1; save(); N.upd(); };
  N.html = () => { const u = N.unread().map(n => n.i); const h = all().sort((a, b) => b.t - a.t).map(n => `<div class="li" style="background:#fff3c8;border:2px solid #f0c24a"><div><b>📢 Объявление${n.t ? ' · ' + new Date(n.t).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : ''}${u.includes(n.i) ? ' · новое' : ''}</b><div class="sub" style="margin:2px 0 0">${String(n.x).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]))}</div></div></div>`).join(''); setTimeout(N.markSeen, 800); return h; };
  N.put = async (list, key) => { try { const r = await fetch(dbU('board'), { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ p: JSON.stringify(list), k: key }) }); if (r.ok) { N.list = list; return 'ok'; } N.code = r.status; return r.status === 401 || r.status === 403 ? 'key' : 'err'; } catch (e) { N.code = 0; return 'err'; } };
  N.adminUI = async () => {
    const box = $('#nwl'); if (!box) return; await N.fetch();
    const items = all(); box.innerHTML = (N.err ? `<p class="sub" style="color:#b3261e">${N.err}</p>` : '') + items.map(n => `<div class="li"><div class="sub" style="margin:0;flex:1">${n.st ? '(встроенное) ' : ''}${String(n.x).replace(/[<>&]/g, '')}</div><button class="btn rose sm" data-nd="${n.i}">🗑 Удалить</button></div>`).join('') || '<p class="sub">Объявлений нет</p>';
    $$('[data-nd]').forEach(b => b.onclick = async () => { const key = ($('#nwk').value || '').trim(); if (!key) return toast('Введи секретный ключ', 'bad'); const id = b.dataset.nd, nl = id === 'ann1' ? N.list.filter(n => n.i !== 'ann1').concat([{ i: 'ann1', del: 1, t: 0, x: '' }]) : N.list.filter(n => n.i !== id), r = await N.put(nl, key); toast(r === 'ok' ? 'Удалено' : r === 'key' ? 'База отказала (HTTP ' + N.code + '): ключ не совпал с правилами или правила не опубликованы' : 'Нет связи с базой', r === 'ok' ? '' : 'bad'); N.adminUI(); });
  };
  N.adminInit = () => {
    N.adminUI(); const a = $('#nwa'); if (!a) return;
    a.onclick = async () => { const key = ($('#nwk').value || '').trim(), x = ($('#nwt').value || '').trim().slice(0, 400); if (!key) return toast('Введи секретный ключ', 'bad'); if (!x) return toast('Напиши текст', 'bad'); await N.fetch(); const r = await N.put([{ i: Date.now().toString(36), t: Date.now(), x }].concat(N.list).slice(0, 15), key); if (r === 'ok') { $('#nwt').value = ''; toast('📢 Опубликовано', 'gold'); } else toast(r === 'key' ? 'База отказала (HTTP ' + N.code + '): ключ не совпал с правилами или правила не опубликованы' : 'Нет связи с базой', 'bad'); N.adminUI(); };
  };
  setTimeout(() => { N.fetch(); }, 2500); setInterval(() => N.fetch(), 180000); setInterval(() => N.upd(false), 1500);
  return N;
})();
function annHtml() { return NEWS.html(); }
function annOnce() { }
/* правила Трюкача возле имени */
function stuntInfo(p) {
  let e = document.getElementById('stRules'); const host = document.getElementById('petAge'); if (!host) return;
  if (!p || p.sp !== 'stunt') { if (e) e.remove(); return; }
  if (!e) { e = document.createElement('div'); e.id = 'stRules'; e.className = 'psub'; e.style.cssText = 'font-size:12px;line-height:1.35;margin-top:2px;color:#a4331a;font-weight:700'; host.parentNode.appendChild(e); }
  const h = stuntHours(p), f = x => { const m = Math.max(0, Math.ceil((x - h) * 60)); return Math.floor(m / 60) + ' ч ' + (m % 60) + ' мин'; };
  e.innerHTML = (h >= 2 ? '🏎️ Двигатель: быстрая ✓' : `🏎️ Быстрой станет через 2 ч (ещё ${f(2)})`) + '<br>' + (h >= 4 ? '⛑️ Шлем: умеет прыгать ✓' : `⛑️ Прыгать начнёт через 4 ч (ещё ${f(4)})`);
}

/* ====== НАСТОЯЩАЯ 3D-УЛИТКА (объёмные шары, вращение, взгляд за мышкой) ====== */
const SN3D = (function () {
  const hx = h => { h = (h || '#888').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0]; };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), rgb = (c, k = 1) => `rgb(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0})`;
  const W = [255, 255, 255];
  function sph(g, x, y, r, col, spec) {
    const q = g.createRadialGradient(x - r * .35, y - r * .42, r * .08, x, y, r); q.addColorStop(0, rgb(mix(col, W, .3))); q.addColorStop(.55, rgb(col, 1)); q.addColorStop(1, rgb(col, .8));
    g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    if (spec) { g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x - r * .38, y - r * .45, r * .2, r * .13, -.6, 0, 7); g.fill(); }
  }
  function build(k, t, lk) {
    const sp = SP[k] || {}, c = sp.col || {}, body = hx(c.body || '#b9966a'), belly = hx(c.belly || '#e8d3b0'), s1 = hx(c.s1 || '#a0703c'), s2 = hx(c.s2 || '#5a3a1c');
    const sz = Math.max(.8, Math.min(1.25, .9 + (sp.sz || 1) * .1)), P = [];
    const add = (x, y, z, r, col, o) => P.push(Object.assign({ x: x * sz, y: y * sz, z: z * sz, r: r * sz, col }, o));
    /* тело */
    const N = 130;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1), sm = Math.min(1, u * 2.4), prof = .07 + .27 * (sm * sm * (3 - 2 * sm)) * (1 - .12 * u), wave = 1 + .06 * Math.sin(u * 9 - t * 3), r = prof * wave, x = -1.75 + u * 2.7, y = r * .92;
      add(x, y, 0, r, body);
      if (u > .12 && i % 2 === 0) { add(x, r * .45, r * .5, r * .7, mix(body, belly, .25)); add(x, r * .45, -r * .5, r * .7, mix(body, belly, .25)); }
    }
    /* шея и голова: поднимается и тянется к мыши */
    const lx = lk.x, ly = lk.y, H = [1.5 + lx * .12, .98 + ly * .22 + .03 * Math.sin(t * 1.6), 0];
    for (let i = 0; i <= 30; i++) { const u = i / 30, e = u * u * (3 - 2 * u); add(.95 + (H[0] - .95) * e * 1.0 + .25 * Math.sin(u * 3.14) * .4, .3 + (H[1] - .3) * e, 0, .3 - .03 * u, mix(body, belly, .08)); }
    add(H[0], H[1], 0, .34, mix(body, belly, .05), { head: 1 }); add(H[0] + .24, H[1] - .1, 0, .22, mix(body, belly, .15));
    add(H[0] + .1, H[1] - .08, .29, .08, [255, 140, 150], { blush: 1 }); add(H[0] + .1, H[1] - .08, -.29, .08, [255, 140, 150], { blush: 1 });
    [-1, 1].forEach(s => {
      const ex = H[0] + .12 + lx * .14, ey = H[1] + .66 + ly * .1 + .03 * Math.sin(t * 2 + s), ez = s * .22;
      for (let i = 0; i < 14; i++) { const u = i / 14; add(H[0] + .04 + (ex - H[0] - .04) * u, H[1] + .15 + (ey - H[1] - .15) * u, s * (.12 + (ez * s - .12) * u * s), .055 - .01 * u, mix(body, belly, .3)); }
      add(ex, ey, ez, .115, [252, 252, 252], { eye: 1, s });
    });
    /* спиральная раковина */
    const T = 260, cx = -.42, cy = .88, turns = 3.1, sc = .78;
    for (let i = 0; i < T; i++) {
      const f = (i + 1) / T, tt = Math.pow(f, .92), th = tt * turns * 6.283 + .6, D = (.06 + .66 * Math.pow(tt, 1.12)) * sc, rt = (.09 + .43 * Math.pow(tt, 1.06)) * sc;
      const band = Math.max(0, Math.sin(th * 2.2) - .3) * .9, col = mix(mix(s1, W, .1), s2, band).map(v => v * (.72 + .28 * Math.pow(tt, .6)));
      add(cx + Math.cos(th) * D, cy + Math.sin(th) * D, -.12 + tt * .38, rt, col, { shell: 1 });
    }
    if (k === 'stunt') { for (let i = 0; i < 6; i++) add(-.6 - i * .16, 1.78 + i * .02, 0, .1, mix([170, 180, 190], W, i % 2 * .3)); add(-1.6, 1.8, 0, .14, [255, 170, 60]); add(H[0], H[1] + .22, 0, .38, [26, 34, 90], { helm: 1 }); }
    return P;
  }
  function draw(cv, k, ang, t, look, dpr) {
    const g = cv.getContext('2d'), w = cv.width, h = cv.height; g.clearRect(0, 0, w, h);
    const a = ang * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), U = Math.min(w / 4.4, h / 2.6), gx = w / 2, gy = h * .88, cT = Math.cos(.2), sT = Math.sin(.2);
    const bob = 1 + .012 * Math.sin(t * 2.2), P = build(k, t, look);
    P.forEach(p => { const cxm = -.2 * 0; p.X = p.x * ca + p.z * sa; p.Z = -p.x * sa + p.z * ca; });
    P.sort((p, q) => p.Z - q.Z);
    P.forEach(p => { const per = 1 / (1 - p.Z * .1), sx = gx + (p.X + .0) * U * per, sy = gy - (p.y * cT - p.Z * sT) * U * per * bob, r = p.r * U * per; p.sx = sx; p.sy = sy; p.sr = r; sph(g, sx, sy, r, p.col, p.eye || p.shell || p.head);
      if (p.eye) { const dx = look.x, dy = -look.y, n = Math.hypot(dx, dy) || 1; g.fillStyle = '#16121c'; g.beginPath(); g.arc(sx + dx / n * r * .32 * Math.min(1, n), sy + dy / n * r * .32 * Math.min(1, n), r * .52, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(sx + dx / n * r * .22 - r * .18, sy + dy / n * r * .22 - r * .2, r * .16, 0, 7); g.fill(); }
      if (p.head) { /* улыбка на стороне, обращённой к зрителю */ const fx = (1 * ca) * 1; const mx = sx + (.3 * ca + .02) * U * per * .9, my = sy + r * .38; g.strokeStyle = 'rgba(70,30,30,.85)'; g.lineWidth = Math.max(1.5, r * .06); g.lineCap = 'round'; g.beginPath(); g.arc(mx - r * .1, my - r * .1, r * .28, .2, 1.7); g.stroke(); }
    });
  }
  return { draw };
})();

/* ====== ГРЯЗЬ В ТЕРРАРИУМЕ: три мышкой ====== */
const DIRT = {
  cv: null, g: null, L: [], W: 0, H: 0, foam: [], drag: null, raf: 0, hint: null, nPrev: -1,
  n(p) { return clamp(Math.ceil((94 - p.clean) / 6), 0, 14) },
  init() {
    const t = document.getElementById('terr'); if (!t || DIRT.cv) return; const c = document.createElement('canvas'); c.id = 'dirt'; t.appendChild(c); DIRT.cv = c; DIRT.g = c.getContext('2d');
    const h = document.createElement('div'); h.id = 'dirtHint'; t.appendChild(h); DIRT.hint = h;
    const pos = e => { const r = t.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * DIRT.W, (e.clientY - r.top) / r.height * DIRT.H] };
    t.addEventListener('pointerdown', e => { if (!t.classList.contains('scrub') || t.classList.contains('spraying')) return; DIRT.drag = pos(e); });
    t.addEventListener('pointermove', e => { if (!DIRT.drag || !(e.buttons & 1) || t.classList.contains('spraying')) { if (!(e.buttons & 1)) DIRT.drag = null; return; } const q = pos(e), d = Math.hypot(q[0] - DIRT.drag[0], q[1] - DIRT.drag[1]); DIRT.wipe(q[0], q[1], d); DIRT.drag = q; });
    addEventListener('pointerup', () => { DIRT.drag = null; });
  },
  make(i) { const s = (i * 9301 + 49297 + Math.floor(Math.random() * 1e6)) % 233280 / 233280, r = () => Math.random(); return { xf: .08 + r() * .84, yf: .12 + r() * .76, rf: .045 + r() * .05, k: Math.floor(r() * 3), wear: 0, sd: s, bl: Array.from({ length: 6 }, () => [(r() - .5) * 1.4, (r() - .5) * 1.0, .45 + r() * .6, .5 + r() * .5]) } },
  sync(p) {
    DIRT.init(); const t = document.getElementById('terr'); if (!t || !DIRT.cv) return; const W = t.clientWidth, H = t.clientHeight; let ch = false;
    if (W !== DIRT.W || H !== DIRT.H) { DIRT.W = W; DIRT.H = H; DIRT.cv.width = W; DIRT.cv.height = H; ch = true; }
    const n = DIRT.n(p); while (DIRT.L.length < n) { DIRT.L.push(DIRT.make(DIRT.L.length)); ch = true; }
    while (DIRT.L.length > n) { let bi = 0; DIRT.L.forEach((s, i) => { if (s.wear > DIRT.L[bi].wear) bi = i }); DIRT.L.splice(bi, 1); ch = true; }
    const on = n > 0 && !p.sleep; t.classList.toggle('scrub', on); if (DIRT.hint) { DIRT.hint.hidden = !on; DIRT.hint.textContent = `🧽 Грязно! Три пятна мышкой: осталось ${n}`; }
    if (ch) DIRT.draw();
  },
  draw() {
    const g = DIRT.g; if (!g) return; const W = DIRT.W, H = DIRT.H; g.clearRect(0, 0, W, H);
    DIRT.L.forEach(s => { const x = s.xf * W, y = s.yf * H, R = s.rf * W, a = 1 - s.wear * .96; g.save(); g.globalAlpha = Math.max(0, a);
      s.bl.forEach(b => { const bx = x + b[0] * R * 1.4, by = y + b[1] * R * 1.1, br = R * b[2] * 1.2; const col = s.k === 0 ? '92,66,36' : s.k === 1 ? '70,120,56' : '200,214,190'; const gr = g.createRadialGradient(bx, by, 0, bx, by, br); gr.addColorStop(0, `rgba(${col},${.62 * b[3]})`); gr.addColorStop(.7, `rgba(${col},${.36 * b[3]})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(bx, by, br, 0, 6.3); g.fill(); });
      if (s.k === 2) { g.fillStyle = 'rgba(255,255,255,.35)'; s.bl.forEach(b => { g.beginPath(); g.arc(x + b[0] * R * 1.2, y + b[1] * R * .9, 2 + b[2] * 2, 0, 6.3); g.fill(); }); }
      else { g.fillStyle = s.k === 0 ? 'rgba(60,40,20,.45)' : 'rgba(40,80,30,.45)'; s.bl.forEach(b => { g.beginPath(); g.arc(x + b[1] * R * 1.5, y + b[0] * R * 1.1, 1.5 + b[3] * 2.5, 0, 6.3); g.fill(); }); }
      g.restore(); });
    DIRT.foam.forEach(f => { g.globalAlpha = Math.max(0, f.l); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.3); g.fill(); g.strokeStyle = 'rgba(180,225,255,.8)'; g.lineWidth = 1; g.stroke(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(f.x - f.r * .3, f.y - f.r * .3, f.r * .25, 0, 6.3); g.fill(); g.globalAlpha = 1; });
  },
  loop() { if (DIRT.raf) return; const f = () => { DIRT.foam = DIRT.foam.filter(b => (b.l -= .03) > 0); DIRT.foam.forEach(b => { b.y -= .5; b.x += b.vx; }); DIRT.draw(); DIRT.raf = DIRT.foam.length ? requestAnimationFrame(f) : 0; }; DIRT.raf = requestAnimationFrame(f); },
  wipe(x, y, d) {
    if (d < 1) return; let hit = false, done = null; DIRT.L.forEach(s => { const sx = s.xf * DIRT.W, sy = s.yf * DIRT.H, R = s.rf * DIRT.W * 1.5 + 22; if (Math.hypot(x - sx, y - sy) < R) { hit = true; s.wear = Math.min(1, s.wear + d / (s.rf * DIRT.W * 5)); if (s.wear >= 1 && !done) done = s; } });
    for (let i = 0; i < 2; i++) DIRT.foam.push({ x: x + (Math.random() - .5) * 26, y: y + (Math.random() - .5) * 26, r: 3 + Math.random() * 6, l: 1, vx: (Math.random() - .5) * .6 });
    if (hit && Math.random() < .25) { try { A.sfx('tap') } catch (e) { } }
    if (done) { const p = P(); p.clean = Math.min(100, p.clean + 6); S.stats.cleans = (S.stats.cleans || 0) + 1; try { gain(2, false); track('clean'); A.sfx('sparkle'); } catch (e) { } for (let i = 0; i < 14; i++) DIRT.foam.push({ x: done.xf * DIRT.W + (Math.random() - .5) * 60, y: done.yf * DIRT.H + (Math.random() - .5) * 40, r: 4 + Math.random() * 8, l: 1.4, vx: (Math.random() - .5) * 1.2 }); DIRT.sync(p); if (DIRT.n(p) === 0) { try { toast('✨ Террариум сверкает!'); logToday().cleans++; addXP(5); hist('Уборка террариума'); } catch (e) { } } try { render(); save(); } catch (e) { } }
    DIRT.loop();
  }
};
function badName(n) { const s = String(n || '').toLowerCase().replace(/[^a-zа-яё0-9]/g, '').replace(/[1!]/g, 'i'); return /kustik|кустик|imkust|имкуст|kust1k|kystik|куст[иi]к|kustic/.test(s) || s === 'ik' }

/* ====== ЭНЦИКЛОПЕДИЯ ====== */
const ORG = [
  ['Щупальца с глазами', 'eye', 'Верхняя пара щупалец несёт глаза: они различают свет и тень. Нижняя пара короткая и отвечает за обоняние и осязание. Щупальца втягиваются внутрь, как палец перчатки.'],
  ['Рот и радула', 'mouth', 'Во рту находится радула — язык-тёрка с тысячами зубчиков. Ею улитка соскабливает листья и нежную кожицу овощей.'],
  ['Голова и мозг', 'head', 'В голове расположены нервные узлы — «мозг» улитки. Они управляют движением, питанием и запоминанием запахов.'],
  ['Мускулистая нога', 'foot', 'Нога — один сплошной мускул. Она скользит по слизи и двигается волнами сокращений. Слизь защищает от царапин.'],
  ['Раковина', 'shell', 'Раковина строится мантией из кальция всю жизнь. Это дом и броня: в нём улитка прячется от жары, хищников и сухого воздуха.'],
  ['Мантия', 'collar', 'Мантия — складка кожи по краю устья. Она выделяет известь и слизь для раковины, а ещё образует «лёгочную» полость.'],
  ['Дыхальце', 'pneu', 'Через дыхальце наземная улитка дышит: оно открывается и закрывается, как клапан. Ты можешь заметить его по краю воротника.'],
  ['Сердце', 'heart', 'Сердце расположено внутри раковины и гоняет бесцветную (голубоватую) кровь — гемолимфу, в которой растворена медь.']
];
function encPanel(tab, sel) {
  tab = tab || 'f'; const T = [['f', '💡 Факты'], ['a', '🔬 Строение'], ['s', '🐌 Виды'], ['c', '🌿 Уход']]; let b = '';
  if (tab === 'f') { const d = Math.floor(Date.now() / 864e5) % FACTS.length; b = `<div class="li done" style="margin-bottom:10px"><div><b>🌟 Факт дня: ${FACTS[d][1]}</b><div class="sub" style="margin:4px 0 0">${FACTS[d][2]}</div></div></div><div class="list">${FACTS.map((f, i) => `<div class="li"><div><b>${f[0]} ${f[1]}</b><div class="sub" style="margin:3px 0 0">${f[2]}</div></div></div>`).join('')}</div>`; }
  if (tab === 'a') {
    const sp = P().sp, u = RS.stillURL(sp, {}); sel = sel == null ? 0 : sel; const o = ORG[sel];
    b = `<p class="sub">Нажимай на точки: каждая показывает орган на настоящей улитке.</p><div class="anat"><img src="${u || ''}" alt=""><div id="hots"></div></div><div class="li done" style="margin-top:10px"><div><b id="oN">${sel + 1}. ${o[0]}</b><div class="sub" style="margin:3px 0 0" id="oT">${o[2]}</div></div></div><div class="row" style="margin-top:8px">${ORG.map((x, i) => `<button class="tab ${i === sel ? 'on' : ''}" data-o="${i}">${i + 1}. ${x[0]}</button>`).join('')}</div>`;
  }
  if (tab === 's') b = `<div class="list">${SPK.map(k => { const s = SP[k]; return `<div class="li"><div style="width:96px">${snailSVG(k, { face: 'happy' })}</div><div style="flex:1;min-width:180px"><b>${s.n}</b> <i style="opacity:.6">${s.latin||''}</i><div style="margin:3px 0">${RAR(k)} <span class="pill">⏳ до ${s.life||6} лет</span></div><div class="sub" style="margin:3px 0">${s.d}</div><span class="pill">💧 от ${s.hum}%</span> <span class="pill">любит: ${s.love.slice(0, 3).map(x => FOODS[x].e).join(' ')}</span></div></div>`; }).join('')}</div>`;
  if (tab === 'c') b = `<div class="list">${[['💧', 'Влажность', 'Держи 70–90%. Меньше — улитка сохнет, больше 90% — появляется плесень. Опрыскивай террариум, но не заливай.'], ['🌡️', 'Тепло', 'Комфорт — 22–26 °C. Не ставь террариум на солнце.'], ['🥬', 'Питание', 'Свежие овощи и зелень, источник кальция всегда рядом. Нельзя: лимон, лук, чеснок, солёное и сладкое.'], ['🧼', 'Чистота', 'Убирай остатки еды, меняй подстилку. Грязь вызывает грибок.'], ['😴', 'Сон', 'Улитка отдыхает днём и ночью. Не буди её часто — она расстроится.'], ['🩺', 'Здоровье', 'Следи за настроением и шкалами. Если улитке плохо, заглядывай к ветеринару.']].map(x => `<div class="li"><div><b>${x[0]} ${x[1]}</b><div class="sub" style="margin:3px 0 0">${x[2]}</div></div></div>`).join('')}</div>`;
  modal(`<h2>🔬 Энциклопедия</h2><div class="tabs">${T.map(t => `<button class="tab ${t[0] === tab ? 'on' : ''}" data-et="${t[0]}">${t[1]}</button>`).join('')}</div>${b}`);
  $$('[data-et]').forEach(x => x.onclick = () => encPanel(x.dataset.et));
  $$('[data-o]').forEach(x => x.onclick = () => encPanel('a', +x.dataset.o));
  if (tab === 'a') {
    const sp = P().sp; if (!RS.spr[sp]) { toast('Улитка ещё рисуется…'); return; }
    const c = document.createElement('canvas'); c.width = 520; c.height = 340; const res = RS.paint(c.getContext('2d'), sp, 270, 318, 1.1, { t: 1.2, crawl: .1, phase: .3, look: { x: 400, y: -60 }, lookAmt: .6, shadow: true });
    const pos = { eye: res.tips[1], mouth: res.mouth, head: res.head, foot: [res.foot[0] + 40, res.foot[1] - 4], shell: res.shellC, collar: res.collar, pneu: res.pneu, heart: res.heartP };
    const xy = p => { const x = p.x != null ? p.x : p[0], y = p.y != null ? p.y : p[1]; return [(270 + x * 1.1) / 520 * 100, (318 + y * 1.1) / 340 * 100]; };
    $('#hots').innerHTML = ORG.map((o, i) => { const q = xy(pos[o[1]]); return `<button class="hs2 ${i === sel ? 'on' : ''}" data-o="${i}" style="left:${q[0]}%;top:${q[1]}%">${i + 1}</button>`; }).join('');
    $$('#hots [data-o]').forEach(x => x.onclick = () => encPanel('a', +x.dataset.o));
  }
}

