/* ---------- ЗАЩИТИ ГРЯДКУ ---------- */
function gGuard() {
  gShell('guard', `<div class="row"><span class="pill" id="gp">🥬 6/6</span><span class="pill" id="gt">⏱ 35</span><span class="pill" id="gk">Раздавлено: 0</span></div><canvas class="gc" id="gc" width="360" height="440"></canvas>`);
  const c = $('#gc'), g = c.getContext('2d'), T0 = 35; let plants = [0, 1, 2, 3, 4, 5].map(i => ({ x: i * 60, hp: 3, shake: 0 })), pests = [], t = 0, next = .6, kills = 0, mis = 0, stop = false, done = false, last = performance.now(), fx = [];
  const E = ['🐛', '🐜', '🐞', '🦗', '🪲'], BUG = ['🐛', '🦗', '🐜'];
  gameStop = () => { stop = true; };
  const end = () => { if (done) return; done = true; stop = true; const alive = plants.filter(p => p.hp > 0).length, w = alive >= 3; setTimeout(() => finishGame('guard', w ? .5 + alive / 12 + Math.max(0, .1 - mis * .03) : .1 + alive * .08, w ? `Спасено грядок: ${alive} из 6. Жуков раздавлено: ${kills}.` : 'Жуки съели почти весь салат.', !w), 500); };
  c.addEventListener('pointerdown', e => { if (done) return; e.preventDefault(); const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 360, y = (e.clientY - r.top) / r.height * 440; let best = null, bd = 1e9; pests.forEach(p => { const d = Math.hypot(p.x - x, p.y - y); if (d < 34 && d < bd) { bd = d; best = p; } }); if (!best) { fx.push({ x, y, t: .3, s: '·' }); return; } pests.splice(pests.indexOf(best), 1);
    if (best.friend) { mis++; A.sfx('bad'); fx.push({ x: best.x, y: best.y, t: .8, s: '−! 🐞' }); plants.forEach(p => p.hp > 0 && p.hp < 3 && 0); const q = plants.filter(p => p.hp > 0); if (q.length) { q[ri(0, q.length - 1)].hp--; } } else { kills++; A.sfx('coin'); fx.push({ x: best.x, y: best.y, t: .6, s: '💥' }); } });
  function loop(n) {
    if (stop && !done) return; requestAnimationFrame(loop); const dt = Math.min(.05, (n - last) / 1000); last = n;
    if (!done) {
      t += dt; next -= dt; if (next <= 0) { const friend = Math.random() < .17, k = t / T0; pests.push({ x: 20 + Math.random() * 320, y: -10, tx: ri(0, 5), e: friend ? '🐞' : pick(BUG), friend, v: 38 + k * 32 + Math.random() * 14, w: Math.random() * 6 }); next = Math.max(.35, 1.05 - k * .55) * (.8 + Math.random() * .5); }
      pests.forEach(p => { p.w += dt * 3; const pl = plants[p.tx]; if (!p.friend && pl.hp <= 0) { const live = plants.filter(q => q.hp > 0); if (live.length) p.tx = plants.indexOf(live[ri(0, live.length - 1)]); } const tx = plants[p.tx].x + 30 - 0; p.x += (tx - p.x) * dt * 1.2 + Math.sin(p.w) * .6; p.y += p.v * dt; if (p.y > 350) { if (p.friend) p.gone = 1; else { const q = plants[p.tx]; if (q.hp > 0) { q.hp--; q.shake = .4; A.sfx('bad'); } p.gone = 1; } } });
      pests = pests.filter(p => !p.gone); plants.forEach(p => p.shake = Math.max(0, p.shake - dt)); fx.forEach(f => f.t -= dt); fx = fx.filter(f => f.t > 0);
      if (plants.every(p => p.hp <= 0) || t >= T0) end();
    }
    const gr = g.createLinearGradient(0, 0, 0, 440); gr.addColorStop(0, '#c9ecff'); gr.addColorStop(.55, '#b7e3a0'); gr.addColorStop(1, '#6d8f4a'); g.fillStyle = gr; g.fillRect(0, 0, 360, 440); g.fillStyle = '#8a6a3a'; g.fillRect(0, 366, 360, 74); g.fillStyle = '#6f5230'; for (let i = 0; i < 18; i++) g.fillRect(i * 22, 366 + (i % 3) * 16, 12, 3);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; plants.forEach(p => { if (p.hp <= 0) { g.font = '20px serif'; g.fillText('🕳️', p.x + 30, 388); return; } g.font = (24 + p.hp * 6) + 'px serif'; g.fillText('🥬', p.x + 30 + (p.shake ? Math.sin(p.shake * 60) * 4 : 0), 376 - p.hp * 2); for (let i = 0; i < 3; i++) { g.fillStyle = i < p.hp ? '#e84a5f' : 'rgba(0,0,0,.2)'; g.fillRect(p.x + 12 + i * 12, 420, 9, 5); } g.fillStyle = '#000'; });
    g.font = '30px serif'; pests.forEach(p => { g.save(); g.translate(p.x, p.y); g.rotate(Math.sin(p.w) * .2); g.fillText(p.e, 0, 0); g.restore(); });
    g.font = '700 20px sans-serif'; fx.forEach(f => { g.globalAlpha = Math.min(1, f.t * 2); g.fillText(f.s, f.x, f.y - (1 - f.t) * 20); }); g.globalAlpha = 1;
    const gp = $('#gp'); if (gp) { gp.textContent = '🥬 ' + plants.filter(p => p.hp > 0).length + '/6'; $('#gt').textContent = '⏱ ' + Math.max(0, Math.ceil(T0 - t)); $('#gk').textContent = 'Раздавлено: ' + kills; }
  }
  requestAnimationFrame(loop);
}

/* ---------- ТРИ В РЯД ---------- */
function gMatch() {
  const N = 7, GOAL = 700; let moves = 20, score = 0, sel = null, busy = false, stop = false, done = false, kinds = shuffle(GOODE()).slice(0, 6), B = [];
  gameStop = () => { stop = true; };
  gShell('match', `<div class="row"><span class="pill" id="mp">⭐ 0/${GOAL}</span><span class="pill" id="mm">Ходов: 20</span></div><div class="timer" style="width:100%"><b id="mb" style="width:0"></b></div><div class="m3" id="m3"></div>`);
  const rnd0 = () => ri(0, 5), at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? -1 : B[y][x];
  const find = () => { const s = new Set(); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = B[y][x]; if (v < 0) continue; if (x < N - 2 && B[y][x + 1] === v && B[y][x + 2] === v) { let k = x; while (k < N && B[y][k] === v) s.add(y * N + k++); } if (y < N - 2 && B[y + 1][x] === v && B[y + 2][x] === v) { let k = y; while (k < N && B[k][x] === v) s.add(k++ * N + x); } } return s; };
  const init = () => { do { B = Array.from({ length: N }, () => Array.from({ length: N }, rnd0)); for (let i = 0; i < 20 && find().size; i++) { find().forEach(k => B[Math.floor(k / N)][k % N] = rnd0()); } } while (find().size || !hasMove()); };
  const hasMove = () => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (const [dx, dy] of [[1, 0], [0, 1]]) { const x2 = x + dx, y2 = y + dy; if (x2 >= N || y2 >= N) continue; [B[y][x], B[y2][x2]] = [B[y2][x2], B[y][x]]; const f = find().size > 0; [B[y][x], B[y2][x2]] = [B[y2][x2], B[y][x]]; if (f) return true; } return false; };
  const draw = (pop) => { const m = $('#m3'); if (!m) return; m.innerHTML = ''; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const b = document.createElement('button'); b.className = 'tile' + (sel && sel[0] === x && sel[1] === y ? ' sel' : '') + (pop && pop.has(y * N + x) ? ' pop' : ''); b.textContent = B[y][x] >= 0 ? kinds[B[y][x]] : ''; b.dataset.x = x; b.dataset.y = y; b.onclick = () => pickT(x, y); m.appendChild(b); } const mp = $('#mp'); if (mp) { mp.textContent = `⭐ ${score}/${GOAL}`; $('#mm').textContent = 'Ходов: ' + moves; $('#mb').style.width = Math.min(100, score / GOAL * 100) + '%'; } };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const cascade = async () => { let chain = 0; for (;;) { if (stop) return; const f = find(); if (!f.size) break; chain++; score += f.size * 10 * chain; A.sfx(chain > 1 ? 'sparkle' : 'coin'); draw(f); await wait(300); if (stop) return; f.forEach(k => B[Math.floor(k / N)][k % N] = -1); for (let x = 0; x < N; x++) { const col = []; for (let y = N - 1; y >= 0; y--) if (B[y][x] >= 0) col.push(B[y][x]); while (col.length < N) col.push(rnd0()); for (let y = N - 1, i = 0; y >= 0; y--, i++) B[y][x] = col[i]; } draw(); await wait(200); } };
  const end = w => { if (done) return; done = true; stop = true; const sc = w ? Math.min(1, .62 + (score - GOAL) / GOAL * .6 + moves * .01) : .1 + .45 * score / GOAL; setTimeout(() => finishGame('match', sc, w ? `Набрано ${score} очков, ходов осталось: ${moves}.` : `Ходы закончились на ${score} из ${GOAL} очков.`, !w), 400); };
  const pickT = async (x, y) => { if (busy || done) return; if (!sel) { sel = [x, y]; draw(); return; } const [sx, sy] = sel; if (sx === x && sy === y) { sel = null; draw(); return; } if (Math.abs(sx - x) + Math.abs(sy - y) !== 1) { sel = [x, y]; draw(); return; } sel = null; busy = true; [B[sy][sx], B[y][x]] = [B[y][x], B[sy][sx]]; draw(); await wait(180); if (!find().size) { [B[sy][sx], B[y][x]] = [B[y][x], B[sy][sx]]; A.sfx('bad'); draw(); busy = false; return; } moves--; await cascade(); if (stop && !done) return; let tries = 0; while (!hasMove() && tries++ < 30) { B = Array.from({ length: N }, () => Array.from({ length: N }, rnd0)); if (find().size) { await cascade(); } } draw(); busy = false; if (score >= GOAL) end(true); else if (moves <= 0) end(false); };
  init(); draw();
}

/* ====== ФЛЭППИ-ПТИЧКА (своя птичка, лианы-бамбук вместо труб) ====== */
Object.assign(NEWGAMES, { flap: ['Флэппи-птичка', '🐦', 'Нажимай, чтобы взмахнуть крыльями, и пролетай между стеблями. Не задень!'] });
GBASE.flap = 24;
function gFlap() {
  const W = 360, H = 480, GY = 430;
  gShell('flap', `<div class="row"><span class="pill" id="fs">Счёт: 0</span><span class="pill" id="fb">Рекорд: ${Math.round(((S.best && S.best.flap) || 0) * 20)}</span></div><canvas class="gc" id="fc" width="${W}" height="${H}" style="touch-action:none"></canvas><button class="btn" id="fh" style="width:min(100%,360px);font-size:20px;padding:16px">🪽 Взмах!</button><p class="sub" style="text-align:center">Тапни по экрану или нажми пробел. Долети до 20 стеблей!</p>`);
  const c = $('#fc'), g = c.getContext('2d');
  let by = 220, vy = 0, rot = 0, t = 0, started = false, dead = false, score = 0, scroll = 0, stop = false, last = performance.now(), wing = 0, shake = 0, done = false, deadT = 0;
  const GAP = 138, SPACE = 196, SPD = 118, BX = 90, R = 15;
  let pipes = [], nextX = 420;
  const addPipe = () => { const top = 70 + Math.random() * (GY - GAP - 140); pipes.push({ x: nextX, top, passed: false }); nextX += SPACE; };
  for (let i = 0; i < 4; i++) addPipe();
  const clouds = Array.from({ length: 5 }, (_, i) => ({ x: i * 90, y: 40 + (i * 53) % 150, s: .7 + (i % 3) * .3 }));
  const flap = () => { if (done) return; if (dead) return; if (!started) started = true; vy = -400; wing = .25; try { A.sfx('flip'); } catch (e) { } };
  c.addEventListener('pointerdown', e => { e.preventDefault(); flap(); });
  const fh = $('#fh'); fh.addEventListener('pointerdown', e => { e.preventDefault(); flap(); });
  const off = keyOn(e => { if ((e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') && e.type === 'keydown') { e.preventDefault(); flap(); } });
  gameStop = () => { stop = true; off(); };
  const finish = () => { if (done) return; done = true; stop = true; off(); const sc = Math.min(1, score / 15), won = score >= 9; setTimeout(() => finishGame('flap', won ? Math.min(1, .6 + (score - 9) / 11 * .4) : sc * .55, `Пролетела стеблей: ${score}.${won ? '' : ' Нужно хотя бы 9.'}`), 500); };
  const die = () => { if (dead) return; dead = true; shake = .3; deadT = 0; vy = Math.min(vy, -150); try { A.sfx('bad'); } catch (e) { } };
  function bird(x, y, r, wg, tt) {
    g.save(); g.translate(x, y); g.rotate(r);
    g.fillStyle = '#2aa7a0'; g.beginPath(); g.moveTo(-14, 2); g.lineTo(-30, -4 + Math.sin(tt * 14) * 2); g.lineTo(-28, 8); g.closePath(); g.fill();
    let q = g.createRadialGradient(-5, -7, 3, 0, 0, 19); q.addColorStop(0, '#6fe0d6'); q.addColorStop(1, '#1e9a94'); g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, 19, 16, 0, 0, 7); g.fill();
    g.fillStyle = '#fff4d6'; g.beginPath(); g.ellipse(2, 7, 12, 8, .1, 0, 7); g.fill();
    g.fillStyle = '#ff7a59'; g.beginPath(); g.moveTo(14, -2); g.lineTo(28, 2); g.lineTo(14, 7); g.closePath(); g.fill(); g.fillStyle = '#e3563a'; g.beginPath(); g.moveTo(14, 3); g.lineTo(27, 3); g.lineTo(14, 7); g.fill();
    g.fillStyle = '#ffd24d'; for (let i = -1; i <= 1; i++) { g.beginPath(); g.ellipse(-4 + i * 5, -16 - Math.abs(i) * -1, 2.6, 6, i * .35, 0, 7); g.fill(); }
    g.fillStyle = '#fff'; g.beginPath(); g.arc(8, -5, 6, 0, 7); g.fill(); g.fillStyle = '#1a1a2a'; g.beginPath(); g.arc(10, -4.5, 3.2, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(11, -5.8, 1.1, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,130,150,.55)'; g.beginPath(); g.ellipse(5, 3, 3.4, 2.2, 0, 0, 7); g.fill();
    g.save(); g.translate(-4, 2); g.rotate(wg > 0 ? -.9 : .5 + Math.sin(tt * 6) * .15); g.fillStyle = '#1b8c86'; g.beginPath(); g.ellipse(-6, 0, 12, 6, 0, 0, 7); g.fill(); g.fillStyle = '#7fe8de'; g.beginPath(); g.ellipse(-8, -1, 7, 2.5, 0, 0, 7); g.fill(); g.restore();
    g.restore();
  }
  function stalk(x, y0, y1, flip) {
    const w = 46; if (y1 - y0 < 2) return; let q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, '#3f9a45'); q.addColorStop(.4, '#7fd16b'); q.addColorStop(1, '#2f7a3a'); g.fillStyle = q; g.fillRect(x, y0, w, y1 - y0);
    g.fillStyle = 'rgba(20,70,30,.5)'; for (let yy = (flip ? y1 : y0) + (flip ? -1 : 1) * 38; yy > y0 && yy < y1; yy += (flip ? -1 : 1) * 56) g.fillRect(x - 2, yy, w + 4, 5);
    const ey = flip ? y1 - 16 : y0; g.fillStyle = '#5fbf55'; g.beginPath(); g.roundRect(x - 5, flip ? y1 - 22 : y0 + 0, w + 10, 22, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 4, (flip ? y1 - 20 : y0 + 2), 6, 18);
    g.fillStyle = '#4aa94a'; g.beginPath(); const ly = flip ? y1 - 6 : y0 + 6; g.ellipse(x + w + 10, ly, 12, 5, flip ? -.5 : .5, 0, 7); g.fill();
  }
  function loop(n) {
    if (stop && !done) return; if (!done) requestAnimationFrame(loop); const dt = Math.min(.04, (n - last) / 1000); last = n; t += dt; wing = Math.max(0, wing - dt); shake = Math.max(0, shake - dt);
    if (started) { vy += 1350 * dt; by += vy * dt; rot = Math.max(-.5, Math.min(1.2, vy / 520)); } else { by = 220 + Math.sin(t * 4) * 8; rot = 0; if (Math.sin(t * 4) > .9) wing = .1; }
    if (started && !dead) {
      scroll += SPD * dt; pipes.forEach(p => { p.x -= SPD * dt; if (!p.passed && p.x + 46 < BX - R) { p.passed = true; score++; $('#fs').textContent = 'Счёт: ' + score; try { A.sfx('coin'); } catch (e) { } if (score >= 20) { dead = true; deadT = 9; finish(); } } });
      if (pipes[0] && pipes[0].x < -80) pipes.shift(); while (pipes.length < 4) addPipe(); nextX = pipes[pipes.length - 1].x + SPACE;
      pipes.forEach(p => { if (BX + R - 3 > p.x && BX - R + 3 < p.x + 46 && (by - R + 3 < p.top || by + R - 3 > p.top + GAP)) die(); });
      if (by + R > GY) { by = GY - R; die(); } if (by - R < 0) { by = R; vy = 0; }
    } else if (dead) { deadT += dt; vy += 1350 * dt; by = Math.min(GY - R, by + vy * dt); rot = Math.min(1.5, rot + dt * 4); if (deadT > .9) finish(); }
    clouds.forEach(cl => { cl.x -= (started && !dead ? 14 : 5) * dt * cl.s; if (cl.x < -80) cl.x = W + 40; });
    /* рисуем */
    g.save(); if (shake > 0) g.translate((Math.random() - .5) * 8, (Math.random() - .5) * 8);
    let sk = g.createLinearGradient(0, 0, 0, GY); sk.addColorStop(0, '#7fd0ff'); sk.addColorStop(1, '#e6f8ff'); g.fillStyle = sk; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.85)'; clouds.forEach(cl => { g.beginPath(); g.ellipse(cl.x, cl.y, 34 * cl.s, 12 * cl.s, 0, 0, 7); g.ellipse(cl.x + 22 * cl.s, cl.y - 6 * cl.s, 22 * cl.s, 11 * cl.s, 0, 0, 7); g.fill(); });
    g.fillStyle = '#9ddf9a'; g.beginPath(); g.moveTo(0, GY); for (let x = 0; x <= W; x += 20) g.lineTo(x, GY - 40 - 20 * Math.sin((x + scroll * .2) / 55)); g.lineTo(W, GY); g.fill();
    pipes.forEach(p => { stalk(p.x, 0, p.top, true); stalk(p.x, p.top + GAP, GY, false); });
    g.fillStyle = '#c9a469'; g.fillRect(0, GY, W, H - GY); g.fillStyle = '#6fbf4f'; g.fillRect(0, GY, W, 10); g.fillStyle = '#4e9a3a'; for (let x = -((scroll) % 24); x < W; x += 24) g.fillRect(x, GY + 10, 12, 5); g.fillStyle = '#b08a4e'; for (let x = -((scroll * 1) % 40); x < W; x += 40) g.fillRect(x + 8, GY + 26, 14, 4);
    bird(BX, by, rot, wing, t); g.restore();
    if (!started) { g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.roundRect(70, 120, 220, 54, 14); g.fill(); g.fillStyle = '#fff'; g.font = '700 20px sans-serif'; g.textAlign = 'center'; g.fillText('Тапни, чтобы лететь', W / 2, 154); g.textAlign = 'left'; }
    if (started && !dead) { g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 5; g.font = '800 44px sans-serif'; g.textAlign = 'center'; g.strokeText(score, W / 2, 80); g.fillText(score, W / 2, 80); g.textAlign = 'left'; }
    if (done) return;
  }
  requestAnimationFrame(loop);
}

/* ====== ГРИБНОЙ ПАЗЛ: настоящие детали, 3 размера ====== */
const PZ_SVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#fff3c9"/></linearGradient></defs><rect width="300" height="300" fill="url(#s)"/><circle cx="240" cy="50" r="26" fill="#ffd93d"/><g fill="#fff" opacity=".9"><ellipse cx="70" cy="45" rx="30" ry="10"/><ellipse cx="92" cy="38" rx="20" ry="9"/><ellipse cx="170" cy="85" rx="26" ry="8"/></g><path d="M0 190 Q80 140 160 185 T300 170 V300 H0Z" fill="#8fd47a"/><path d="M0 240 Q100 205 200 240 T300 230 V300 H0Z" fill="#5fb066"/><rect x="62" y="170" width="22" height="50" rx="8" fill="#fff4dc"/><path d="M30 175 Q73 110 116 175Z" fill="#e9494e"/><circle cx="60" cy="158" r="7" fill="#fff"/><circle cx="85" cy="150" r="6" fill="#fff"/><circle cx="98" cy="168" r="4" fill="#fff"/><rect x="190" y="190" width="16" height="40" rx="6" fill="#fff4dc"/><path d="M168 195 Q198 148 228 195Z" fill="#ff9ec4"/><circle cx="188" cy="183" r="5" fill="#fff"/><circle cx="208" cy="180" r="4" fill="#fff"/><rect x="132" y="225" width="12" height="30" rx="5" fill="#fff4dc"/><path d="M112 230 Q138 196 164 230Z" fill="#ffb347"/><circle cx="132" cy="220" r="4" fill="#fff"/><g fill="#fff"><circle cx="30" cy="255" r="6"/><circle cx="260" cy="262" r="6"/></g><circle cx="30" cy="255" r="3" fill="#ffd93d"/><circle cx="260" cy="262" r="3" fill="#ffd93d"/><text x="150" y="280" font-size="30" text-anchor="middle">🐌</text></svg>`;
function gPuzzle(){
 let stopped=false,floatEl=null;
 const PAR={3:70,4:150,5:260};
 gShell('puzzle',`<div id="pzc" style="display:flex;flex-direction:column;gap:10px;align-items:center"><p class="sub" style="text-align:center">Выбери размер пазла. Чем больше деталей — тем интереснее.</p><button class="btn" data-n="3" style="width:100%">🧩 Малый · 3×3 (9 деталей)</button><button class="btn" data-n="4" style="width:100%">🧩 Средний · 4×4 (16 деталей)</button><button class="btn rose" data-n="5" style="width:100%">🧩 Большой · 5×5 (25 деталей)</button></div><div id="pzg" style="display:none;flex-direction:column;gap:8px;align-items:center;width:100%"></div>`);
 gameStop=()=>{stopped=true;if(floatEl){floatEl.remove();floatEl=null}};
 const img=new Image();img.src='data:image/svg+xml,'+encodeURIComponent(PZ_SVG);
 $$('#pzc [data-n]').forEach(b=>b.onclick=()=>{const go=()=>start(+b.dataset.n);if(img.complete)go();else img.onload=go});
 function start(n){
  $('#pzc').style.display='none';const G=$('#pzg');G.style.display='flex';
  const BW=Math.min(330,Math.max(240,($('#pzc').parentElement.clientWidth||330)-16)),cell=BW/n,pad=Math.ceil(cell*.26),PS=cell+pad*2;
  const DPR=2;
  const rnd1=()=>Math.random()<.5?1:-1;
  const hs=[],vs=[];for(let r=0;r<n;r++){hs.push([]);for(let c=0;c<n-1;c++)hs[r].push(rnd1())}for(let r=0;r<n-1;r++){vs.push([]);for(let c=0;c<n;c++)vs[r].push(rnd1())}
  const sides=(r,c)=>({t:r?-vs[r-1][c]:0,r:c<n-1?hs[r][c]:0,b:r<n-1?vs[r][c]:0,l:c?-hs[r][c-1]:0});
  function edge(x,p0,p1,s,L){if(!s){x.lineTo(p1[0],p1[1]);return}const dx=(p1[0]-p0[0])/L,dy=(p1[1]-p0[1])/L,nx=dy*s,ny=-dx*s;const P=(t,h)=>[p0[0]+dx*t*L+nx*h*L,p0[1]+dy*t*L+ny*h*L];
   const a=P(.34,0);x.lineTo(a[0],a[1]);const c1=P(.30,.07),c2=P(.36,.24),m=P(.5,.24);x.bezierCurveTo(c1[0],c1[1],c2[0],c2[1],m[0],m[1]);const c3=P(.64,.24),c4=P(.70,.07),e=P(.66,0);x.bezierCurveTo(c3[0],c3[1],c4[0],c4[1],e[0],e[1]);x.lineTo(p1[0],p1[1])}
  function path(x,r,c,ox,oy){const s=sides(r,c),L=cell;x.beginPath();x.moveTo(ox,oy);edge(x,[ox,oy],[ox+L,oy],s.t,L);edge(x,[ox+L,oy],[ox+L,oy+L],s.r,L);edge(x,[ox+L,oy+L],[ox,oy+L],s.b,L);edge(x,[ox,oy+L],[ox,oy],s.l,L);x.closePath()}
  function mk(r,c){const cv=document.createElement('canvas');cv.width=PS*DPR;cv.height=PS*DPR;const x=cv.getContext('2d');x.scale(DPR,DPR);x.save();path(x,r,c,pad,pad);x.clip();x.drawImage(img,pad-c*cell,pad-r*cell,BW,BW);x.restore();
   path(x,r,c,pad,pad);x.lineWidth=1.6;x.strokeStyle='rgba(70,45,20,.55)';x.stroke();x.save();path(x,r,c,pad,pad);x.clip();x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.35)';x.translate(1,1);path(x,r,c,pad,pad);x.stroke();x.restore();cv.style.width=PS+'px';cv.style.height=PS+'px';return cv}
  const total=n*n,placed=new Set();let mv=0,miss=0,t0=performance.now(),fin=false;
  G.innerHTML=`<div class="row"><span class="pill" id="pzt">⏱ 0:00</span><span class="pill" id="pzp">Собрано: 0/${total}</span><span class="pill" id="pze">Промахи: 0</span></div><div id="pzb" style="position:relative;width:${BW}px;height:${BW}px;border-radius:12px;border:3px solid var(--wood);background:#fff8e6;box-shadow:inset 0 0 0 1px #0002;touch-action:none"><canvas id="pzbc" width="${BW*DPR}" height="${BW*DPR}" style="position:absolute;inset:0;width:100%;height:100%"></canvas></div><div id="pztr" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;width:100%;max-height:${Math.round(PS*.85*2.4)}px;overflow-y:auto;padding:6px;background:#0000000d;border-radius:12px"></div><div class="row"><button class="btn ghost" id="pzh" style="padding:8px 14px">👁 Образец</button><span class="sub" style="margin:0">Перетащи деталь на нужное место.</span></div>`;
  const bc=$('#pzbc'),bx=bc.getContext('2d');bx.scale(DPR,DPR);let hint=false;
  const pieces=[];for(let r=0;r<n;r++)for(let c=0;c<n;c++)pieces.push({r,c,cv:mk(r,c)});
  const drawB=()=>{bx.clearRect(0,0,BW,BW);bx.globalAlpha=hint?.55:.09;bx.drawImage(img,0,0,BW,BW);bx.globalAlpha=1;bx.strokeStyle='rgba(120,90,50,.22)';bx.lineWidth=1;for(let i=1;i<n;i++){bx.beginPath();bx.moveTo(i*cell,0);bx.lineTo(i*cell,BW);bx.moveTo(0,i*cell);bx.lineTo(BW,i*cell);bx.stroke()}
   pieces.forEach(p=>{if(placed.has(p.r*n+p.c))bx.drawImage(p.cv,p.c*cell-pad,p.r*cell-pad,PS,PS)})};drawB();
  $('#pzh').onclick=()=>{hint=!hint;drawB()};
  const tr=$('#pztr'),TS=Math.min(1,Math.max(.55,(BW/n*1.05)/cell*Math.min(1,Math.max(.7,52/ (cell*.8)))));
  const tsz=PS*(n>4?.62:n>3?.72:.85);
  const order=pieces.slice().sort(()=>Math.random()-.5);
  order.forEach(p=>{const w=document.createElement('div');w.style.cssText=`width:${tsz}px;height:${tsz}px;touch-action:none;cursor:grab;flex:none`;p.cv.style.cssText=`width:100%;height:100%;display:block;pointer-events:none;filter:drop-shadow(0 2px 2px #0004)`;w.appendChild(p.cv);tr.appendChild(w);p.w=w;
   w.addEventListener('pointerdown',e=>{if(fin||placed.has(p.r*n+p.c))return;e.preventDefault();w.setPointerCapture(e.pointerId);const cl=p.cv.cloneNode(true);const dc=cl.getContext&&cl;const c2=document.createElement('canvas');c2.width=p.cv.width;c2.height=p.cv.height;c2.getContext('2d').drawImage(p.cv,0,0);
    c2.style.cssText=`position:fixed;z-index:99999;width:${PS}px;height:${PS}px;pointer-events:none;filter:drop-shadow(0 6px 6px #0006);left:0;top:0;transform:translate(${e.clientX-PS/2}px,${e.clientY-PS/2-24}px)`;document.body.appendChild(c2);floatEl=c2;w.style.opacity=.35;try{A.sfx('tap')}catch(_){}
    const mvf=ev=>{c2.style.transform=`translate(${ev.clientX-PS/2}px,${ev.clientY-PS/2-24}px)`};
    const up=ev=>{w.removeEventListener('pointermove',mvf);w.removeEventListener('pointerup',up);w.removeEventListener('pointercancel',up);c2.remove();floatEl=null;w.style.opacity=1;if(stopped)return;
     const br=$('#pzb').getBoundingClientRect(),k=BW/br.width,px=(ev.clientX-br.left-3)*k,py=(ev.clientY-br.top-3)*k-24*k;
     const tx=p.c*cell+cell/2,ty=p.r*cell+cell/2;if(ev.type==='pointerup'&&px>-cell&&py>-cell&&px<BW+cell&&py<BW+cell){mv++;
      if(Math.hypot(px-tx,py-ty)<cell*.55){placed.add(p.r*n+p.c);w.remove();drawB();try{A.sfx('coin')}catch(_){}$('#pzp').textContent=`Собрано: ${placed.size}/${total}`;if(placed.size===total)win()}
      else{miss++;$('#pze').textContent='Промахи: '+miss;try{A.sfx('bad')}catch(_){}}}};
    w.addEventListener('pointermove',mvf);w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up)})});
  const tm=setInterval(()=>{if(stopped||fin){clearInterval(tm);return}const s=Math.floor((performance.now()-t0)/1000);$('#pzt').textContent='⏱ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},500);
  const og=gameStop;gameStop=()=>{og();clearInterval(tm)};
  function win(){fin=true;clearInterval(tm);hint=false;drawB();const s=(performance.now()-t0)/1000,par=PAR[n];const sc=clamp(1-Math.max(0,s-par*.6)/(par*2)-miss*.03,.5,1);setTimeout(()=>finishGame('puzzle',sc,`Пазл ${n}×${n} собран за ${Math.round(s)} с, промахов: ${miss}.`),700)}
 }
}

