/* ====== НОВЫЕ МИНИ-ИГРЫ (вместо старых find/dew/memory/cozy) ====== */
Object.assign(NEWGAMES, {
  find: ['Грибной хлопок', '🍄', 'Жми на красные грибочки, не трогай ядовитые фиолетовые. Золотые дают больше!'],
  dew: ['Меткая улитка', '🎯', 'Нажми, чтобы выстрелить слизью по движущейся мишени. Целься вовремя!'],
  memory: ['Грибной ритм', '🎶', 'Запомни последовательность грибов и повтори её. Она становится длиннее.'],
  cozy: ['Башня из листьев', '🍃', 'Нажимай, чтобы класть листья ровно друг на друга. Чем выше башня, тем лучше.']
});
/* --- 1. Грибной хлопок --- */
function gWhack() {
  gShell('find', `<div class="row"><span class="pill" id="wp">🍄 0</span><span class="pill" id="wt">⏱ 30</span></div><div id="wg" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:min(100%,330px);margin:8px auto"></div><p class="sub" style="text-align:center">Красные: +1. Золотые: +3. Фиолетовые ядовитые: −2.</p>`);
  const g = $('#wg'); let pts = 0, t = 30, stop = false, cells = [];
  for (let i = 0; i < 9; i++) { const c = document.createElement('button'); c.style.cssText = 'aspect-ratio:1;border-radius:50%;border:3px solid #6a4a2a;background:radial-gradient(circle at 50% 70%,#3a2614,#6b4a2a);font-size:42px;position:relative;overflow:hidden;touch-action:manipulation;padding:0'; c.innerHTML = '<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform:translateY(110%);transition:transform .15s"></span>'; g.appendChild(c); const s = c.firstChild; cells.push({ c, s, k: null, tm: 0 });
    c.addEventListener('pointerdown', e => { e.preventDefault(); const o = cells[i]; if (!o.k) return; const k = o.k; o.k = null; s.style.transform = 'translateY(110%)'; if (k === 'bad') { pts = Math.max(0, pts - 2); A.sfx('bad'); } else { pts += k === 'gold' ? 3 : 1; A.sfx(k === 'gold' ? 'sparkle' : 'pop'); } $('#wp').textContent = '🍄 ' + pts; }); }
  const pop = () => { if (stop) return; const free = cells.filter(o => !o.k); if (free.length) { const o = pick(free), r = Math.random(), k = r < .18 ? 'bad' : r < .3 ? 'gold' : 'red'; o.k = k; o.s.textContent = k === 'bad' ? '🍄' : k === 'gold' ? '🌟' : '🍄'; o.s.style.filter = k === 'bad' ? 'hue-rotate(250deg) saturate(1.6)' : k === 'gold' ? 'none' : 'none'; o.s.style.transform = 'translateY(8%)'; clearTimeout(o.tm); o.tm = setTimeout(() => { o.k = null; o.s.style.transform = 'translateY(110%)'; }, Math.max(550, 1100 - (30 - t) * 18)); } setTimeout(pop, Math.max(280, 650 - (30 - t) * 11)); };
  const iv = setInterval(() => { if (!$('#wt')) { clearInterval(iv); return } t--; $('#wt').textContent = '⏱ ' + t; if (t <= 0) { clearInterval(iv); stop = true; finishGame('find', Math.min(1, pts / 22), `Собрано грибов: ${pts}.`); } }, 1000);
  gameStop = () => { stop = true; clearInterval(iv); cells.forEach(o => clearTimeout(o.tm)); }; pop();
}
/* --- 2. Меткая улитка --- */
function gAim() {
  gShell('dew', `<div class="row"><span class="pill" id="ap">🎯 0</span><span class="pill" id="as">Выстрелов: 10</span></div><canvas class="gc" id="ac" width="360" height="440" style="touch-action:none"></canvas><p class="sub" style="text-align:center">Тапни, когда прицел смотрит на мишень. Золотое яблочко: 3 очка.</p>`);
  const c = $('#ac'), x = c.getContext('2d'); let shots = 10, pts = 0, stop = false, last = performance.now(), t = 0, ball = null, tgt = { x: 180, v: 90, y: 90, r: 30 }, fx = [], done = false;
  const BX = 180, BY = 410, V = 620;
  const aim = () => Math.sin(t * 1.5) * 1.0;
  const fire = () => { if (ball || shots <= 0 || done) return; shots--; $('#as').textContent = 'Выстрелов: ' + shots; const a = aim(); ball = { x: BX, y: BY, vx: Math.sin(a) * V, vy: -Math.cos(a) * V, a }; A.sfx('flip'); };
  c.addEventListener('pointerdown', e => { e.preventDefault(); fire(); }); const off = keyOn(e => { if (e.code === 'Space') { e.preventDefault(); fire(); } });
  gameStop = () => { stop = true; off(); };
  function loop(n) {
    if (stop) return; requestAnimationFrame(loop); const dt = Math.min(.04, (n - last) / 1000); last = n; t += dt;
    tgt.x += tgt.v * dt; if (tgt.x > 320 || tgt.x < 40) { tgt.v = -tgt.v * (1 + (Math.random() - .5) * .15); tgt.x = Math.max(40, Math.min(320, tgt.x)); } tgt.y = 90 + Math.sin(t * 1.3) * 22;
    if (ball) { ball.x += ball.vx * dt; ball.y += ball.vy * dt; const d = Math.hypot(ball.x - tgt.x, ball.y - tgt.y);
      if (d < tgt.r + 6) { const p = d < 9 ? 3 : d < 20 ? 2 : 1; pts += p; $('#ap').textContent = '🎯 ' + pts; fx.push({ x: ball.x, y: ball.y, t: .6, s: '+' + p }); A.sfx(p === 3 ? 'sparkle' : 'coin'); tgt.v *= 1.12; ball = null; }
      else if (ball.y < -20 || ball.x < -20 || ball.x > 380) { ball = null; A.sfx('tap'); } }
    if (!ball && shots <= 0 && !done) { done = true; setTimeout(() => { stop = true; off(); finishGame('dew', Math.min(1, pts / 18), `Очков: ${pts}.`); }, 500); }
    let g = x.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, '#bfe9ff'); g.addColorStop(1, '#e3f6d0'); x.fillStyle = g; x.fillRect(0, 0, 360, 440);
    x.fillStyle = '#7fcf86'; x.beginPath(); x.ellipse(180, 460, 260, 70, 0, 0, 7); x.fill();
    /* мишень */
    x.save(); x.translate(tgt.x, tgt.y); [[tgt.r, '#fff'], [tgt.r * .72, '#e8404a'], [tgt.r * .42, '#fff'], [tgt.r * .2, '#ffd23c']].forEach(([r, col]) => { x.fillStyle = col; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.strokeStyle = 'rgba(0,0,0,.25)'; x.stroke(); }); x.restore();
    x.strokeStyle = '#8a6a3a'; x.lineWidth = 4; x.beginPath(); x.moveTo(tgt.x, tgt.y + tgt.r); x.lineTo(tgt.x, tgt.y + tgt.r + 24); x.stroke();
    /* прицел */
    const a = aim(); x.save(); x.translate(BX, BY); x.rotate(a); x.setLineDash([6, 8]); x.strokeStyle = 'rgba(255,60,80,.8)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -30); x.lineTo(0, -330); x.stroke(); x.setLineDash([]); x.fillStyle = '#6a5a4a'; x.fillRect(-10, -42, 20, 40); x.restore();
    x.font = '46px serif'; x.textAlign = 'center'; x.fillText('🐌', BX, BY + 22);
    if (ball) { const q = x.createRadialGradient(ball.x - 2, ball.y - 2, 1, ball.x, ball.y, 9); q.addColorStop(0, '#f4fff0'); q.addColorStop(1, '#8fd87a'); x.fillStyle = q; x.beginPath(); x.arc(ball.x, ball.y, 8, 0, 7); x.fill(); }
    fx = fx.filter(f => (f.t -= dt) > 0); fx.forEach(f => { x.globalAlpha = f.t / .6; x.fillStyle = '#e8a000'; x.font = '800 26px sans-serif'; x.fillText(f.s, f.x, f.y - (.6 - f.t) * 50); }); x.globalAlpha = 1; x.textAlign = 'left';
  }
  requestAnimationFrame(loop);
}
/* --- 3. Грибной ритм --- */
function gSimon() {
  const COL = [['#e8404a', '#ff8a92'], ['#3a9ae8', '#8fc8ff'], ['#3fbf6a', '#92e8ae'], ['#f0b429', '#ffe08a']], FREQ = [330, 415, 523, 659];
  gShell('memory', `<div class="row"><span class="pill" id="sr">Длина: 0</span><span class="pill" id="sm">Смотри…</span></div><div id="sg" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(100%,300px);margin:10px auto"></div><p class="sub" style="text-align:center">Повторяй за грибами. Нужно дойти до 7.</p>`);
  const g = $('#sg'), bt = COL.map((c, i) => { const b = document.createElement('button'); b.style.cssText = `aspect-ratio:1;border-radius:26px;border:4px solid rgba(0,0,0,.25);background:${c[0]};font-size:52px;opacity:.7;transition:transform .1s,opacity .1s,background .1s;touch-action:manipulation`; b.textContent = '🍄'; g.appendChild(b); return b; });
  let seq = [], pos = 0, input = false, stop = false, over = false;
  const flash = (i, d) => { bt[i].style.opacity = 1; bt[i].style.background = COL[i][1]; bt[i].style.transform = 'scale(1.08)'; try { A.tone(FREQ[i], 0, .25, 'triangle', .12); } catch (e) { } return new Promise(r => setTimeout(() => { bt[i].style.opacity = .7; bt[i].style.background = COL[i][0]; bt[i].style.transform = ''; setTimeout(r, 120); }, d || 380)); };
  const finish = () => { over = true; stop = true; const len = seq.length - 1; setTimeout(() => finishGame('memory', Math.min(1, len / 8), `Запомнено шагов: ${len}.`), 400); };
  async function round() { if (stop) return; seq.push(ri(0, 3)); $('#sr').textContent = 'Длина: ' + (seq.length - 1); $('#sm').textContent = 'Смотри…'; input = false; pos = 0; await new Promise(r => setTimeout(r, 700)); for (const i of seq) { if (stop) return; await flash(i, Math.max(200, 420 - seq.length * 14)); } input = true; $('#sm').textContent = 'Повторяй!'; }
  bt.forEach((b, i) => b.addEventListener('pointerdown', async e => { e.preventDefault(); if (!input || stop) return; flash(i, 220); if (i !== seq[pos]) { input = false; A.sfx('bad'); $('#sm').textContent = 'Ошибка!'; finish(); return; } pos++; if (pos === seq.length) { input = false; A.sfx('coin'); if (seq.length >= 9) { finish(); return; } await new Promise(r => setTimeout(r, 500)); round(); } }));
  gameStop = () => { stop = true; }; round();
}
/* --- 4. Башня из листьев --- */
function gTower() {
  gShell('cozy', `<div class="row"><span class="pill" id="tl">Этаж: 0</span></div><canvas class="gc" id="tc" width="360" height="440" style="touch-action:none"></canvas><p class="sub" style="text-align:center">Тапни, чтобы уронить лист. Лишнее обрезается. Цель — 12 этажей.</p>`);
  const c = $('#tc'), g = c.getContext('2d'); let stack = [{ x: 90, w: 180 }], cur = null, floors = 0, stop = false, last = performance.now(), cam = 0, done = false, t = 0, cut = [];
  const H = 26, newLeaf = () => { const w = stack[stack.length - 1].w; cur = { x: 0, w, dir: 1, v: 130 + floors * 14 }; };
  newLeaf(); cur.x = 0;
  const drop = () => { if (done || !cur) return; const p = stack[stack.length - 1], l = Math.max(cur.x, p.x), r = Math.min(cur.x + cur.w, p.x + p.w), ov = r - l;
    if (ov <= 4) { done = true; A.sfx('bad'); cut.push({ x: cur.x, w: cur.w, y: (stack.length) * H, vy: 0 }); setTimeout(fin, 700); return; }
    const perfect = Math.abs(cur.x - p.x) < 5; if (perfect) { cur.x = p.x; A.sfx('sparkle'); stack.push({ x: p.x, w: Math.min(p.w + 4, 190) }); } else { A.sfx('pop'); if (cur.x < p.x) cut.push({ x: cur.x, w: p.x - cur.x, y: stack.length * H, vy: 0 }); if (cur.x + cur.w > p.x + p.w) cut.push({ x: p.x + p.w, w: cur.x + cur.w - (p.x + p.w), y: stack.length * H, vy: 0 }); stack.push({ x: l, w: ov }); }
    floors++; $('#tl').textContent = 'Этаж: ' + floors; if (floors >= 12) { done = true; setTimeout(fin, 700); return; } newLeaf(); cur.x = Math.random() < .5 ? 0 : 360 - cur.w; cur.dir = cur.x === 0 ? 1 : -1; };
  const fin = () => { if (stop) return; stop = true; off(); finishGame('cozy', Math.min(1, floors / 12), `Построено этажей: ${floors}.`); };
  c.addEventListener('pointerdown', e => { e.preventDefault(); drop(); }); const off = keyOn(e => { if (e.code === 'Space') { e.preventDefault(); drop(); } });
  gameStop = () => { stop = true; off(); };
  function loop(n) { if (stop) return; requestAnimationFrame(loop); const dt = Math.min(.04, (n - last) / 1000); last = n; t += dt;
    if (cur && !done) { cur.x += cur.dir * cur.v * dt; if (cur.x < 0) { cur.x = 0; cur.dir = 1; } if (cur.x + cur.w > 360) { cur.x = 360 - cur.w; cur.dir = -1; } }
    const targetCam = Math.max(0, (stack.length - 7) * H); cam += (targetCam - cam) * Math.min(1, dt * 6);
    let sk = g.createLinearGradient(0, 0, 0, 440); sk.addColorStop(0, '#9fdcff'); sk.addColorStop(1, '#eaf8d8'); g.fillStyle = sk; g.fillRect(0, 0, 360, 440);
    g.fillStyle = '#7fcf86'; g.fillRect(0, 410 + cam, 360, 80);
    const Y = i => 410 - (i + 1) * H + cam;
    stack.forEach((s, i) => { const gg = g.createLinearGradient(0, Y(i), 0, Y(i) + H); gg.addColorStop(0, `hsl(${100 + (i % 6) * 14},60%,58%)`); gg.addColorStop(1, `hsl(${100 + (i % 6) * 14},60%,40%)`); g.fillStyle = gg; g.beginPath(); g.roundRect(s.x, Y(i), s.w, H - 2, 8); g.fill(); g.strokeStyle = 'rgba(0,50,10,.35)'; g.lineWidth = 1.5; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(s.x + 8, Y(i) + H / 2); g.lineTo(s.x + s.w - 8, Y(i) + H / 2); g.stroke(); });
    if (cur && !done) { const yy = Y(stack.length) ; g.fillStyle = '#9be08a'; g.beginPath(); g.roundRect(cur.x, yy, cur.w, H - 2, 8); g.fill(); g.strokeStyle = 'rgba(0,50,10,.4)'; g.stroke(); }
    cut.forEach(p => { p.vy += 900 * dt; p.y -= -p.vy * dt * -1; });
    cut = cut.filter(p => p.y > -400); cut.forEach(p => { p.vy += 0; });
    g.fillStyle = '#c9a469'; cut.forEach(p => { p.fy = (p.fy || 0) + (p.vy || 0) * dt; g.globalAlpha = .8; g.fillStyle = '#7fbf5a'; g.beginPath(); g.roundRect(p.x, Y(stack.length - 1) + p.fy, p.w, H - 2, 6); g.fill(); }); g.globalAlpha = 1; cut = cut.filter(p => (p.fy || 0) < 500);
    g.font = '30px serif'; g.textAlign = 'center'; g.fillText('🐌', stack[stack.length - 1].x + stack[stack.length - 1].w / 2, Y(stack.length - 1) - 2); g.textAlign = 'left';
  }
  requestAnimationFrame(loop);
}

/* ====== СТАВКИ НА УЛИТОЧНЫЕ СКАЧКИ ====== */
Object.assign(NEWGAMES, { bet: ['Скачки со ставками', '🎰', 'Поставь монеты на улитку. Угадаешь — получишь выигрыш, нет — ставка сгорит'] });
function gBet(keep) {
  const p = P(); let ids = keep && keep.ids ? keep.ids : shuffle(SPK).slice(0, 4);
  if (!keep && !ids.includes(p.sp) && (p.sp === 'stunt' || Math.random() < .5)) ids[0] = p.sp; if (!keep && SP.stunt && !ids.includes('stunt') && Math.random() < .35) ids[ids[0] === p.sp ? 1 : 0] = 'stunt'; ids = [...new Set(ids)]; while (ids.length < 4) ids.push(pick(SPK.filter(k => !ids.includes(k))));
  const W = keep && keep.W ? keep.W : ids.map(k => (.7 + Math.random() * .8 + (k === p.sp ? .05 : 0)) * (k === 'stunt' ? 6 : 1)), tot = W.reduce((a, b) => a + b, 0), pr = W.map(w => w / tot), odds = pr.map(q => Math.max(1.3, Math.round(.9 / q * 10) / 10));
  ids.forEach(k => { try { RS.need(k) } catch (e) { } });
  let sel = 0, bet = Math.min(20, Math.max(5, S.coins)), stop = false, racing = false;
  gameStop = () => { stop = true; };
  const chips = [5, 10, 25, 50, 100, 250];
  const ui = () => {
    modal(`<h2>🎰 Скачки со ставками</h2><p class="sub">Выбери улитку и сумму. Чем меньше шансов, тем больше выигрыш, но проиграть можно всё, что поставил. Это игровые монеты.</p>
<div class="pill" style="font-size:16px">У тебя: 🪙 <b id="bc0">${S.coins}</b></div>
<div class="bets">${ids.map((k, i) => `<button class="bt ${i === sel ? 'on' : ''}" data-i="${i}">${snailSVG(k,{})}<b>${SP[k].n}</b><small>⚖️ ${SP[k].wt} г · шанс ${Math.round(pr[i] * 100)}%</small><em>×${odds[i].toFixed(1)}</em></button>`).join('')}</div>
<div class="row" style="justify-content:center;gap:6px;flex-wrap:wrap">${chips.map(c => `<button class="btn ghost sm chip ${bet === c ? 'on' : ''}" data-c="${c}">${c}</button>`).join('')}<button class="btn ghost sm chip" data-c="max">Всё</button></div>
<p class="sub" id="bsum" style="text-align:center"></p>
<canvas class="gc" id="bcv" width="360" height="240"></canvas>
<div class="row" style="justify-content:center"><button class="btn" id="bgo">🏁 Поставить и поехали</button></div>`);
    $$('.bt').forEach(b => b.onclick = () => { if (racing) return; sel = +b.dataset.i; ui(); });
    $$('.chip').forEach(b => b.onclick = () => { if (racing) return; bet = b.dataset.c === 'max' ? Math.min(S.coins, 1000) : +b.dataset.c; bet = Math.min(bet, S.coins); sum(); $$('.chip').forEach(x => x.classList.toggle('on', x === b)); });
    $('#bgo').onclick = go; sum(); drawIdle();
  };
  const sum = () => { const s = $('#bsum'); if (!s) return; if (S.coins < 5) { s.textContent = 'Нужно хотя бы 5 🪙 для ставки. Заработай в играх!'; $('#bgo').disabled = true; return; } bet = clamp(bet, 5, S.coins); s.innerHTML = `Ставка <b>${bet} 🪙</b> на «${SP[ids[sel]].n}»: при победе получишь <b>${Math.round(bet * odds[sel])} 🪙</b>`; };
  const lane = i => 40 + i * 52;
  const drawIdle = (pos, t, res) => { const c = $('#bcv'); if (!c) return; const g = c.getContext('2d'); g.fillStyle = '#9bd28e'; g.fillRect(0, 0, 360, 240); for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#8fc882' : '#a6da98'; g.fillRect(0, lane(i) - 24, 360, 50); }
    g.fillStyle = '#fff'; for (let y = 0; y < 240; y += 12) { g.fillRect(332, y, 6, 6); g.fillRect(338, y + 6, 6, 6); } g.fillStyle = '#000'; g.font = '700 11px sans-serif'; g.textAlign = 'left';
    ids.forEach((k, i) => { const x = (pos ? pos[i] : 0) * 214 - 4, y = lane(i) + 18; try { RS.paint(g, k, x + 66, y, .24, { t: t || 0, crawl: pos ? 1 : 0, phase: ((t || 0) * 1.4 + i * .2) % 1, shadow: false }); } catch (e) { g.font = '24px serif'; g.fillText('🐌', x + 20, y); } g.fillStyle = i === sel ? '#e8590c' : '#345'; g.font = '700 11px sans-serif'; g.fillText((i + 1) + (i === sel ? ' ★' : ''), 4, lane(i) - 10); });
    if (res) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 90, 360, 60); g.fillStyle = '#fff'; g.font = '700 24px sans-serif'; g.textAlign = 'center'; g.fillText(res, 180, 128); g.textAlign = 'left'; } };
  const go = () => {
    if (racing || S.coins < 5) return; bet = clamp(bet, 5, S.coins); racing = true; S.coins -= bet; save(); render(); const c0 = $('#bc0'); if (c0) c0.textContent = S.coins; $('#bgo').disabled = true; A.sfx('tap');
    const W2 = W.map((w, i) => i === sel ? w * (1 + luckLv() * .1) * (P().sp === 'stunt' ? 1.4 : 1) : w), tot2 = W2.reduce((a, b) => a + b, 0); let r = Math.random() * tot2, win = 0; for (let i = 0; i < 4; i++) { r -= W2[i]; if (r <= 0) { win = i; break; } }
    const order = shuffle([0, 1, 2, 3].filter(i => i !== win)), TT = []; TT[win] = ids[win] === 'stunt' ? 5.8 : 8; order.forEach((i, n) => TT[i] = 8.5 + n * .9 + Math.random() * .5); const ph = ids.map(() => Math.random() * 6);
    const t0 = performance.now(); let last = 0;
    const fr = now => { if (stop) return; const t = (now - t0) / 1000, pos = ids.map((_, i) => { const f = Math.min(1, t / TT[i]); return Math.min(1, f + Math.sin(t * 2.2 + ph[i]) * .045 * (1 - f) * (f > 0 ? 1 : 0)); }); drawIdle(pos, t); if (pos.every((q, i) => t >= TT[i])) { fin(win); return; } if (pos.some(q => q >= 1) && !last) { last = 1; } requestAnimationFrame(fr); };
    requestAnimationFrame(fr);
  };
  const fin = win => {
    const ok = win === sel, pay = ok ? Math.round(bet * odds[sel]) : 0; S.stats.bets = (S.stats.bets || 0) + 1; S.stats.betWon = (S.stats.betWon || 0) + (ok ? 1 : 0); S.stats.betNet = (S.stats.betNet || 0) + pay - bet;
    if (pay) { window.__nomul = (P().sp === 'stunt' ? 0 : 1); gain(pay, false); window.__nomul = 0; } const pp = P(); if (ok) { pp.mood = clamp(pp.mood + 5); SS.happy = Date.now() + 3500; A.sfx('win'); } else { pp.mood = clamp(pp.mood - 3); SS.sadUntil = Date.now() + 3500; A.sfx('bad'); }
    hist(`Скачки: ${ok ? 'выигрыш +' + (pay - bet) : 'проигрыш −' + bet} 🪙`); track('bet'); try { checkAch() } catch (e) { } render(); save(); racing = false;
    drawIdle(ids.map(() => 1), 0, ok ? `Победа! +${pay - bet} 🪙` : `Проигрыш −${bet} 🪙`);
    const c0 = $('#bc0'); if (c0) c0.textContent = S.coins; const g = $('#bgo'); if (g) { g.disabled = S.coins < 5; g.textContent = '🔁 Ещё заезд'; g.onclick = () => { stop = false; gBet(); }; }
    const s = $('#bsum'); if (s) s.innerHTML = `Победила «${SP[ids[win]].n}» (×${odds[win].toFixed(1)}). Всего ставок: ${S.stats.bets}, угадано: ${S.stats.betWon}, итог: <b>${S.stats.betNet >= 0 ? '+' : ''}${S.stats.betNet} 🪙</b>`;
  };
  ui();
}

/* ====== ЕЩЁ ВИДЫ: 2 бесплатных, 2 платных, 5 лимитированных (только по коду или у админа) ====== */
const NEWSP2 = {
  moss: { n: 'Мшистая улитка', latin: 'Muscus helix', d: 'Раковина обросла мягким мхом. Спокойная, любит прохладу и сырость. Отличный первый питомец.', love: ['mint', 'clover', 'lettuce', 'cucumber', 'sprouts'], ok: ['zucchini', 'apple', 'carrot', 'broccoli'], bad: BADF, rate: .9, hum: 65, fav: 'dew', free: true, col: { body: '#b5c08f', belly: '#dfe8c2', s1: '#a6bf6a', s2: '#51702f', t: 'moss' }, tr: ['calm', 'curious'], wt: 22, sz: .92, climb: 1, rar: 'common', life: 7 },
  dune: { n: 'Песчаная улитка', latin: 'Eremophila helix', d: 'Родом из жарких дюн. Любит тепло и сухость, меньше нуждается в воде, обожает тыкву и кукурузу.', love: ['pumpkin', 'corn', 'carrot', 'sweetpot', 'pepper'], ok: ['apple', 'banana', 'cucumber', 'zucchini'], bad: BADF, rate: 1, hum: 40, fav: 'race', free: true, col: { body: '#e9d3a2', belly: '#f7ead0', s1: '#f2dfae', s2: '#b98c4c', t: 'dune' }, tr: ['playful', 'sleepy'], wt: 26, sz: .96, climb: 1, rar: 'common', life: 7 },
  pearl: { n: 'Жемчужная улитка', latin: 'Margarita helix', d: 'Раковина переливается, как перламутр. Нежная и капризная, любит арбуз, грушу и цветы.', love: ['watermelon', 'pear', 'petals', 'grapes', 'strawberry'], ok: ['apple', 'cucumber', 'kiwi', 'lettuce'], bad: BADF, rate: 1, hum: 60, fav: 'puzzle', unlock: { lvl: 5, coins: 1500 }, col: { body: '#f4e6ef', belly: '#fff6fa', s1: '#fff0f6', s2: '#d7b0d0', t: 'pearl' }, tr: ['picky', 'calm', 'playful'], wt: 24, sz: 1, climb: 1, rar: 'rare', life: 9 },
  ruby: { n: 'Рубиновая улитка', latin: 'Rubinus helix', d: 'Красная раковина с огоньком внутри. Горячий характер, любит сладкое и острое на вкус (только овощное!).', love: ['strawberry', 'pepper', 'watermelon', 'mango', 'sweetpot'], ok: ['carrot', 'apple', 'pumpkin', 'pear'], bad: ['mint', ...BADF], rate: 1.2, hum: 55, fav: 'maze', unlock: { lvl: 8, coins: 3200 }, col: { body: '#e8a8b0', belly: '#f8d7da', s1: '#ff6a82', s2: '#8e1230', t: 'ruby' }, tr: ['playful', 'curious', 'picky'], wt: 48, sz: 1.05, climb: .9, rar: 'epic', life: 11 },
  moon: { n: 'Лунная улитка', latin: 'Luna helix', d: 'ЛИМИТ. Серебристая, как лунный свет. Светится ночью и ползает по потолку, как по небу.', love: ['grapes', 'pear', 'cucumber', 'mint', 'petals'], ok: ['apple', 'lettuce', 'kiwi', 'zucchini'], bad: BADF, rate: .9, hum: 62, fav: 'dew', unlock: { limited: 1 }, limited: true, col: { body: '#c9d4ee', belly: '#eef2fb', s1: '#dfe7fb', s2: '#6c7fb5', t: 'moon' }, tr: ['calm', 'sleepy', 'curious'], wt: 34, sz: 1.05, climb: 1, rar: 'legend', life: 15 },
  sun: { n: 'Солнечная улитка', latin: 'Sol helix', d: 'ЛИМИТ. Раковина горит золотом, а от неё идёт тепло. Любит свет и сладкие фрукты.', love: ['mango', 'banana', 'pumpkin', 'corn', 'sweetpot', 'watermelon'], ok: ['carrot', 'apple', 'pear', 'strawberry'], bad: BADF, rate: 1.1, hum: 50, fav: 'race', unlock: { limited: 1 }, limited: true, col: { body: '#f6d88a', belly: '#fdf0c4', s1: '#ffe27a', s2: '#e0871a', t: 'sun' }, tr: ['playful', 'curious'], wt: 42, sz: 1.1, climb: 1, rar: 'legend', life: 15 },
  festive: { n: 'Праздничная улитка', latin: 'Festa helix', d: 'ЛИМИТ. Красная, в золотых блёстках. Каждый день у неё праздник.', love: ['strawberry', 'kiwi', 'pepper', 'grapes', 'apple', 'petals'], ok: ['carrot', 'pear', 'cucumber', 'banana'], bad: BADF, rate: 1, hum: 58, fav: 'puzzle', unlock: { limited: 1 }, limited: true, col: { body: '#e9c8c2', belly: '#fbe9e4', s1: '#e5484d', s2: '#1f7a4d', t: 'festive' }, tr: ['playful', 'curious', 'picky'], wt: 36, sz: 1.05, climb: 1, rar: 'legend', life: 15 },
  newyear: { n: 'Новогодняя улитка', latin: 'Nivalis festa', d: 'НОВОГОДНЯЯ. Ёлочно-зелёная раковина в красных полосках, гирлянда, колпак Деда Мороза и снежные шарики вокруг. Зажигает ёлку, говорит «Хо-хо-хо» и дарит подарки. Продаётся в ивентовом магазине за 1200 ❄️ и 7200 🪙.', love: ['apple', 'strawberry', 'kiwi', 'grapes', 'pear', 'petals'], ok: ['carrot', 'cucumber', 'banana', 'pepper'], bad: BADF, rate: 1, hum: 62, fav: 'puzzle', unlock: { limited: 1 }, col: { body: '#f3e9e2', belly: '#fff6f0', s1: '#2f8f5a', s2: '#c8283c', t: 'newyear' }, tr: ['playful', 'curious', 'calm'], wt: 36, sz: 1.05, climb: 1, rar: 'legend', life: 15 },
  grinch: { n: 'Гринч', latin: 'Grinchus viridis', d: 'НОВОГОДНЯЯ, ТОЛЬКО С КОЛЕСА ФОРТУНЫ. Мохнатый зелёный ворчун в помятом колпаке. Притворяется, что ненавидит праздники, но сердце у него растёт с каждым подарком.', love: ['apple', 'strawberry', 'kiwi', 'grapes', 'pear', 'petals'], ok: ['carrot', 'cucumber', 'banana', 'pepper'], bad: BADF, rate: 1, hum: 62, fav: 'puzzle', unlock: { limited: 1 }, col: { body: '#a8d86a', belly: '#d6f0a0', s1: '#6fb83a', s2: '#2f6b1c', t: 'grinch' }, tr: ['playful', 'curious', 'calm'], wt: 36, sz: 1.05, climb: 1, rar: 'legend', life: 15 },
  aurora: { n: 'Полярная улитка', latin: 'Aurora helix', d: 'ЛИМИТ. Раковина переливается, как северное сияние: зелёный, бирюзовый, фиолетовый.', love: ['kiwi', 'mint', 'broccoli', 'grapes', 'clover'], ok: ['cucumber', 'lettuce', 'pear', 'zucchini'], bad: BADF, rate: 1, hum: 66, fav: 'find', unlock: { limited: 1 }, limited: true, col: { body: '#bfe6dc', belly: '#e6f8f2', s1: '#6ff0c2', s2: '#6a4cd0', t: 'aurora' }, tr: ['calm', 'curious', 'playful'], wt: 40, sz: 1.08, climb: 1, rar: 'legend', life: 15 },
  frost: { n: 'Морозная улитка', latin: 'Glacialis helix', d: 'ЛИМИТ. Ледяная раковина в инее. Любит прохладу и высокую влажность, холодно красива.', love: ['grapes', 'pear', 'cucumber', 'lettuce', 'mint'], ok: ['apple', 'kiwi', 'zucchini', 'clover'], bad: ['pepper', 'mango', ...BADF], rate: 1.1, hum: 75, fav: 'dew', unlock: { limited: 1 }, limited: true, col: { body: '#d2e8f6', belly: '#f1f9ff', s1: '#cfeaff', s2: '#5a92c6', t: 'frost' }, tr: ['calm', 'sleepy', 'picky'], wt: 54, sz: 1.1, climb: .8, rar: 'legend', life: 15 },
  cat: { n: 'Кото-улитка', latin: 'Felis helix', d: 'Пушистая рыжая мурлыка с ушками и усами. Любит тыкву и морковь, обожает играть и мурлыкать. Достаётся только за 30-й день ежедневных наград.', love: ['pumpkin', 'carrot', 'cucumber', 'corn', 'strawberry'], ok: ['lettuce', 'apple', 'pepper', 'zucchini'], bad: BADF, rate: 1.2, hum: 45, fav: 'run', unlock: { reward: true, lvl: 999 }, col: { body: '#e8a45c', belly: '#fff0dc', s1: '#f0a050', s2: '#a85a22', t: 'cat' }, tr: ['playful', 'curious'], wt: 40, sz: 1, climb: .9, rar: 'epic', life: 14 },
  stunt: { n: 'Трюкач', latin: 'Velox helix', d: 'Гоночная улитка. Через 2 часа из панциря вырастает двигатель и она носится как ракета, через 4 часа появляется шлем и она прыгает. Монеты и опыт ×4, чаще выигрывает в ставках, но каждый трюк быстро съедает энергию и голод. Живёт на гоночном треке.', love: ['pepper', 'mango', 'strawberry', 'watermelon', 'corn', 'sweetpot'], ok: ['carrot', 'apple', 'banana', 'pumpkin'], bad: BADF, rate: 1.2, hum: 50, fav: 'race', unlock: { lvl: 20, coins: 10000, need: 'ruby' }, col: { body: '#5a6490', belly: '#9aa2c8', s1: '#d3262e', s2: '#141830', t: 'stunt' }, tr: ['playful', 'curious'], wt: 26, sz: 1, climb: 1, rar: 'epic', life: 10 },
};
const LIMITED = Object.keys(NEWSP2).filter(k => NEWSP2[k].limited);

