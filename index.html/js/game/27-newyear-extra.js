'use strict';
/* ===================== Новый год: дополнения =====================
   • музыка (Jingle Bells, We Wish You a Merry Christmas — общественное достояние) и звуки
   • Новогодняя ночь: в 00:00 1 января — бой курантов, салют и подарок всем
   • календарь подарков (26 дней: 31 декабря — 25 января)
   • ёлочные игрушки: покупаются за ❄️, вешаются на ёлку перетаскиванием
   • мини-игры «Лови подарки» и «Снежки» (снеговик растёт на сцене)  */
(() => {
  const N = NY, st = () => N.st(), today = () => N.today();
  Object.keys(NYS.ORN).forEach(k => { const d = NYS.ORN[k]; if (d.pr) { d.pr = Math.round(d.pr * 1.25 / 5) * 5; d.co = d.pr * 3 } });
  const rnd = (a, b) => a + Math.random() * (b - a);
  const hasAudio = () => { try { return A.on && A.ctx && A.ctx.state !== 'closed' } catch (e) { return false } };

  /* ================= МУЗЫКА ================= */
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const SONGS = [
    { beat: .34, n: [[64, 1], [64, 1], [64, 2], [64, 1], [64, 1], [64, 2], [64, 1], [67, 1], [60, 1.5], [62, .5], [64, 4], [65, 1], [65, 1], [65, 1.5], [65, .5], [65, 1], [64, 1], [64, 1], [64, .5], [64, .5], [64, 1], [62, 1], [62, 1], [64, 1], [62, 2], [67, 2]] },
    { beat: .4, n: [[62, 1], [67, 1], [67, .5], [69, .5], [67, .5], [66, .5], [64, 1], [64, 1], [64, 1], [69, 1], [69, .5], [71, .5], [69, .5], [67, .5], [66, 1], [62, 1], [62, 1], [71, 1], [71, .5], [72, .5], [71, .5], [69, .5], [67, 1], [64, 1], [62, .5], [62, .5], [64, 1], [69, 1], [66, 1], [67, 3]] }
  ];
  const M = { song: 0, i: 0, next: 0 };
  const musicOn = () => { const s = S && S.ny; return !s || s.music !== false };
  const wantMusic = () => N.active() && musicOn() && !document.hidden && hasAudio();
  function musicTick() {
    try {
      if (!S || !S.pets || !wantMusic()) { M.next = 0; return }
      const c = A.ctx, now = c.currentTime; if (M.next < now) M.next = now + .15;
      while (M.next < now + .9) {
        const sg = SONGS[M.song], nt = sg.n[M.i], d = M.next - now;
        if (nt[0]) { const f = hz(nt[0] + 12), dur = Math.max(.2, nt[1] * sg.beat * 1.15); A.tone(f, d, dur, 'triangle', .035); A.tone(f * 2, d, dur * .6, 'sine', .012); if (nt[1] >= 2) A.tone(hz(nt[0]), d, dur, 'sine', .015) }
        M.next += nt[1] * sg.beat; M.i++;
        if (M.i >= sg.n.length) { M.i = 0; M.song = (M.song + 1) % SONGS.length; M.next += 14 }
      }
    } catch (e) { }
  }
  setInterval(musicTick, 300);
  addEventListener('pointerdown', () => { try { if (N.active() && musicOn() && S && S.pets) A.init() } catch (e) { } }, { passive: true });
  N.toggleMusic = () => { const s = st(); s.music = s.music === false; save(); if (s.music !== false) { try { A.init() } catch (e) { } } };
  N.musicBtn = () => `<button class="tab" id="nyMus">🎵 музыка: ${musicOn() ? 'вкл' : 'выкл'}</button>`;

  /* ================= САЛЮТ И КУРАНТЫ ================= */
  let fw = null;
  N.fireworks = (sec) => {
    if (fw) { fw.end = performance.now() + sec * 1000; return }
    const cv = document.createElement('canvas'); cv.id = 'nyFw'; document.body.appendChild(cv); const g = cv.getContext('2d');
    const rs = () => { cv.width = innerWidth; cv.height = innerHeight }; rs(); addEventListener('resize', rs);
    const P_ = [], R = []; fw = { end: performance.now() + sec * 1000, cv }; let last = performance.now(), nextL = 0;
    const COL = ['#ff4d6d', '#ffd23d', '#4de07a', '#4db8ff', '#c77dff', '#ff9a3c', '#ffffff'];
    const burst = (x, y) => { const c = COL[(Math.random() * COL.length) | 0], c2 = COL[(Math.random() * COL.length) | 0], n = 46 + ((Math.random() * 30) | 0), ring = Math.random() < .4;
      for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .1, v = ring ? 150 : rnd(40, 190); P_.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: rnd(.5, .9), c: i % 3 ? c : c2 }) }
      try { if (hasAudio()) { A.noise(0, .45, 700, .2); A.noise(.05, .3, 2600, .08); for (let k = 0; k < 3; k++) A.tone(rnd(1800, 3200), .1 + k * .07, .06, 'sine', .012) } } catch (e) { } };
    const loop = (t) => {
      const dt = Math.min(.05, (t - last) / 1000); last = t;
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'lighter';
      if (t < fw.end && (nextL -= dt) <= 0) { nextL = rnd(.25, .7); R.push({ x: rnd(.1, .9) * cv.width, y: cv.height, vy: -rnd(.55, .8) * cv.height, ty: rnd(.12, .5) * cv.height }); try { if (hasAudio()) A.tone(rnd(500, 800), 0, .35, 'sine', .015, 1800) } catch (e) { } }
      for (let i = R.length - 1; i >= 0; i--) { const r = R[i]; r.y += r.vy * dt; g.fillStyle = '#ffe9a8'; g.fillRect(r.x - 1, r.y, 2, 8); if (r.y <= r.ty) { burst(r.x, r.y); R.splice(i, 1) } }
      for (let i = P_.length - 1; i >= 0; i--) { const p = P_[i]; p.vy += 120 * dt; p.vx *= .985; p.vy *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt / p.d; if (p.l <= 0) { P_.splice(i, 1); continue } g.globalAlpha = Math.max(0, p.l); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 2.2, 0, 7); g.fill() }
      g.globalAlpha = 1;
      if (t < fw.end || P_.length || R.length) requestAnimationFrame(loop); else { cv.remove(); fw = null }
    };
    requestAnimationFrame(loop);
  };
  N.chimes = (n) => { n = n || 12; for (let i = 0; i < n; i++) setTimeout(() => { try { if (!hasAudio()) return; A.tone(392, 0, 2.2, 'sine', .09); A.tone(784, 0, 1.6, 'sine', .035); A.tone(1176, 0, 1.1, 'sine', .02); A.noise(0, .08, 900, .06) } catch (e) { } }, i * 1100) };
  N.nyeDemo = () => { try { A.init() } catch (e) { } N.fireworks(14); N.chimes(6) };
  N.nyeCheck = () => {
    try {
      if (!S || !S.pets) return; const d = N.now(), t = d.getTime();
      if (d.getMonth() === 0 && d.getDate() === 1) {
        const j1 = new Date(d.getFullYear(), 0, 1).getTime(), s = st(), se = N.season();
        if (s.nye !== se) {
          const live = N.prev && N.prev < j1 && t - j1 < 90000; s.nye = se; s.fl += 50 + (live ? 30 : 0); gain(200, false); save(); N.refresh();
          try { A.init() } catch (e) { }
          N.fireworks(live ? 28 : 7); if (live) N.chimes(12);
          modal(`<div class="res"><div style="font-size:64px">🎆</div><h2>С Новым годом!</h2><p class="sub">Подарок на Новый год всем улиткам: <b>+50 ❄️</b> и <b>+200 🪙</b>${live ? '<br>И ещё <b>+30 ❄️</b> — ты встретил(а) полночь вместе с улиткой! 🥂' : ''}</p><button class="btn" onclick="closeModal()">Ура!</button></div>`);
        }
      }
      N.prev = t;
    } catch (e) { }
  };
  N.prev = Date.now(); setInterval(N.nyeCheck, 1000);

  /* ================= КАЛЕНДАРЬ ПОДАРКОВ ================= */
  const DAYS = 26;
  const REW = i => {
    const rare = { 4: { k: 'orn', v: 'magic' }, 9: { k: 'orn', v: 'heart' }, 14: { k: 'fl', v: 60 }, 19: { k: 'orn', v: 'gem' }, 24: { k: 'orn', v: 'rainbow' }, 25: { k: 'fl', v: 150 } }[i];
    if (rare) return Object.assign({ rare: 1 }, rare);
    return i % 3 === 1 ? { k: 'coin', v: 80 + i * 6 } : { k: 'fl', v: 12 + (i % 4) * 4 };
  };
  const rewTxt = r => r.k === 'orn' ? N.ORN()[r.v].ic + ' ' + N.ORN()[r.v].t : r.k === 'coin' ? '+' + r.v + ' 🪙' : '+' + r.v + ' ❄️';
  const rewIc = r => r.k === 'orn' ? N.ORN()[r.v].ic : r.k === 'coin' ? '🪙' : '❄️';
  N.ORN = () => NYS.ORN;
  N.dayIdx = () => { const n = N.now(), a = new Date(N.season(), 11, 31), b = new Date(n.getFullYear(), n.getMonth(), n.getDate()); let i = Math.round((b - a) / 864e5); if (N.force() === 1 && i < 0) i = 0; return Math.min(DAYS - 1, i) };
  const dayLabel = i => { const d = new Date(N.season(), 11, 31 + i); return d.getDate() };
  N.openDoor = i => {
    const s = st(); s.cal = s.cal || {}; if (s.cal[i] || i > N.dayIdx() || !N.active()) return; const r = REW(i); s.cal[i] = 1;
    if (r.k === 'fl') s.fl += r.v; else if (r.k === 'coin') gain(r.v, false); else if (r.k === 'orn') { s.orn = s.orn || {}; s.orn[r.v] = (s.orn[r.v] || 0) + 1 }
    try { A.sfx(r.rare ? 'win' : 'coin') } catch (e) { } toast('Окошко ' + dayLabel(i) + ': ' + rewTxt(r), 'gold'); if (r.rare) N.fireworks(3); save(); render(); N.refresh(); N.panel('cal');
  };
  N.tabs.cal = {
    title: '🗓️ Календарь',
    html: () => { const s = st(), cur = N.dayIdx(), cal = s.cal || {}; let cells = '';
      for (let i = 0; i < DAYS; i++) { const r = REW(i), open = !!cal[i], can = !open && i <= cur && N.active(), cls = open ? 'open' : can ? 'can' : 'lock';
        cells += `<button class="nydoor ${cls} ${r.rare ? 'rare' : ''}" data-door="${i}" ${can ? '' : 'disabled'}><b>${dayLabel(i)}</b><span>${open ? rewIc(r) : can ? '🎁' : '🔒'}</span></button>` }
      const got = Object.keys(cal).length;
      return `<p class="sub" style="margin:8px 2px">Каждый день — новое окошко (с 31 декабря по 25 января). Пропущенные можно открыть позже, пока идёт ивент. Золотые окошки — редкие подарки (игрушки, которых нет в магазине). Открыто: <b>${got} из ${DAYS}</b>.</p><div class="nygrid">${cells}</div>` },
    bind: () => $$('[data-door]').forEach(b => b.onclick = () => N.openDoor(+b.dataset.door))
  };

  /* ================= ЁЛОЧНЫЕ ИГРУШКИ ================= */
  const ornOwn = t => ((st().orn || {})[t]) || 0, ornHung = t => (st().hung || []).filter(o => o.t === t).length, ornFree = t => ornOwn(t) - ornHung(t);
  N.buyOrn = id => { const d = NYS.ORN[id], s = st(); if (!d || !d.pr) return; if (s.fl < d.pr) { toast('Не хватает снежинок ❄️', 'bad'); try { A.sfx('bad') } catch (e) { } return }
    if (d.co && !spend(d.co)) return;
    s.fl -= d.pr; s.orn = s.orn || {}; s.orn[id] = (s.orn[id] || 0) + 1; try { A.sfx('coin') } catch (e) { } save(); N.refresh(); N.panel('orn') };
  N.tabs.orn = {
    title: '🎀 Игрушки',
    html: () => { const s = st(), O = NYS.ORN, hung = (s.hung || []).length;
      const row = id => { const d = O[id], own = ornOwn(id); if (d.rare && !own) return '';
        return `<div class="li"><div style="flex:1;min-width:0"><b style="font-size:18px">${d.ic} ${d.t}</b>${d.rare ? ' <span class="pill">редкая</span>' : ''}<div class="sub" style="margin:2px 0 0">есть: ${own} · на ёлке: ${ornHung(id)}</div></div>${d.pr ? `<button class="btn sm ${s.fl >= d.pr && S.coins >= d.co ? '' : 'ghost'}" data-orb="${id}">${d.pr} ❄️ + ${d.co} 🪙</button>` : ''}</div>` };
      return `<p class="sub" style="margin:8px 2px">Купи игрушки и повесь их на ёлку: перетаскивай мышкой или пальцем. Игрушки качаются, если их потрогать. Сейчас на ёлке: <b>${hung}</b> из ${MAXH}.</p>
      <div class="row" style="justify-content:center;margin:8px 0"><button class="btn rose" id="nyDeco">🎨 Украшать ёлку</button>${hung ? '<button class="btn ghost sm" id="nyClr">Снять всё</button>' : ''}</div><div class="list">${Object.keys(O).map(row).join('')}</div>` },
    bind: () => { $$('[data-orb]').forEach(b => b.onclick = () => N.buyOrn(b.dataset.orb)); if ($('#nyDeco')) $('#nyDeco').onclick = () => { closeModal(); N.decorate() }; if ($('#nyClr')) $('#nyClr').onclick = () => { st().hung = []; save(); N.panel('orn') } }
  };
  const MAXH = 40; let tray = null, ov = null, ghost = null;
  const trayHtml = () => { const O = NYS.ORN, ids = Object.keys(O).filter(t => ornFree(t) > 0);
    return `<div class="nyth">Перетащи игрушку на ёлку. Игрушки на ёлке можно двигать, утащи за пределы ёлки — снимется.</div><div class="nytr">${ids.length ? ids.map(t => `<div class="nyti" data-t="${t}"><span>${O[t].ic}</span><i>×${ornFree(t)}</i></div>`).join('') : '<span class="sub" style="margin:0">Свободных игрушек нет — купи их в ивенте (вкладка «Игрушки»).</span>'}<button class="btn sm" id="nyDone">Готово ✓</button></div>` };
  const uvOK = (u, v) => NYS.inTree(u, v);
  function trayBind() {
    tray.innerHTML = trayHtml(); tray.querySelector('#nyDone').onclick = N.endDecorate;
    tray.querySelectorAll('.nyti').forEach(el => el.addEventListener('pointerdown', e => { e.preventDefault(); const t = el.dataset.t; ghost = document.createElement('div'); ghost.className = 'nyghost'; ghost.textContent = NYS.ORN[t].ic; document.body.appendChild(ghost);
      const mv = ev => { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px' }; mv(e);
      const up = ev => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); ghost.remove(); ghost = null;
        const q = NYS.toUV(ev.clientX, ev.clientY), s = st(); s.hung = s.hung || [];
        if (ev.type === 'pointerup' && uvOK(q.u, q.v) && ornFree(t) > 0 && s.hung.length < MAXH) { const o = { t, u: +q.u.toFixed(3), v: +q.v.toFixed(3) }; s.hung.push(o); NYS.kick(o, 6); try { A.tone(1568, 0, .3, 'sine', .05) } catch (_) { } save(); trayBind() }
        else if (s.hung.length >= MAXH) toast('Ёлка полностью украшена 🎄', 'bad') };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up) }));
  }
  N.decorate = () => {
    if (!NYS.on) { toast('Ёлка появится, когда начнётся ивент 🎄', 'bad'); return }
    NYS.edit = true; const terr = document.getElementById('terr'); if (!terr || ov) return;
    ov = document.createElement('div'); ov.id = 'nyOv'; terr.appendChild(ov);
    let drag = null; ov.addEventListener('pointerdown', e => { e.preventDefault(); const o = NYS.hit(e.clientX, e.clientY); if (!o) return; drag = o; NYS.dragging = o; ov.setPointerCapture(e.pointerId) });
    ov.addEventListener('pointermove', e => { if (!drag) return; const q = NYS.toUV(e.clientX, e.clientY); drag.u = q.u; drag.v = q.v });
    const end = e => { if (!drag) return; const o = drag; drag = null; NYS.dragging = null; const s = st();
      if (!uvOK(o.u, o.v)) { s.hung = s.hung.filter(x => x !== o); toast('Игрушка снята', ''); } else { o.u = +o.u.toFixed(3); o.v = +o.v.toFixed(3); NYS.kick(o, 5) } save(); trayBind() };
    ov.addEventListener('pointerup', end); ov.addEventListener('pointercancel', end);
    tray = document.createElement('div'); tray.id = 'nyTray'; document.body.appendChild(tray); trayBind();
  };
  N.endDecorate = () => { NYS.edit = false; NYS.dragging = null; if (ov) { ov.remove(); ov = null } if (tray) { tray.remove(); tray = null } if (ghost) { ghost.remove(); ghost = null } save() };

  /* ================= МИНИ-ИГРЫ ================= */
  const GAMEDEF = { catch: ['Лови подарки', '🎁', 'Лови падающие подарки, обходи угольки. +❄️'], snow: ['Снежки', '⛄', 'Бросай снежки в мишень — снеговик на сцене растёт. +❄️'] };
  const syncGames = () => { try { const on = N.active(); Object.keys(GAMEDEF).forEach(k => { if (on) { if (!GAMES[k]) GAMES[k] = GAMEDEF[k] } else if (GAMES[k]) delete GAMES[k] }); GBASE.catch = 18; GBASE.snow = 16;
    if (S && S.ny) NYS.setSnow(Math.min(5, Math.floor((S.ny.smp || 0) / 6)), false) } catch (e) { } };
  setInterval(syncGames, 1500);
  const _sg = startGame;
  startGame = function (id) {
    if (id !== 'catch' && id !== 'snow') return _sg.apply(this, arguments);
    const p = P(), tr = TR[p.trait]; A.init(); if (p.sleep) { toast('Улитка спит 😴'); return } if (p.sick) { toast('Мне нехорошо. Сначала к ветеринару 🤒', 'bad'); return }
    const cost = Math.round(10 * (tr.cost || 1)); if (p.energy < cost + 5) { toast('Я слишком устала. Дай мне отдохнуть ⚡', 'bad'); return }
    p.energy = clamp(p.energy - cost); p.hunger = clamp(p.hunger - 3); render(); (id === 'catch' ? gCatch : gSnow)();
  };
  const bonusLeft = () => { const s = st(); return s.gb && s.gb.d === today() ? Math.max(0, 3 - s.gb.n) : 3 };
  const bonus = (max, score) => { if (!N.active()) return 0; const s = st(); if (!s.gb || s.gb.d !== today()) s.gb = { d: today(), n: 0 }; if (s.gb.n >= 3 || score <= 0) return 0; s.gb.n++; const v = Math.max(1, Math.round(max * score)); s.fl += v; N.refresh(); return v };
  N.tabs.games = {
    title: '🎮 Игры',
    html: () => { const s = st(), smp = s.smp || 0, stg = Math.min(5, Math.floor(smp / 6)), left = bonusLeft();
      return `<p class="sub" style="margin:8px 2px">Две новогодние игры. За первые 3 игры в день — бонусные ❄️ (сегодня осталось: <b>${left}</b>). Пока идёт ивент они есть и в разделе «Играть».</p>
      <div class="li"><div style="flex:1"><b style="font-size:18px">🎁 Лови подарки</b><div class="sub" style="margin:2px 0 0">Лови подарки, не лови угольки. До +15 ❄️.</div></div><button class="btn sm" data-pg="catch">играть</button></div>
      <div class="li"><div style="flex:1"><b style="font-size:18px">⛄ Снежки</b><div class="sub" style="margin:2px 0 0">Попади в мишень: снеговик на сцене растёт. До +10 ❄️.</div><div class="bar" style="margin-top:6px"><b style="--c:#5bb4ff;width:${stg >= 5 ? 100 : (smp % 6) / 6 * 100}%"></b></div><div class="sub" style="margin:2px 0 0">Снеговик: ${stg} из 5 ${stg >= 5 ? '— готов! ⛄' : '· до следующего этапа попаданий: ' + (6 - smp % 6)}</div></div><button class="btn sm" data-pg="snow">играть</button></div>` },
    bind: () => $$('[data-pg]').forEach(b => b.onclick = () => { closeModal(); startGame(b.dataset.pg) })
  };
  N.addSnow = hits => { const s = st(); const was = Math.min(5, Math.floor((s.smp || 0) / 6)); s.smp = (s.smp || 0) + hits; const now = Math.min(5, Math.floor(s.smp / 6)); NYS.setSnow(now, true); let msg = '';
    if (now >= 5 && !s.smd) { s.smd = 1; s.fl += 60; gain(150, false); msg = '⛄ Снеговик готов! Награда: +60 ❄️ и +150 🪙'; try { A.sfx('win') } catch (e) { } N.fireworks(3) } else if (now > was) msg = '⛄ Снеговик вырос: ' + now + ' из 5';
    save(); return msg };

  /* ---------- Лови подарки ---------- */
  function gCatch() {
    const W = 360, H = 480, TL = 30;
    gShell('catch', `<div class="row"><span class="pill" id="cs">Очки: 0</span><span class="pill" id="ct">⏱ ${TL}</span></div><canvas class="gc" id="cc" width="${W}" height="${H}" style="touch-action:none;background:#0d2a4a"></canvas><p class="sub" style="text-align:center">Води пальцем или стрелками. 🎁 +1, 🌟 +3, ⚫ уголёк −2. Победа — от 17 очков.</p>`);
    const c = $('#cc'), g = c.getContext('2d'); let px = W / 2, tx = W / 2, score = 0, t = 0, stop = false, done = false, last = performance.now(), sp = 0, shake = 0; const items = [], fx = []; const keys = {};
    const set = e => { const r = c.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * W };
    c.addEventListener('pointerdown', e => { e.preventDefault(); set(e) }); c.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') set(e) });
    const off = keyOn(e => { if (e.key === 'ArrowLeft' || e.key === 'a') keys.l = e.type === 'keydown'; if (e.key === 'ArrowRight' || e.key === 'd') keys.r = e.type === 'keydown' });
    gameStop = () => { stop = true; off() };
    const stars = Array.from({ length: 40 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + .3 }));
    const end = () => { if (done) return; done = true; stop = true; off(); const sc = clamp(score / 28, 0, 1), b = bonus(15, sc); setTimeout(() => finishGame('catch', sc, `Очки: ${score}.${b ? ' Бонус: +' + b + ' ❄️' : ''}`), 400) };
    function frame(now) {
      if (stop) return; const dt = Math.min(.04, (now - last) / 1000); last = now; t += dt; if (t >= TL && !done) { end() }
      if (keys.l) tx -= 300 * dt; if (keys.r) tx += 300 * dt; tx = clamp(tx, 24, W - 24); px += (tx - px) * Math.min(1, dt * 14);
      sp -= dt; if (!done && sp <= 0) { sp = Math.max(.32, .7 - t * .012); const r = Math.random(); items.push({ x: rnd(20, W - 20), y: -20, v: rnd(120, 170) + t * 3.5, k: r < .12 ? 'star' : r < .34 ? 'coal' : 'gift', rot: rnd(-1, 1), c: ['#ff4d6d', '#4db8ff', '#4de07a', '#ffd23d'][(Math.random() * 4) | 0] }) }
      g.fillStyle = '#0d2a4a'; g.fillRect(0, 0, W, H); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0d2a4a'); gr.addColorStop(1, '#2f6f9f'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = '#fff'; stars.forEach(s => { s.y += 14 * dt; if (s.y > H) s.y = 0; g.globalAlpha = .5 + .5 * Math.sin(t * 2 + s.x); g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill() }); g.globalAlpha = 1;
      g.fillStyle = '#eaf4ff'; g.fillRect(0, H - 30, W, 30); g.beginPath(); g.ellipse(W * .3, H - 30, 90, 14, 0, 0, 7); g.ellipse(W * .75, H - 30, 110, 12, 0, 0, 7); g.fill();
      for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; it.y += it.v * dt; it.rot += dt;
        if (it.y > H - 62 && it.y < H - 20 && Math.abs(it.x - px) < 36) { items.splice(i, 1); const d = it.k === 'coal' ? -2 : it.k === 'star' ? 3 : 1; score = Math.max(0, score + d); $('#cs').textContent = 'Очки: ' + score; fx.push({ x: it.x, y: H - 70, t: 0, s: (d > 0 ? '+' : '') + d, c: d > 0 ? '#ffe27a' : '#ff8a8a' }); try { A.sfx(d > 0 ? (d > 1 ? 'sparkle' : 'pop') : 'bad') } catch (e) { } if (d < 0) shake = .3; continue }
        if (it.y > H + 20) { items.splice(i, 1); continue }
        g.save(); g.translate(it.x, it.y); g.rotate(Math.sin(it.rot * 2) * .3);
        if (it.k === 'gift') { g.fillStyle = it.c; g.fillRect(-14, -14, 28, 28); g.fillStyle = '#fff'; g.fillRect(-3, -14, 6, 28); g.fillRect(-14, -3, 28, 6); g.beginPath(); g.arc(-5, -17, 5, 0, 7); g.arc(5, -17, 5, 0, 7); g.fill() }
        else if (it.k === 'star') { g.fillStyle = '#ffd93d'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 7 : 17; g.lineTo(Math.cos(a) * r, Math.sin(a) * r) } g.closePath(); g.fill(); g.strokeStyle = '#fff6c0'; g.lineWidth = 2; g.stroke() }
        else { g.fillStyle = '#222'; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill(); g.fillStyle = '#555'; g.beginPath(); g.arc(-4, -4, 4, 0, 7); g.fill() }
        g.restore() }
      /* улитка с мешком */
      g.save(); g.translate(px + (shake ? Math.sin(t * 60) * 3 : 0), H - 36); shake = Math.max(0, shake - dt);
      g.fillStyle = '#b4322e'; g.beginPath(); g.moveTo(-34, 0); g.lineTo(-26, -34); g.lineTo(26, -34); g.lineTo(34, 0); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.fillRect(-28, -36, 56, 7);
      g.font = '34px serif'; g.textAlign = 'center'; g.fillText('🐌', 0, 4); g.restore();
      fx.forEach(f => { f.t += dt; g.globalAlpha = Math.max(0, 1 - f.t); g.fillStyle = f.c; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText(f.s, f.x, f.y - f.t * 40) }); g.globalAlpha = 1; for (let i = fx.length - 1; i >= 0; i--) if (fx[i].t > 1) fx.splice(i, 1);
      const tt = $('#ct'); if (tt) tt.textContent = '⏱ ' + Math.max(0, Math.ceil(TL - t)); requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Снежки ---------- */
  function gSnow() {
    const W = 360, H = 480, BALLS = 14; let left = BALLS, hits = 0, stop = false, done = false, t = 0, last = performance.now(); const fl = [], fx = [];
    gShell('snow', `<div class="row"><span class="pill" id="sb">Снежков: ${left}</span><span class="pill" id="sh">Попаданий: 0</span></div><canvas class="gc" id="sc" width="${W}" height="${H}" style="touch-action:none;background:#bfe4ff"></canvas><p class="sub" style="text-align:center">Тапни туда, куда бросить снежок. Мишень движется — целься с упреждением! Победа — 8 попаданий. Каждые 6 попаданий растят снеговика.</p>`);
    const c = $('#sc'), g = c.getContext('2d'); gameStop = () => { stop = true };
    const tgt = () => { const sp = 1 + Math.min(1.4, hits * .12); return { x: W / 2 + Math.sin(t * 1.3 * sp) * (W / 2 - 50), y: 150 + Math.sin(t * .9 * sp + 1) * 45, r: 32 - Math.min(10, hits) } };
    c.addEventListener('pointerdown', e => { e.preventDefault(); if (done || left <= 0) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = Math.min((e.clientY - r.top) / r.height * H, H - 120); left--; $('#sb').textContent = 'Снежков: ' + left; fl.push({ x0: W / 2, y0: H - 20, x1: x, y1: y, t: 0, d: .4 }); try { A.sfx('swish') } catch (_) { } });
    const end = () => { if (done) return; done = true; const sc = clamp(hits / 10, 0, 1), b = bonus(10, sc), m = N.addSnow(hits); setTimeout(() => { stop = true; finishGame('snow', sc, `Попаданий: ${hits} из ${BALLS}.${b ? ' Бонус: +' + b + ' ❄️.' : ''}${m ? '<br>' + m : ''}`) }, 400) };
    function frame(now) {
      if (stop) return; const dt = Math.min(.04, (now - last) / 1000); last = now; t += dt;
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#9fd2ff'); gr.addColorStop(1, '#eaf6ff'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(80, H - 10, 140, 50, 0, 0, 7); g.ellipse(290, H - 4, 150, 56, 0, 0, 7); g.fill();
      const T = tgt(); g.save(); g.translate(T.x, T.y); [['#d33', 1], ['#fff', .68], ['#d33', .38]].forEach(([col, k]) => { g.fillStyle = col; g.beginPath(); g.arc(0, 0, T.r * k, 0, 7); g.fill() }); g.strokeStyle = '#345'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, T.r, 0, 7); g.stroke(); g.restore();
      for (let i = fl.length - 1; i >= 0; i--) { const b = fl[i]; b.t += dt; const u = Math.min(1, b.t / b.d), x = b.x0 + (b.x1 - b.x0) * u, y = b.y0 + (b.y1 - b.y0) * u - Math.sin(u * Math.PI) * 90, r = 10 - 4 * u;
        g.fillStyle = '#fff'; g.strokeStyle = '#9ab'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
        if (u >= 1) { fl.splice(i, 1); const tt = tgt(), hit = Math.hypot(b.x1 - tt.x, b.y1 - tt.y) <= tt.r + 6; if (hit) { hits++; $('#sh').textContent = 'Попаданий: ' + hits; try { A.sfx('pop') } catch (_) { } } else { try { A.tone(240, 0, .12, 'triangle', .05) } catch (_) { } } fx.push({ x: b.x1, y: b.y1, t: 0, hit }) } }
      fx.forEach(f => { f.t += dt; g.globalAlpha = Math.max(0, 1 - f.t * 1.6); g.fillStyle = f.hit ? '#ffcf33' : '#fff'; for (let k = 0; k < 8; k++) { const a = k * .785, d = f.t * 60; g.beginPath(); g.arc(f.x + Math.cos(a) * d, f.y + Math.sin(a) * d, 3, 0, 7); g.fill() } if (f.hit) { g.fillStyle = '#c0392b'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('+1', f.x, f.y - 14 - f.t * 30) } }); g.globalAlpha = 1; for (let i = fx.length - 1; i >= 0; i--) if (fx[i].t > .7) fx.splice(i, 1);
      g.font = '30px serif'; g.textAlign = 'center'; g.fillText('🐌', W / 2, H - 6);
      if (left <= 0 && !fl.length && !done) end();
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame);
  }
  /* ================= Новогодняя улитка скрыта, пока не куплена в ивенте ================= */
  const syncSpecies = () => { try { ['newyear', 'grinch'].forEach(k => { const own = !!(S && S.pets && (S.pets[k] || (S.unl && S.unl[k]))), i = SPK.indexOf(k); if (!own && i >= 0) SPK.splice(i, 1); else if (own && i < 0 && SP[k]) SPK.push(k) });
    const te = document.getElementById('terr'); if (te && S) { te.dataset.nyt = S.terr || ''; te.dataset.nyb = (typeof terrBase === 'function' ? terrBase(S.terr) : '') } } catch (e) { } };
  setInterval(syncSpecies, 400); syncSpecies();

  /* ================= Снежинки под монетами ================= */
  const hudFl = () => { try {
    const co = document.getElementById('coins'); if (!co) return; let col = co.parentElement;
    if (!col.classList.contains('ccol')) { col = document.createElement('div'); col.className = 'ccol'; co.parentElement.insertBefore(col, co); col.appendChild(co) }
    let el = document.getElementById('nyFl'); if (!el) { el = document.createElement('div'); el.id = 'nyFl'; el.className = 'chip nyfl'; el.title = 'Снежинки ивента'; el.onclick = () => N.panel(); col.appendChild(el) }
    const v = S && S.ny && N.visible(); el.hidden = !v; if (v) el.textContent = '❄️ ' + st().fl } catch (e) { } };
  setInterval(hudFl, 700);

  /* ================= КОЛЕСО ФОРТУНЫ ================= */
  const SEG = [['fl15', '❄️15', '#5bb4ff'], ['c300', '🪙300', '#ffd24d'], ['fl40', '❄️40', '#4fc79a'], ['acc', '🎁', '#ff7aa8'], ['c1000', '🪙1000', '#ffa030'], ['fl15', '❄️15', '#8fc8f0'], ['orn', '🔮', '#b46bff'], ['c300', '🪙300', '#ffe27a'], ['fl120', '❄️120', '#3dd06a'], ['grinch', '💚', '#53d63a']];
  const WP = { fl15: 26, fl40: 18, fl120: 6, c300: 22, c1000: 8, acc: 11, orn: 6, grinch: 1.3 }, WCOST = { fl: 60, co: 400 }, PITY = 50;
  let wrot = 0, spinning = false;
  const wheelFree = () => st().wf !== today();
  const wheelPrize = () => {
    const s = st(); s.wp = (s.wp || 0) + 1; let type;
    if (s.wp >= PITY) type = 'grinch'; else { let r = Math.random() * Object.values(WP).reduce((a, b) => a + b, 0); for (const k in WP) { r -= WP[k]; if (r <= 0) { type = k; break } } }
    let txt = '';
    if (type.startsWith('fl')) { const v = +type.slice(2); s.fl += v; txt = '+' + v + ' ❄️' }
    else if (type.startsWith('c')) { const v = +type.slice(1); gain(v, false); txt = '+' + v + ' 🪙' }
    else if (type === 'acc') { const left = Object.keys(NYWHEEL).filter(k => !S.accs[k]); if (!left.length) { s.fl += 80; txt = '+80 ❄️ (все эксклюзивы уже есть)'; type = 'fl15' } else { const k = left[(Math.random() * left.length) | 0]; S.accs[k] = 1; txt = 'Эксклюзив: ' + NYWHEEL[k][1] + ' ' + NYWHEEL[k][0] + '!' } }
    else if (type === 'orn') { const ids = ['magic', 'heart', 'gem', 'rainbow'], k = ids[(Math.random() * 4) | 0]; s.orn = s.orn || {}; s.orn[k] = (s.orn[k] || 0) + 1; txt = 'Редкая игрушка: ' + NYS.ORN[k].ic + ' ' + NYS.ORN[k].t }
    else if (type === 'grinch') { s.wp = 0; if (S.pets.grinch || (S.unl && S.unl.grinch)) { s.fl += 300; txt = 'Гринч у тебя уже есть: +300 ❄️'; type = 'fl120' } else { S.unl = S.unl || {}; S.unl.grinch = 1; S.pets.grinch = newPet('grinch', 'Гринч'); txt = '💚 Улитка Гринч теперь твоя!' } }
    const idx = SEG.map((x, i) => x[0] === type ? i : -1).filter(i => i >= 0); return { txt, idx: idx.length ? idx[(Math.random() * idx.length) | 0] : 0, rare: type === 'grinch' || type === 'acc' || type === 'orn' };
  };
  N.spin = () => {
    if (spinning || !N.active()) return; const s = st();
    if (wheelFree()) s.wf = today(); else { if (s.fl < WCOST.fl) { toast('Не хватает снежинок ❄️', 'bad'); return } if (S.coins < WCOST.co) { toast('Не хватает монет 🪙', 'bad'); return } if (!spend(WCOST.co)) return; s.fl -= WCOST.fl }
    const r = wheelPrize(); save(); render(); N.refresh(); spinning = true;
    const el = $('#nyWheelC'); if (el) { const base = Math.ceil((wrot + 1800) / 360) * 360; wrot = base - (r.idx * 36 + 18) + (Math.random() * 14 - 7); el.style.transition = 'transform 4.6s cubic-bezier(.12,.7,.1,1)'; el.style.transform = `rotate(${wrot}deg)`; const b = $('#nySpin'); if (b) b.disabled = true; try { A.tone(600, 0, 3.5, 'triangle', .02, 1400) } catch (e) { } }
    setTimeout(() => { spinning = false; try { A.sfx(r.rare ? 'win' : 'coin') } catch (e) { } toast('Колесо: ' + r.txt, 'gold'); if (r.rare) N.fireworks(3); if ($('#nyWheelC')) N.panel('wheel') }, el ? 4800 : 0);
  };
  const drawWheel = () => { const c = $('#nyWheelC'); if (!c) return; const g = c.getContext('2d'), R = 130; g.clearRect(0, 0, 260, 260); g.translate(130, 130);
    SEG.forEach((sg, i) => { const a0 = i * Math.PI / 5 - Math.PI / 2, a1 = a0 + Math.PI / 5; g.fillStyle = sg[2]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R - 4, a0, a1); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
      g.save(); g.rotate((a0 + a1) / 2); g.fillStyle = '#243'; g.font = 'bold 15px sans-serif'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(sg[1], R - 14, 0); g.restore() });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill(); g.strokeStyle = '#e8737f'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#e8737f'; g.font = '20px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('❄️', 0, 1);
    g.strokeStyle = '#e8c25a'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R - 2, 0, 7); g.stroke(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; g.fillStyle = i % 2 ? '#ffd24d' : '#fff'; g.beginPath(); g.arc(Math.cos(a) * (R - 2), Math.sin(a) * (R - 2), 3.2, 0, 7); g.fill() }
    c.style.transition = 'none'; c.style.transform = `rotate(${wrot}deg)` };
  N.tabs.wheel = {
    title: '🎡 Колесо',
    html: () => { const s = st(), free = wheelFree(), left = PITY - (s.wp || 0), gr = !!(S.pets.grinch || (S.unl && S.unl.grinch));
      return `<p class="sub" style="margin:8px 2px">Раз в день — бесплатно. Дальше: <b>${WCOST.fl} ❄️ + ${WCOST.co} 🪙</b> за кручение. Призы: снежинки, монеты, <b>эксклюзивные аксессуары</b> (только отсюда!), редкие игрушки и — очень редко — <b>улитка Гринч</b> 💚 (нигде больше не купить).</p>
      <div class="nywheel"><div class="nypin">▼</div><canvas id="nyWheelC" width="260" height="260"></canvas></div>
      <div class="row" style="justify-content:center;margin:8px 0"><button class="btn rose" id="nySpin" ${N.active() ? '' : 'disabled'}>${free ? '🎡 Крутить бесплатно' : '🎡 Крутить: ' + WCOST.fl + ' ❄️ + ' + WCOST.co + ' 🪙'}</button></div>
      <p class="sub" style="text-align:center;margin:4px">${gr ? 'Гринч у тебя уже есть 💚' : 'Гарантированный Гринч через ' + left + ' ' + (left % 10 === 1 && left !== 11 ? 'кручение' : 'кручений') + ' (если не повезёт раньше)'}</p>
      <div class="hd">Эксклюзив колеса</div><div class="row" style="flex-wrap:wrap;gap:8px;justify-content:center">${Object.keys(NYWHEEL).map(k => `<div class="nyti" style="cursor:default;${S.accs[k] ? '' : 'opacity:.45'}" title="${NYWHEEL[k][0]}"><span>${NYWHEEL[k][1]}</span>${S.accs[k] ? '<i style="background:#2f8d4d">✓</i>' : ''}</div>`).join('')}</div>` },
    bind: () => { drawWheel(); if ($('#nySpin')) $('#nySpin').onclick = N.spin }
  };
})();
