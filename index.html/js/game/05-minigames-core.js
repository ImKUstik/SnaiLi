/* ---------- общий итог игры: настоящая победа и настоящее поражение ---------- */
function finishGame(id, score, note, lost) {
  gameStop = null; const p = P(), sp = SP[p.sp], tr = TR[p.trait]; score = clamp(score, 0, 1); try { track('game'); track('g_' + id); } catch (e) { }
  const win = !lost && score >= .6, fav = sp.fav === id, base = GBASE[id] || 16;
  S.best = S.best || {}; const prev = S.best[id] || 0, rec = win && score > prev; if (rec) S.best[id] = score;
  let coins = win ? Math.round(base * (.4 + score * .9) * (fav ? 1.3 : 1) * ((tr.gm && tr.gm[id]) || 1)) : Math.round(base * .08 * score), xp = win ? Math.round(5 + score * 10) : 2;
  S.stats.plays++; logToday().plays++; track('play'); if (id === 'dew') track('dew');
  S.streak = win ? (S.streak > 0 ? S.streak + 1 : 1) : (S.streak < 0 ? S.streak - 1 : -1); S.stats.losses = (S.stats.losses || 0) + (win ? 0 : 1);
  let bonus = ''; if (win && S.streak >= 3) { const b = Math.min(20, S.streak * 2); coins += b; bonus = `<span class="pill">🔥 серия ${S.streak}: +${b} 🪙</span>`; }
  if (coins > 0) gain(coins, false); addXP(xp);
  if (win) { p.mood = clamp(p.mood + 9 * (tr.play || 1)); S.stats.wins++; logToday().wins++; track('win'); }
  else { p.mood = clamp(p.mood - (6 + (lost ? 4 : 0)) * (tr.play ? 1.2 : 1)); p.energy = clamp(p.energy - 4); }
  let rare = ''; if (win && Math.random() < .18) { const left = RARE.filter(k => !S.decor[k]); if (left.length) { const k = pick(left); S.decor[k] = 1; rare = `<div class="pill" style="font-size:16px">🎁 Редкая находка: ${DECOR[k][1]} ${DECOR[k][0]}!</div>`; A.sfx('sparkle'); } }
  hist(`Игра «${GAMES[id][0]}»: ${win ? 'победа' : 'ПОРАЖЕНИЕ'} (+${coins} 🪙)`); checkAch(); A.sfx(win ? 'win' : 'bad');
  if (win) { SS.play = true; SS.happy = Date.now() + 4000; setTimeout(() => { SS.play = false; render(); }, 4000); } else { SS.sadUntil = Date.now() + 5000; say('Ну вот… 😞', 3000); }
  const st = score >= .85 ? 3 : score >= .6 ? 2 : win ? 1 : 0;
  modal(`<div class="res"><div style="font-size:64px">${win ? '🏆' : '💔'}</div><h2 style="color:${win ? 'var(--leaf-d)' : '#c4465e'}">${win ? 'Победа!' : lost ? 'Поражение' : 'Не получилось'}</h2><div class="stars">${'⭐'.repeat(st)}${'☆'.repeat(3 - st)}</div>${note ? `<p class="sub">${note}</p>` : ''}${!win ? `<p class="sub">Улитка расстроилась: настроение −${lost ? 10 : 6}. Попробуй ещё раз, когда она отдохнёт.</p>` : ''}<div class="row" style="justify-content:center"><span class="pill">🪙 +${coins}</span><span class="pill">✨ +${xp} опыта</span>${fav ? '<span class="pill">⭐ любимая игра</span>' : ''}${rec ? '<span class="pill">🏅 новый рекорд</span>' : ''}${bonus}${!win && S.streak <= -2 ? `<span class="pill">поражений подряд: ${-S.streak}</span>` : ''}</div>${rare}<div class="row" style="justify-content:center"><button class="btn" id="again">Ещё раз</button><button class="btn ghost" id="pl">К играм</button></div></div>`);
  $('#again').onclick = () => startGame(id); $('#pl').onclick = () => playPanel(); render(); save();
}
/* ---------- лабиринт: лимит времени ---------- */
function mazeTimer() {
  const pill = $('#mi'); if (!pill) return; const m = /лучший путь: (\d+)/.exec(pill.textContent), opt = m ? +m[1] : 20, limit = Math.round(opt * 1.1 + 14); const t0 = Date.now(); const el = document.createElement('div'); el.className = 'timer'; el.style.width = '100%'; el.innerHTML = '<b id="mzt"></b>'; pill.after(el);
  const iv = setInterval(() => { const mz = $('#mz'); if (!mz || gameStop === null) { clearInterval(iv); return; } const l = 1 - (Date.now() - t0) / (limit * 1000), b = $('#mzt'); if (b) b.style.width = Math.max(0, l * 100) + '%'; if (l <= 0) { clearInterval(iv); finishGame('maze', .15, 'Время вышло: улитка не успела добраться до листочка.', true); } }, 200);
  const old = gameStop; gameStop = () => { clearInterval(iv); if (old) old(); };
}
/* ---------- рисуем сердца ---------- */
const hearts = (n, m) => '❤️'.repeat(Math.max(0, n)) + '🖤'.repeat(Math.max(0, m - n));
/* ---------- 8. ПОБЕГ ОТ ПТИЦЫ ---------- */
function gBird() {
  gShell('bird', `<div class="row"><span class="pill" id="bl">${hearts(3, 3)}</span><span class="pill" id="bp">Путь: 0%</span><span class="pill" id="bs">Стамина</span></div><canvas class="gc" id="bc" width="360" height="440"></canvas><button class="btn" id="bh" style="width:min(100%,360px);font-size:20px;padding:16px">🛡️ Прятаться (держи)</button><p class="sub">Появилось кольцо — птица скоро пикирует. Спрячься в раковину в момент удара. Пока ты прячешься, улитка не ползёт, а запас сил тает.</p>`);
  const c = $('#bc'), g = c.getContext('2d'), sp = P().sp; let lives = 3, prog = 0, hide = false, stam = 1, t = 0, nextB = 2.2, birds = [], stop = false, last = performance.now(), flash = 0, hitc = 0, safe = 0, done = false;
  const press = v => { if (!done) hide = v && stam > .05; };
  const bh = $('#bh'); ['pointerdown'].forEach(e => bh.addEventListener(e, ev => { ev.preventDefault(); press(true); })); ['pointerup', 'pointerleave', 'pointercancel'].forEach(e => bh.addEventListener(e, () => press(false)));
  c.addEventListener('pointerdown', e => { e.preventDefault(); press(true); }); c.addEventListener('pointerup', () => press(false)); c.addEventListener('pointerleave', () => press(false));
  const off = keyOn(e => { if (e.code === 'Space') { e.preventDefault(); press(e.type === 'keydown'); } }); const off2 = (() => { const f = e => { if (e.code === 'Space') press(false); }; document.addEventListener('keyup', f); return () => document.removeEventListener('keyup', f); })();
  gameStop = () => { stop = true; off(); off2(); };
  const end = (w) => { if (done) return; done = true; stop = true; off(); off2(); const sc = w ? (lives === 3 ? 1 : lives === 2 ? .8 : .62) : .12 + .3 * prog; setTimeout(() => finishGame('bird', sc, w ? `Дошла до листа! Осталось сердец: ${lives}.` : 'Птица выиграла: все жизни потеряны.', !w), 700); };
  function loop(n) {
    if (stop && !done) return; requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000); last = n; t += dt; flash = Math.max(0, flash - dt); hitc = Math.max(0, hitc - dt); safe = Math.max(0, safe - dt);
    if (!done) {
      if (hide) { stam -= dt * .42; if (stam <= 0) { stam = 0; hide = false; } } else stam = Math.min(1, stam + dt * .25);
      if (!hide) prog = Math.min(1, prog + dt * .03);
      nextB -= dt; if (nextB <= 0) { birds.push({ x: 60 + Math.random() * 240, y: 150 + Math.random() * 120, t: 0, warn: 1.5 - Math.min(.5, prog * .6), st: 0 }); nextB = 3.8 + Math.random() * 2.2 - prog * 1.0; }
      birds.forEach(b => { b.t += dt; if (b.st === 0 && b.t >= b.warn) { b.st = 1; b.t = 0; if (hide) { safe = .6; } else { lives--; flash = .5; hitc = .5; A.sfx('bad'); if (lives <= 0) end(false); } } else if (b.st === 1 && b.t > .45) b.st = 2; }); birds = birds.filter(b => b.st < 2);
      if (prog >= 1 && lives > 0) end(true);
    }
    /* картинка */
    const gr = g.createLinearGradient(0, 0, 0, 440); gr.addColorStop(0, '#9fe0a0'); gr.addColorStop(1, '#3d8a45'); g.fillStyle = gr; g.fillRect(0, 0, 360, 440);
    g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(50 + i * 52, 80 + (i % 3) * 40, 40, 14, 0, 0, TAU); g.fill(); }
    g.fillStyle = '#2f7a3a'; for (let i = 0; i < 50; i++) { const x = (i * 71) % 360, y = 320 + (i * 37) % 120; g.fillRect(x, y, 2, 10 + (i % 5)); }
    g.fillStyle = '#c9b27d'; g.fillRect(0, 392, 360, 48); g.fillStyle = '#8a6a3a'; g.fillRect(0, 392, 360, 4);
    g.font = '28px serif'; g.fillText('🍃', 322, 380);
    g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(24, 410, 312, 10); g.fillStyle = '#7cc47f'; g.fillRect(24, 410, 312 * prog, 10);
    birds.forEach(b => { if (b.st === 0) { const f = b.t / b.warn, r = 56 - 30 * f; g.strokeStyle = `rgba(210,40,50,${.4 + .5 * f})`; g.lineWidth = 3; g.beginPath(); g.arc(b.x, b.y, r, 0, TAU); g.stroke(); g.fillStyle = `rgba(0,0,0,${.12 + .22 * f})`; g.beginPath(); g.ellipse(b.x, b.y, 34 * (1 - f * .4) + 16, 20, 0, 0, TAU); g.fill(); g.font = '28px serif'; g.fillStyle = '#000'; g.globalAlpha = .6; g.fillText('🐦', b.x - 14, b.y - 30 + 10 * f * -1); g.globalAlpha = 1; } else { const f = b.t / .45; g.font = (36 + 30 * f) + 'px serif'; g.fillText('🐦', b.x - 20, 60 + (b.y + 250 - 60) * Math.min(1, f * 2) - (f > .5 ? (f - .5) * 160 : 0)); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.beginPath(); g.arc(b.x, b.y, 40 * f, 0, TAU); g.stroke(); } });
    const sx = 40 + prog * 250; RS.paint(g, sp, sx + 80, 392, .42, { t, crawl: hide ? 0 : 1, phase: (prog * 30) % 1, ret: hide ? 1 : 0, shadow: false, tint: hitc > 0 ? 'rgba(255,60,60,.4)' : null });
    if (safe > 0) { g.font = '700 22px sans-serif'; g.fillStyle = '#fff'; g.strokeStyle = '#2f7a3a'; g.lineWidth = 4; g.strokeText('Спасена!', 130, 330); g.fillText('Спасена!', 130, 330); }
    if (flash > 0) { g.fillStyle = `rgba(255,0,0,${flash * .5})`; g.fillRect(0, 0, 360, 440); }
    const bl = $('#bl'); if (bl) { bl.textContent = hearts(lives, 3); $('#bp').textContent = 'Путь: ' + Math.round(prog * 100) + '%'; $('#bs').textContent = 'Стамина ' + '▮'.repeat(Math.round(stam * 8)) + '▯'.repeat(8 - Math.round(stam * 8)); }
  }
  requestAnimationFrame(loop);
}
/* ---------- 9. ЛЕСНАЯ ТРОПА ---------- */
function gRun() {
  gShell('run', `<div class="row"><span class="pill" id="rl">${hearts(3, 3)}</span><span class="pill" id="rs">🍃 0</span><span class="pill" id="rt">⏱ 40</span></div><canvas class="gc" id="rcv" width="460" height="300" style="width:min(100%,460px)"></canvas><div class="row" style="justify-content:center"><button class="btn ghost" id="ru" style="padding:14px 34px;font-size:20px">⬆️</button><button class="btn ghost" id="rd" style="padding:14px 34px;font-size:20px">⬇️</button></div><p class="sub">Стрелки ↑ ↓ (или W/S), либо кнопки и касание верхней/нижней части. Камни и колючки отнимают сердца.</p>`);
  const c = $('#rcv'), g = c.getContext('2d'), sp = P().sp, LY = [150, 205, 260]; let lane = 1, ly = LY[1], hp = 3, leaves = 0, t = 40, obs = [], spd = 150, spn = .8, stop = false, last = performance.now(), inv = 0, done = false, dist = 0, hurt = 0, tm = 0;
  const mv = d => { if (!done) lane = clamp(lane + d, 0, 2); }; $('#ru').onclick = () => mv(-1); $('#rd').onclick = () => mv(1);
  c.addEventListener('pointerdown', e => { const r = c.getBoundingClientRect(); mv((e.clientY - r.top) / r.height < .5 ? -1 : 1); });
  const off = keyOn(e => { const m = { ArrowUp: -1, w: -1, ArrowDown: 1, s: 1 }[e.key]; if (m) { e.preventDefault(); mv(m); } }); gameStop = () => { stop = true; off(); };
  const end = (w) => { if (done) return; done = true; off(); const sc = w ? clamp(.55 + leaves / 30 + (hp - 1) * .08, .6, 1) : .1 + Math.min(.4, leaves / 40); setTimeout(() => finishGame('run', sc, w ? `Пройдено! Листьев собрано: ${leaves}, сердец: ${hp}.` : 'Все сердца потеряны.', !w), 600); };
  function loop(n) {
    if (stop && !done) return; requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000); last = n; tm += dt; inv = Math.max(0, inv - dt); hurt = Math.max(0, hurt - dt);
    if (!done) { t -= dt; spd = 150 + (40 - t) * 4.5; dist += spd * dt; ly += (LY[lane] - ly) * (1 - Math.exp(-dt * 14)); spn -= dt; if (spn <= 0) { spn = .55 + Math.random() * .6 - (40 - t) * .006; const l = (Math.random() * 3) | 0, k = Math.random(), type = k < .35 ? 'leaf' : k < .6 ? 'rock' : k < .82 ? 'thorn' : 'ant'; obs.push({ x: 500, l, type, w: type === 'ant' ? 24 : 30 }); if (Math.random() < .2) obs.push({ x: 500, l: (l + 1 + (Math.random() < .5 ? 1 : 0)) % 3, type: 'rock', w: 30 }); }
      obs.forEach(o => { o.x -= spd * dt * (o.type === 'ant' ? 1.25 : 1); if (!o.dead && o.x < 118 && o.x > 52 && o.l === lane && Math.abs(ly - LY[o.l]) < 22) { o.dead = true; if (o.type === 'leaf') { leaves++; A.sfx('coin'); } else if (!inv) { hp--; inv = 1.1; hurt = .4; A.sfx('bad'); if (hp <= 0) end(false); } } }); obs = obs.filter(o => o.x > -40 && !o.dead);
      if (t <= 0) end(true); }
    const bg = g.createLinearGradient(0, 0, 0, 300); bg.addColorStop(0, '#bfeaa0'); bg.addColorStop(1, '#5aa04a'); g.fillStyle = bg; g.fillRect(0, 0, 460, 300);
    g.fillStyle = '#3d7a3a'; for (let i = 0; i < 8; i++) { const x = ((i * 90 - dist * .15) % 720 + 720) % 720 - 90; g.beginPath(); g.ellipse(x, 40, 70, 40, 0, 0, TAU); g.fill(); }
    LY.forEach(y => { g.fillStyle = 'rgba(120,80,40,.55)'; g.fillRect(0, y - 14, 460, 36); g.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 14; i++) g.fillRect(((i * 70 - dist) % 980 + 980) % 980 - 30, y - 2, 28, 3); });
    obs.forEach(o => { const y = LY[o.l]; g.font = '30px serif'; g.textAlign = 'center'; g.fillStyle = '#000'; g.fillText(o.type === 'leaf' ? '🍃' : o.type === 'rock' ? '🪨' : o.type === 'thorn' ? '🌵' : '🐜', o.x, y + 8); });
    if (!(inv > 0 && ((tm * 14) | 0) % 2)) RS.paint(g, sp, 110, ly + 14, .34, { t: tm, crawl: 1, phase: (dist / 140) % 1, shadow: false, tint: hurt > 0 ? 'rgba(255,60,60,.45)' : null });
    if (hurt > 0) { g.fillStyle = `rgba(255,0,0,${hurt * .5})`; g.fillRect(0, 0, 460, 300); }
    const rl = $('#rl'); if (rl) { rl.textContent = hearts(hp, 3); $('#rs').textContent = '🍃 ' + leaves; $('#rt').textContent = '⏱ ' + Math.max(0, Math.ceil(t)); }
  }
  requestAnimationFrame(loop);
}
/* ---------- 10. ВИКТОРИНА ---------- */
function gQuiz() {
  const Q = shuffle(QUIZ).slice(0, 8); let i = 0, ok = 0, lives = 3, tm, dead = false; gameStop = () => { clearInterval(tm); dead = true; };
  gShell('quiz', '<div id="qz" style="width:100%"></div>');
  const show = () => {
    if (i >= Q.length || lives <= 0) { clearInterval(tm); const w = lives > 0; return finishGame('quiz', w ? clamp(.5 + ok / Q.length * .5, .6, 1) : ok / Q.length * .5, w ? `Верных ответов: ${ok} из ${Q.length}.` : `Ошибок слишком много. Верных ответов: ${ok}.`, !w); }
    const q = Q[i], opts = shuffle(q[1].map((t, k) => [t, k === q[2]])); let lock = false, t0 = Date.now();
    $('#qz').innerHTML = `<div class="row" style="justify-content:space-between"><span class="pill">Вопрос ${i + 1}/${Q.length}</span><span class="pill">${hearts(lives, 3)}</span></div><div class="timer"><b id="qt"></b></div><h3 style="font-size:19px;margin:10px 0 12px">${q[0]}</h3><div class="list">${opts.map((o, k) => `<button class="li" data-k="${k}"><b>${o[0]}</b></button>`).join('')}</div><div id="qex"></div>`;
    clearInterval(tm); tm = setInterval(() => { if (dead) return clearInterval(tm); const l = 1 - (Date.now() - t0) / 14000, b = $('#qt'); if (b) b.style.width = Math.max(0, l * 100) + '%'; if (l <= 0 && !lock) { lock = true; res(null); } }, 80);
    function res(k) { clearInterval(tm); const good = k != null && opts[k][1]; $$('#qz .li').forEach((b, j) => { b.disabled = true; if (opts[j][1]) b.classList.add('done'); }); if (k != null && !good) $$('#qz .li')[k].style.cssText = 'background:#ffe3e6;border-color:var(--bad)'; if (good) { ok++; A.sfx('coin'); } else { lives--; A.sfx('bad'); } setTimeout(() => { if (!dead) { i++; show(); } }, 1100); }
    $$('#qz .li').forEach(b => b.onclick = () => { if (lock) return; lock = true; res(+b.dataset.k); });
  }; show();
}

/* ====== ЕЩЁ ТРИ ИГРЫ: змейка, защита грядки, три в ряд ====== */
Object.assign(NEWGAMES, {
  snake: ['Слизистая змейка', '🐍', 'Ползи, оставляя слизь: ешь полезное, не бери вредное и не врезайся. 3 жизни'],
  guard: ['Защити грядку', '🛡️', 'Жуки лезут к салату. Лопай их тапом, но не трогай божью коровку'],
  match: ['Три в ряд', '🧩', 'Меняй соседние плитки местами и собирай еду. Набери очки за 20 ходов']
});
Object.assign(GBASE, { snake: 24, guard: 22, match: 22 });
const GOODE = () => Object.keys(FOODS).filter(k => FOODS[k].c === 'veg' || FOODS[k].c === 'fruit' || FOODS[k].c === 'leaf').map(k => FOODS[k].e);
const BADE = () => Object.keys(FOODS).filter(k => FOODS[k].c === 'bad').map(k => FOODS[k].e);

/* ---------- ЗМЕЙКА ---------- */
function gSnake() {
  gShell('snake', `<div class="row"><span class="pill" id="sl">${hearts(3, 3)}</span><span class="pill" id="sc">🍃 0/12</span></div><canvas class="gc" id="sk" width="360" height="360"></canvas><div class="row" style="gap:6px"><button class="btn ghost sm" data-d="3">◀</button><button class="btn ghost sm" data-d="0">▲</button><button class="btn ghost sm" data-d="2">▼</button><button class="btn ghost sm" data-d="1">▶</button></div>`);
  const c = $('#sk'), g = c.getContext('2d'), N = 15, CS = 24, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], GOAL = 12, good = GOODE(), bad = BADE();
  let body, dir, nd, lives = 3, eaten = 0, items = [], tick = 0, speed = 190, stop = false, done = false, last = performance.now(), acc = 0, flash = 0;
  const reset = () => { body = [[7, 8], [6, 8], [5, 8]]; dir = 1; nd = 1; };
  const free = () => { for (let i = 0; i < 200; i++) { const x = ri(0, N - 1), y = ri(0, N - 1); if (!body.some(b => b[0] === x && b[1] === y) && !items.some(b => b.x === x && b.y === y)) return [x, y]; } return [0, 0]; };
  const spawn = () => { while (items.filter(i => !i.bad).length < 2) { const [x, y] = free(); items.push({ x, y, e: pick(good), bad: false }); } if (items.filter(i => i.bad).length < 2 && Math.random() < .5) { const [x, y] = free(); items.push({ x, y, e: pick(bad), bad: true, ttl: 14 }); } };
  reset(); spawn();
  const turn = d => { if (d !== (dir + 2) % 4) nd = d; };
  $$('[data-d]').forEach(b => b.onclick = () => turn(+b.dataset.d));
  const off = keyOn(e => { const m = { ArrowUp: 0, w: 0, ArrowRight: 1, d: 1, ArrowDown: 2, s: 2, ArrowLeft: 3, a: 3 }[e.key]; if (m != null) { e.preventDefault(); turn(m); } });
  let sx = 0, sy = 0; c.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; }); c.addEventListener('pointerup', e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 16) return; turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0)); });
  gameStop = () => { stop = true; off(); };
  const end = w => { if (done) return; done = true; stop = true; off(); const sc = w ? (lives === 3 ? 1 : lives === 2 ? .8 : .64) : .1 + .4 * eaten / GOAL; setTimeout(() => finishGame('snake', sc, w ? `Собрано ${GOAL} вкусностей! Жизней осталось: ${lives}.` : 'Улитка врезалась слишком много раз.', !w), 500); };
  const hit = why => { lives--; flash = .5; A.sfx('bad'); say(why, 1500); if (lives <= 0) { end(false); return; } reset(); };
  const step = () => {
    dir = nd; const h = body[0], nx = h[0] + DX[dir], ny = h[1] + DY[dir];
    if (nx < 0 || ny < 0 || nx >= N || ny >= N) return hit('Стена! 🧱'); if (body.slice(0, -1).some(b => b[0] === nx && b[1] === ny)) return hit('Запуталась! 🌀');
    body.unshift([nx, ny]); const it = items.findIndex(i => i.x === nx && i.y === ny);
    if (it >= 0) { const o = items.splice(it, 1)[0]; if (o.bad) { A.sfx('bad'); lives--; flash = .5; body.pop(); body.pop(); if (body.length < 2) body.push(body[body.length - 1]); if (lives <= 0) { end(false); return; } } else { eaten++; A.sfx('coin'); speed = Math.max(95, speed - 7); if (eaten >= GOAL) { end(true); return; } } spawn(); } else body.pop();
    items.forEach(i => { if (i.bad && --i.ttl <= 0) i.gone = 1; }); items = items.filter(i => !i.gone); spawn();
  };
  function loop(n) {
    if (stop && !done) return; requestAnimationFrame(loop); const dt = n - last; last = n; flash = Math.max(0, flash - dt / 1000);
    if (!done) { acc += dt; while (acc >= speed) { acc -= speed; step(); if (done) break; } }
    g.fillStyle = '#6fbf73'; g.fillRect(0, 0, 360, 360); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { g.fillStyle = (x + y) % 2 ? '#79c97d' : '#6fbf73'; g.fillRect(x * CS, y * CS, CS, CS); }
    g.font = '19px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; items.forEach(i => { if (i.bad) { g.fillStyle = 'rgba(200,40,60,.25)'; g.beginPath(); g.arc(i.x * CS + 12, i.y * CS + 12, 12, 0, TAU); g.fill(); } g.fillStyle = '#000'; g.fillText(i.e, i.x * CS + 12, i.y * CS + 13); });
    for (let i = body.length - 1; i > 0; i--) { const b = body[i], k = 1 - i / body.length * .5; g.fillStyle = `rgba(190,235,255,${.9 * k})`; g.beginPath(); g.arc(b[0] * CS + 12, b[1] * CS + 12, 8 * k + 2, 0, TAU); g.fill(); g.fillStyle = `rgba(255,255,255,${.4 * k})`; g.beginPath(); g.arc(b[0] * CS + 10, b[1] * CS + 10, 3, 0, TAU); g.fill(); }
    const h = body[0]; g.font = '24px serif'; g.fillStyle = '#000'; g.save(); g.translate(h[0] * CS + 12, h[1] * CS + 12); if (dir === 3) g.scale(-1, 1); g.fillText('🐌', 0, 1); g.restore();
    if (flash > 0) { g.fillStyle = `rgba(255,0,0,${flash * .5})`; g.fillRect(0, 0, 360, 360); }
    const sl = $('#sl'); if (sl) { sl.textContent = hearts(lives, 3); $('#sc').textContent = `🍃 ${eaten}/${GOAL}`; }
  }
  requestAnimationFrame(loop);
}

