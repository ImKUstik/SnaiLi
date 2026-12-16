/* ====== ОПРЫСКИВАТЕЛЬ: рука с бутылкой, карта «где ещё сухо», пределы влажности ====== */
const HAND_SVG = `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="hSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d3b3"/><stop offset=".55" stop-color="#e6ab82"/><stop offset="1" stop-color="#c98a62"/></linearGradient>
<linearGradient id="hSk2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eebb93"/><stop offset="1" stop-color="#d49a72"/></linearGradient>
<linearGradient id="hPl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fd1b4"/><stop offset="1" stop-color="#1c8a74"/></linearGradient>
<linearGradient id="hBt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6f6ff" stop-opacity=".85"/><stop offset=".5" stop-color="#c9e6f7" stop-opacity=".55"/><stop offset="1" stop-color="#9ac4dd" stop-opacity=".75"/></linearGradient>
<linearGradient id="hSl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f6a4a"/><stop offset="1" stop-color="#23513a"/></linearGradient>
<clipPath id="hCl"><rect x="170" y="112" width="112" height="146" rx="24"/></clipPath>
</defs>
<path d="M520 132 Q620 118 760 108 L760 270 L506 270 Z" fill="url(#hSl)"/><path d="M520 132 Q560 150 566 200 L520 214Z" fill="#1b4430" opacity=".5"/>
<path d="M496 140 Q516 134 528 146 L528 206 Q512 212 492 200Z" fill="#e8f0e8" opacity=".95"/>
<path d="M286 150 Q360 132 440 126 L506 128 L508 204 Q400 208 290 196Z" fill="url(#hSk)"/><path d="M300 190 Q400 196 500 196" stroke="#b4795a" stroke-width="2" fill="none" opacity=".35"/>
<rect x="170" y="112" width="112" height="146" rx="24" fill="url(#hBt)" stroke="#7aa6c0" stroke-width="3"/>
<g clip-path="url(#hCl)"><rect id="hWater" x="170" y="150" width="112" height="108" fill="#6fc4ee" opacity=".72"/><path d="M170 152 Q198 146 226 152 T282 150 V158 H170Z" fill="#a8e0fa" opacity=".6"/></g>
<rect x="182" y="118" width="14" height="130" rx="7" fill="#fff" opacity=".28"/>
<rect x="206" y="86" width="40" height="30" rx="6" fill="url(#hPl)"/>
<path d="M58 72 Q150 56 244 80 L248 114 L124 114 Q74 108 52 96Z" fill="url(#hPl)" stroke="#16705e" stroke-width="2.5"/>
<rect x="30" y="86" width="34" height="22" rx="8" fill="#e8fbf6" stroke="#16705e" stroke-width="2"/>
<circle cx="31" cy="97" r="5" fill="#16705e"/><circle cx="31" cy="97" r="2" fill="#0a2a25"/>
<path d="M100 76 Q150 68 200 80" stroke="#c9fff0" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
<g id="hTrig" style="transform-origin:150px 112px"><path d="M126 112 L172 112 L166 152 Q152 160 140 146Z" fill="#168a72" stroke="#0e5a4c" stroke-width="2"/></g>
<g stroke="#b4795a" stroke-width="1.6" stroke-linejoin="round">
<path d="M262 124 Q214 118 176 130 Q158 138 162 154 Q166 168 188 164 L262 160 Q290 150 262 124Z" fill="url(#hSk2)"/>
<rect x="176" y="168" width="124" height="34" rx="17" fill="url(#hSk2)"/>
<rect x="182" y="206" width="118" height="32" rx="16" fill="url(#hSk2)"/>
<rect x="190" y="242" width="104" height="28" rx="14" fill="url(#hSk2)"/>
</g>
<g fill="#fbe3d0" opacity=".9"><ellipse cx="184" cy="150" rx="9" ry="5" transform="rotate(-8 184 150)"/><ellipse cx="184" cy="185" rx="9" ry="6"/><ellipse cx="190" cy="222" rx="9" ry="6"/></g>
<path d="M250 112 Q276 96 300 112 Q306 128 296 144 L262 150Z" fill="url(#hSk)" stroke="#b4795a" stroke-width="1.6"/>
<path d="M268 130 Q284 128 296 138" stroke="#b4795a" stroke-width="1.4" fill="none" opacity=".6"/>
</svg>`;
const SPRAY = (function () {
  const COLS = 10, ROWS = 6, LIMIT = 92, START_MAX = 88, HUMK = .62;
  const Z = { on: false, wet: null, x: 0, y: 0, down: false, parts: [], bottle: 1, inc: 0, last: 0, over: 0, msgT: 0, hissT: 0, W: 0, H: 0, fin: false, dry: [] };
  const $q = s => document.querySelector(s);
  const rate = p => (SP[p.sp].hum > 60 ? 5 : 3.5);
  const waitMin = p => Math.max(1, Math.ceil((p.hum - 84) / rate(p) * 60));
  Z.sub = p => p.hum >= START_MAX ? `Слишком влажно (${Math.round(p.hum)}%): подожди ~${waitMin(p)} мин` : `Влажность ${Math.round(p.hum)}% · рука с распылителем`;
  function msg(t, bad, ms) { const e = $q('#sprMsg'); if (!e) return; e.textContent = t; e.className = 'on' + (bad ? ' bad' : ''); clearTimeout(Z.mt); Z.mt = setTimeout(() => e.className = '', ms || 2600); }
  Z.start = function () {
    const p = P(); A.init();
    if (p.sleep) { toast('Улитка спит 😴 Опрыскивать лучше, когда она проснётся'); return; }
    if (p.hum >= START_MAX) { closeModal(); modal(`<h2>💧 Подожди немного</h2><div class="li done" style="border-color:#f3b23d;background:#fff6dc"><div><b>Влажность уже ${Math.round(p.hum)}%</b><div class="sub" style="margin:4px 0 0">Это выше безопасного предела (90%). Если брызнуть ещё, на листьях заведётся плесень, а улитке станет плохо.<br>Нужно подождать примерно <b>${waitMin(p)} мин</b>, пока в террариуме подсохнет.</div></div></div><div class="row" style="margin-top:12px"><button class="btn ghost" onclick="closeModal()">Понятно</button></div>`); return; }
    closeModal(); climbReset();
    /* карта влажности с учётом времени */
    Z.wet = new Float32Array(COLS * ROWS); const m = S.wetMap; if (m && m.m && m.m.length === COLS * ROWS) { const k = Math.exp(-(Date.now() - m.t) / (25 * 60000)); for (let i = 0; i < Z.wet.length; i++) Z.wet[i] = m.m[i] * k; }
    Z.on = true; Z.fin = false; Z.parts = []; Z.inc = 0; Z.over = 0; Z.down = false; Z.startHum = p.hum; Z.wetStart = Array.from(Z.wet);
    Z.dry = Array.from({ length: COLS * ROWS }, (_, i) => ({ d: Array.from({ length: 5 }, (_, j) => [Math.random(), Math.random(), Math.random()]), ph: Math.random() * 6 }));
    const t = $q('#terr'); t.classList.add('spraying'); const W = Z.W = t.clientWidth, H = Z.H = t.clientHeight, d = Math.min(devicePixelRatio || 1, 1.5), cv = $q('#spc'); cv.width = W * d; cv.height = H * d; Z.d = d;
    Z.x = W * .45; Z.y = H * .55; Z.hx = W * 1.2; Z.hy = H * .2; SS.busy = true; clearTimeout(wTimer);
    $q('#sprUI').hidden = false; $q('#hand').hidden = false; $q('#hand').innerHTML = HAND_SVG; Z.water = $q('#hWater'); Z.trig = $q('#hTrig');
    msg('Зажми и води по террариуму. Брызгай туда, где ещё сухо 🌫️', false, 4200);
    $q('#terr').scrollIntoView({ block: 'center', behavior: 'smooth' });
    Z.last = performance.now(); requestAnimationFrame(loop); upd();
  };
  function cellAt(x, y) { return [Math.floor(x / Z.W * COLS), Math.floor(y / Z.H * ROWS)]; }
  function upd() {
    const p = P(), cov = cover(); $q('#sprCov b').style.width = Math.round(cov * 100) + '%'; $q('#sprCovT').textContent = Math.round(cov * 100) + '%';
    $q('#sprBot b').style.height = Math.round(Z.bottle * 100) + '%'; $q('#sprHum').textContent = Math.round(p.hum) + '%';
    if (Z.water) { const h = 108 * Z.bottle; Z.water.setAttribute('y', 258 - h); Z.water.setAttribute('height', h); }
    TS.upd(p);
  }
  function cover() { let n = 0; for (let i = 0; i < Z.wet.length; i++) if (Z.wet[i] >= .5) n++; return n / Z.wet.length; }
  function emit(dt) {
    const n = Math.round(130 * dt + Math.random()); const nx = Z.hx, ny = Z.hy;
    for (let i = 0; i < n; i++) { const sp = .12, tx = Z.x + (Math.random() - .5) * Z.W * sp, ty = Z.y + (Math.random() - .5) * Z.W * sp * .8, life = .22 + Math.random() * .16; Z.parts.push({ x: nx, y: ny, tx, ty, t: 0, life, r: .9 + Math.random() * 1.8, hit: false }); }
  }
  function loop(now) {
    if (!Z.on) return; requestAnimationFrame(loop); const dt = Math.min(.05, (now - Z.last) / 1000); Z.last = now; const p = P();
    /* рука: насадка стоит выше-правее прицела */
    const ko = Z.W < 480 ? .2 : .3, tx = Z.x + Z.W * ko, ty = Z.y - Z.W * ko * .5; Z.hx += (tx - Z.hx) * (1 - Math.exp(-dt * 14)); Z.hy += (ty - Z.hy) * (1 - Math.exp(-dt * 14));
    const hand = $q('#hand'), hw = Z.W * .5 * 760 / 440, hh = hw * 270 / 760, ox = hw * 31 / 760, oy = hh * 97 / 270, ang = -Math.atan2(Z.y - Z.hy, Z.hx - Z.x) * 180 / Math.PI;
    hand.style.width = hw + 'px'; hand.style.transformOrigin = ox + 'px ' + oy + 'px'; hand.style.transform = `translate(${Z.hx - ox}px,${Z.hy - oy}px) rotate(${ang}deg)`;
    let firing = false;
    if (Z.down) {
      if (p.hum >= LIMIT - .01) { Z.blocked = true; if (now - Z.msgT > 2500) { Z.msgT = now; msg(`Влажность на пределе (${LIMIT}%). Нужно подождать ~${waitMin(p)} мин, пока подсохнет`, true, 3800); A.sfx('bad'); } }
      else if (Z.bottle <= 0) { if (now - Z.msgT > 2500) { Z.msgT = now; msg('Бутылка пуста. Налей воды 🚰', true); A.sfx('tap'); } }
      else {
        firing = true; Z.bottle = Math.max(0, Z.bottle - dt * .055); emit(dt);
        if (now - Z.hissT > 220) { Z.hissT = now; A.sfx('spray'); }
        const [cx, cy] = cellAt(Z.x, Z.y); let inc = 0, wasteful = false;
        for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const x = cx + i, y = cy + j; if (x < 0 || y < 0 || x >= COLS || y >= ROWS) continue; const dd = Math.hypot(i + .0, j + .0), w = Math.max(0, 1 - dd / 2.1); if (w <= 0) continue; const k = y * COLS + x, b = Math.min(1, Z.wet[k]); Z.wet[k] = Math.min(1.25, Z.wet[k] + dt * 1.15 * w); inc += Math.min(1, Z.wet[k]) - b; if (i === 0 && j === 0 && Z.wet[k] > 1.1) wasteful = true; }
        let g = inc * HUMK; if (p.hum + g > LIMIT) { g = LIMIT - p.hum; }
        p.hum = Math.min(LIMIT, p.hum + g + (wasteful ? dt * .15 : 0)); Z.inc += inc;
        if (wasteful) { Z.over += dt; if (Z.over > .9 && now - Z.msgT > 2200) { Z.msgT = now; Z.over = 0; msg('Тут уже мокро. Брызгай туда, где ещё сухо!', true); } } else Z.over = Math.max(0, Z.over - dt);
        if (p.hum >= LIMIT - .01) { if (now - Z.msgT > 2500) { Z.msgT = now; msg(`Влажность достигла предела (${LIMIT}%). Больше нельзя, нужно подождать ~${waitMin(p)} мин`, true, 4200); A.sfx('bad'); } }
        SS.happy = Date.now() + 600;
      }
    }
    hand.classList.toggle('press', firing);
    for (let i = Z.parts.length - 1; i >= 0; i--) { const q = Z.parts[i]; q.t += dt; if (q.t >= q.life) { Z.parts.splice(i, 1); continue; } }
    draw(now / 1000, firing); upd();
  }
  function draw(t, firing) {
    const cv = $q('#spc'), c = cv.getContext('2d'), W = Z.W, H = Z.H; c.setTransform(Z.d, 0, 0, Z.d, 0, 0); c.clearRect(0, 0, W, H);
    const cw = W / COLS, ch = H / ROWS;
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const k = j * COLS + i, w = Z.wet[k], x = i * cw, y = j * ch, dr = Z.dry[k];
      if (w < .5) { const a = (1 - w * 2) * (.34 + .08 * Math.sin(t * 2 + dr.ph)); const g = c.createRadialGradient(x + cw / 2, y + ch / 2, 2, x + cw / 2, y + ch / 2, cw * .75); g.addColorStop(0, `rgba(238,214,150,${a})`); g.addColorStop(1, 'rgba(238,214,150,0)'); c.fillStyle = g; c.fillRect(x - cw * .25, y - ch * .25, cw * 1.5, ch * 1.5); c.fillStyle = `rgba(255,240,190,${a * 1.4})`; dr.d.slice(0, 3).forEach(q => c.fillRect(x + q[0] * cw, y + q[1] * ch, 1.6, 1.6)); }
      if (w > .15) { c.globalAlpha = Math.min(1, w); dr.d.forEach((q, n) => { const px = x + q[0] * cw, py = y + q[1] * ch, r = 1.6 + q[2] * 2.6; const g = c.createRadialGradient(px - r * .3, py - r * .3, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.6, 'rgba(180,225,250,.45)'); g.addColorStop(1, 'rgba(110,180,225,.3)'); c.fillStyle = g; c.beginPath(); c.ellipse(px, py, r, r * 1.2, 0, 0, TAU); c.fill(); }); c.globalAlpha = 1; }
    }
    /* прицел */
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.6; c.setLineDash([4, 5]); c.beginPath(); c.arc(Z.x, Z.y, W * .045, 0, TAU); c.stroke(); c.setLineDash([]);
    /* капли и туман */
    c.fillStyle = 'rgba(225,244,255,.9)'; for (const q of Z.parts) { const f = q.t / q.life, e = f * f * .4 + f * .6, x = Z.hx + (q.tx - Z.hx) * e, y = Z.hy + (q.ty - Z.hy) * e + Math.sin(f * 3) * 3; c.globalAlpha = (1 - f * .6) * .9; c.beginPath(); c.arc(x, y, q.r * (1 + f * .8), 0, TAU); c.fill(); }
    c.globalAlpha = 1;
    if (firing) { const g = c.createRadialGradient(Z.x, Z.y, 0, Z.x, Z.y, W * .1); g.addColorStop(0, 'rgba(235,248,255,.5)'); g.addColorStop(1, 'rgba(235,248,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(Z.x, Z.y, W * .1, 0, TAU); c.fill(); }
  }
  function pt(e) { const r = $q('#spc').getBoundingClientRect(); Z.x = Math.max(0, Math.min(Z.W, (e.clientX - r.left) / r.width * Z.W)); Z.y = Math.max(0, Math.min(Z.H, (e.clientY - r.top) / r.height * Z.H)); }
  function wire() {
    const cv = $q('#spc'); if (!cv) return;
    cv.addEventListener('pointermove', e => { if (Z.on) pt(e); });
    cv.addEventListener('pointerdown', e => { if (!Z.on) return; pt(e); Z.down = true; try { cv.setPointerCapture(e.pointerId); } catch (_) { } e.preventDefault(); });
    const up = () => { Z.down = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    $q('#sprDone').onclick = () => Z.finish();
    $q('#sprFill').onclick = () => { if (Z.bottle > .95) { msg('Бутылка и так полная'); return; } Z.bottle = 1; A.sfx('pop'); msg('Налили воды 💧'); };
    addEventListener('keydown', e => { if (!Z.on) return; if (e.key === 'Escape') { e.stopPropagation(); Z.finish(); } if (e.code === 'Space') { e.preventDefault(); Z.down = true; } });
    addEventListener('keyup', e => { if (e.code === 'Space') Z.down = false; });
  }
  Z.finish = function () {
    if (!Z.on) return; Z.on = false; Z.down = false; const p = P(), cov = cover(), t = $q('#terr'); t.classList.remove('spraying'); $q('#sprUI').hidden = true; $q('#hand').hidden = true;
    S.wetMap = { t: Date.now(), m: Array.from(Z.wet, v => Math.round(Math.min(1.25, v) * 100) / 100) };
    const gained = p.hum - Z.startHum;
    if (Z.inc > 3) { S.water = Math.min(100, S.water + cov * 60 + 10); logToday().spr++; S.stats.sprays = (S.stats.sprays || 0) + 1; hist(`Опрыскивание: покрыто ${Math.round(cov * 100)}%, влажность +${Math.round(gained)}`); }
    if (Z.inc > 6 && Z.startHum < 85) { const r = Math.round(2 + cov * 6); gain(r, false); addXP(Math.round(2 + cov * 4)); track('spray'); p.mood = clamp(p.mood + 3 + cov * 4); toast(cov >= .85 ? `Идеально! Покрыто ${Math.round(cov * 100)}%, +${r} 🪙` : `Опрыскано ${Math.round(cov * 100)}% террариума, +${r} 🪙`, 'gold'); A.sfx('win'); }
    else if (Z.inc > 3) toast('Немного брызнули. Влажность ' + Math.round(p.hum) + '%'); else toast('Ничего не опрыскали');
    SS.busy = false; save(); render(); wander();
  };
  document.addEventListener('DOMContentLoaded', wire); if (document.readyState !== 'loading') wire();
  return Z;
})();

/* ====== НОВЫЕ ИГРЫ (с настоящими проигрышами), ИТОГ ИГРЫ, ЭНЦИКЛОПЕДИЯ ====== */
const NEWGAMES = {
  bird: ['Побег от птицы', '🐦', 'Прячься в раковину, когда птица пикирует. Три ошибки — поражение'],
  run: ['Лесная тропа', '🍃', 'Уворачивайся от камней и колючек, собирай листья. Три сердца'],
  quiz: ['Викторина', '🧠', 'Вопросы об улитках. Три ошибки — игра окончена']
};
const GBASE = { maze: 18, find: 16, dew: 18, puzzle: 20, memory: 16, race: 22, cozy: 14, bird: 24, run: 24, quiz: 20 };
const FACTS = [
  ['🐌', 'Зубов — тысячи', 'Язык улитки (радула) покрыт тысячами микроскопических зубчиков. У некоторых видов их более 25 000. Радула работает как тёрка и постоянно обновляется.'],
  ['👁️', 'Глаза на рожках', 'У садовой улитки глаза на кончиках длинных щупалец. Они различают свет и тень, но чётко не видят. Если щупальце потерять, оно отрастает.'],
  ['🏠', 'Раковина растёт вместе с ней', 'Раковина улитки — часть тела. Она растёт всю жизнь по спирали: мантия добавляет известковый материал по краю устья. Покинуть раковину улитка не может.'],
  ['🦷', 'Кальций — основа', 'Для раковины нужен кальций. В неволе улиткам дают сепию, яичную скорлупу или мел. Без кальция раковина становится тонкой и хрупкой.'],
  ['💧', 'Влага — это жизнь', 'Тело улитки на 80–90% состоит из воды. В сухой воздух она высыхает, поэтому держится во влажных местах и активна ночью и после дождя.'],
  ['😴', 'Спячка', 'В засуху или холод улитка закрывает устье плёнкой слизи — эпифрагмой — и засыпает. Виноградные улитки способны проспать несколько месяцев.'],
  ['🧪', 'Слизь', 'Слизь улитки — это сложный гель. Она защищает от ран, помогает скользить по острым поверхностям и оставляет след, по которому улитки находят друг друга.'],
  ['🔁', 'Раковина закручена вправо', 'Большинство улиток закручены вправо (по часовой стрелке). Левозакрученные встречаются примерно у одной из миллиона.'],
  ['❤️', 'Двойная роль', 'Большинство наземных улиток — гермафродиты: у каждой есть и мужские, и женские органы. Но для размножения всё равно нужны две особи.'],
  ['🏃', 'Скорость', 'Обычная садовая улитка ползёт примерно 1,3 мм в секунду, то есть около 4,7 м в час. Её нога движется волнами мышечных сокращений.'],
  ['🌙', 'Ночной образ жизни', 'Днём улитки прячутся от солнца в тени, а выходят вечером и ночью, когда воздух прохладнее и влажнее.'],
  ['🥒', 'Что есть', 'Улитки любят листья салата, огурец, кабачок, морковь и яблоко. Лимон, лук, чеснок и соль им вредны.'],
  ['🌡️', 'Температура', 'Комфортная температура для комнатных улиток — 22–26 °C, а влажность воздуха 70–90%. При жаре выше 30 °C они прячутся и засыпают.'],
  ['🧠', 'Мозг', 'У улитки около 20 000 нейронов (у человека около 86 миллиардов), но она способна запоминать запах еды и дорогу домой.'],
  ['📏', 'Рекордсмены', 'Самая крупная живущая наземная улитка — гигантская ахатина: раковина до 20 см, а вес до 500 г.'],
  ['🌈', 'Узор', 'Окраска раковины зависит от вида, питания и среды. Полосатость садовых улиток помогает прятаться от птиц среди травы и камней.'],
  ['🫁', 'Дыхание', 'Наземная улитка дышит через дыхальце — отверстие в мантии. Оно открывается и закрывается, как маленький клапан.'],
  ['🕰️', 'Долгожители', 'В неволе виноградные улитки живут до 10 лет и дольше. Дикие чаще живут 2–5 лет.'],
  ['🦔', 'Враги', 'Улиток едят птицы, ежи, жабы и жуки-красотелы. Спасаются они, прячась в раковину и закрывая вход.'],
  ['🧼', 'Чистота', 'Террариум нужно убирать: остатки еды плесневеют. Грибок для улитки опасен, а чистая подстилка — основа здоровья.']
];
const QUIZ = [
  ['Что у улитки находится на кончиках длинных щупалец?', ['Глаза', 'Уши', 'Ноздри', 'Зубы'], 0],
  ['Как называется «тёрка» с тысячами зубчиков у улитки?', ['Радула', 'Мантия', 'Эпифрагма', 'Нога'], 0],
  ['Из чего в основном состоит раковина?', ['Из кальция (извести)', 'Из железа', 'Из кремния', 'Из хитина'], 0],
  ['Чем улитка закрывает вход в раковину при спячке?', ['Эпифрагмой', 'Листом', 'Песком', 'Лапой'], 0],
  ['Что из этого улитке есть нельзя?', ['Лук', 'Огурец', 'Салат', 'Кабачок'], 0],
  ['Какая влажность воздуха комфортна для улиток?', ['70–90%', '10–20%', '30–40%', '100% и вода по колено'], 0],
  ['В какое время суток улитки обычно активны?', ['Вечером и ночью', 'В полдень на солнце', 'Только в мороз', 'Только в обед'], 0],
  ['Как называется отверстие, через которое дышит наземная улитка?', ['Дыхальце', 'Рот', 'Жабра', 'Трахея'], 0],
  ['Сколько лет могут жить виноградные улитки в неволе?', ['До 10 лет и больше', '2 недели', '1 месяц', 'Ровно год'], 0],
  ['Куда закручена раковина у большинства улиток?', ['Вправо', 'Влево', 'Вверх', 'Раковины нет'], 0],
  ['Какая из них самая крупная наземная улитка?', ['Гигантская ахатина', 'Садовая', 'Банановая', 'Кристальная'], 0],
  ['Зачем улиткам нужна слизь?', ['Скользить и защищаться', 'Чтобы плавать', 'Чтобы светиться', 'Чтобы петь'], 0],
  ['Что нужно добавлять улиткам для крепкой раковины?', ['Кальций', 'Сахар', 'Соль', 'Кофе'], 0],
  ['Кто из них ест улиток?', ['Ёж', 'Бабочка', 'Пчела', 'Божья коровка'], 0],
  ['Что такое мантия?', ['Складка кожи, строящая раковину', 'Вид еды', 'Щупальце', 'Орган слуха'], 0],
  ['Улитки — это...', ['Моллюски', 'Насекомые', 'Черви', 'Рыбы'], 0],
  ['Как ползёт улитка?', ['Волнами мышц ноги', 'Лапками', 'Прыжками', 'Реактивной струёй'], 0],
  ['Что делает улитка в сухую жару?', ['Прячется и закрывается', 'Танцует', 'Бегает быстрее', 'Улетает'], 0]
];
