'use strict';
/* ===================== Новогодний ивент ❄️ =====================
   Идёт сам по датам: с 31 декабря по 25 января (снежинки можно потратить ещё несколько дней после).
   До старта слева — новогодние часы с отрывным календарём и обратным отсчётом.
   Снежинки ❄️ — валюта ивента: даются за кормление, игры, победы, выполненные задания, вход и ежедневный подарок.
   Новогодняя улитка стоит 1200 ❄️ + 7200 🪙 (не лимитированная — покупается в ивентовом магазине). */
const NY = (() => {
  const N = {};
  const CAP = 25;                          // сколько снежинок в день можно набрать «делами» (кормление, игры…)
  const MON = ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'];
  const WD = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  const SHOP = [
    { id: 'snail', ic: '🐌', t: 'Новогодняя улитка', d: 'Светится гирляндой, зажигает ёлку, говорит «Хо-хо-хо» и приносит подарки.', pr: 1000, big: 1, own: () => !!S.pets.newyear, buy: () => { S.unl = S.unl || {}; S.unl.newyear = 1; if (!S.pets.newyear) S.pets.newyear = newPet('newyear', pick(NAMES)) } },
    { id: 'santa', ic: '🎅', t: 'Колпак Деда Мороза', pr: 80, own: () => !!S.accs.santa, buy: () => { S.accs.santa = 1 } },
    { id: 'snowfl', ic: '❄️', t: 'Снежинки на раковину', pr: 100, own: () => !!S.accs.snowfl, buy: () => { S.accs.snowfl = 1 } },
    { id: 'lights', ic: '✨', t: 'Огоньки на раковину', pr: 70, own: () => !!S.accs.lights, buy: () => { S.accs.lights = 1 } },
    { id: 'bell', ic: '🔔', t: 'Колокольчик (декор)', pr: 50, own: () => !!S.decor.nybell, buy: () => { S.decor.nybell = 1 } },
    { id: 'gift', ic: '🎁', t: 'Подарок (декор)', pr: 60, own: () => !!S.decor.nygift, buy: () => { S.decor.nygift = 1 } },
    { id: 'star', ic: '🌟', t: 'Звезда (декор)', pr: 90, own: () => !!S.decor.nystar, buy: () => { S.decor.nystar = 1 } },
    { id: 'snowman', ic: '⛄', t: 'Снеговик (декор)', pr: 120, own: () => !!S.decor.snowman, buy: () => { S.decor.snowman = 1 } },
    { id: 'terr', ic: '🏔️', t: 'Террариум «Снежная поляна»', pr: 300, own: () => S.terrs.includes('snow'), buy: () => { if (!S.terrs.includes('snow')) S.terrs.push('snow') } },
    { id: 'coins', ic: '🪙', t: '100 монет', pr: 40, rep: 1, buy: () => { gain(100, false) } }
  ];
  N.SHOP = SHOP;
  const pad = n => String(n).padStart(2, '0');
  const today = () => { const d = N.now(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) };
  N.today = () => today(); N.pad = pad; N.CAP = CAP;
  /* «Сейчас» — для админа можно подменить дату (бета-тест); у игроков всегда настоящее время */
  N.now = () => { try { const z = S && S.ny && S.ny.sim; if (z && window.SNL && SNL.isAdmin) return new Date(z.t + (Date.now() - z.at)) } catch (e) { } return new Date() };
  N.setSim = d => { const z = st(); z.sim = d ? { t: d.getTime(), at: Date.now() } : null; N.prev = null; save(); N.refresh() };
  const isAdm = () => !!(window.SNL && SNL.isAdmin);
  /* ----- даты ----- */
  const inEvent = d => { const m = d.getMonth(), x = d.getDate(); return (m === 11 && x >= 31) || (m === 0 && x <= 25) };
  const inGrace = d => { const m = d.getMonth(), x = d.getDate(); return (m === 0 && x > 25) || (m === 1 && x <= 1) };
  const inPre = d => d.getMonth() === 11 && d.getDate() < 31;
  N.season = () => { const d = N.now(); return d.getMonth() === 11 ? d.getFullYear() : d.getFullYear() - 1 };   // сезон = год, в декабре которого стартовал ивент
  const st = () => { const s = S.ny || (S.ny = { fl: 0, gift: '', login: '', cap: { d: '', n: 0 }, season: 0, force: 0 });
    if (s.claimed) delete s.claimed;
    const se = N.season(); if (inEvent(N.now()) && s.season !== se) { s.season = se; s.fl = 0; s.gift = ''; s.login = ''; s.cap = { d: '', n: 0 }; s.cal = {}; s.smp = 0; s.smd = 0 } return s };
  N.st = st;
  N.force = () => (isAdm() && S.ny && S.ny.force) || 0;           // только для админа: проверить ивент не дожидаясь даты
  N.active = () => { const f = N.force(); return f === 1 ? true : f === -1 ? false : inEvent(N.now()) };
  N.visible = () => N.active() || (inGrace(N.now()) && st().fl > 0);
  N.showClock = () => { const d = N.now(); return inPre(d) || inEvent(d) || N.force() === 1 };
  /* цель отсчёта: до Нового года, а после — до конца ивента (26 января 00:00) */
  N.target = () => { const n = N.now(), y = n.getFullYear(), ny = new Date(n.getMonth() === 11 ? y + 1 : y, 0, 1), end = new Date(n.getMonth() === 11 ? y + 1 : y, 0, 26);
    if (n < ny) return { t: ny, l: 'до Нового года' }; if (n < end) return { t: end, l: 'до конца ивента' }; return { t: end, l: 'ивент завершён' } };

  /* ----- снежинки ----- */
  N.add = (n, silent) => { st().fl += n; if (!silent) toast('+' + n + ' ❄️', 'gold'); try { save() } catch (e) { } N.refresh() };
  N.onTrack = (kind, n) => {
    if (!N.active() || !S) return; const w = { feed: 1, play: 1, win: 2, clean: 1, cure: 1, dew: 1, spray: 1, game: 1 }[kind]; if (!w) return;
    const s = st(), t = today(); if (s.cap.d !== t) s.cap = { d: t, n: 0 }; if (s.cap.n >= CAP) return;
    const gn = Math.min(w * (n || 1), CAP - s.cap.n); s.cap.n += gn; s.fl += gn; N.dirty = 1; N.refresh();
  };
  N.quest = (n) => { if (N.active()) { st().fl += n; toast('+' + n + ' ❄️ за задание', 'gold'); N.refresh() } };
  N.canGift = () => N.active() && st().gift !== today();
  N.claimGift = () => { if (!N.canGift()) return; const s = st(); s.gift = today(); s.fl += 10; try { A.sfx('coin') } catch (e) { } toast('Подарок под ёлкой: +10 ❄️', 'gold'); save(); N.refresh(); N.panel() };
  N.buy = id => { const it = SHOP.find(x => x.id === id), s = st(); if (!it || (it.own && it.own() && !it.rep)) return; if (s.fl < it.pr) { toast('Не хватает снежинок ❄️', 'bad'); try { A.sfx('bad') } catch (e) { } return }
    if (it.co && S.coins < it.co) { toast('Не хватает монет 🪙', 'bad'); try { A.sfx('bad') } catch (e) { } return }
    if (it.co && !spend(it.co)) return; s.fl -= it.pr; it.buy(); try { A.sfx('coin') } catch (e) { } toast('Куплено: ' + it.t + '!', 'gold'); save(); render(); N.refresh(); N.panel(); if (id === 'snail') setTimeout(() => N.movie(), 400) };

  /* Ролик при покупке новогодней улитки. Положи видео в ту же папку, где game.html (имя: novogodnyaya_istoriya.mp4). Нет файла — просто пропускается. */
  N.MOVIES = ['novogodnyaya_istoriya.mp4', 'novogodnyaya_istoriya_v3.mp4'];
  N.movie = (i = 0) => { if (i >= N.MOVIES.length || $('#nyMovie')) return; const o = document.createElement('div'); o.id = 'nyMovie';
    o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#050a19;display:none;align-items:center;justify-content:center';
    o.innerHTML = '<video playsinline autoplay style="max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain"></video><button style="position:absolute;top:14px;right:14px;padding:10px 16px;border:0;border-radius:12px;font:800 15px Nunito,Arial,sans-serif;background:rgba(255,255,255,.9);cursor:pointer">Пропустить ✕</button>';
    const v = o.querySelector('video'), done = () => { try { v.pause() } catch (e) { } o.remove() };
    v.onerror = () => { o.remove(); N.movie(i + 1) }; v.onloadeddata = () => { o.style.display = 'flex' }; v.onended = done; o.querySelector('button').onclick = done;
    v.src = N.MOVIES[i]; document.body.appendChild(o); const pr = v.play(); if (pr && pr.catch) pr.catch(() => { }) };


  N.tab = 'shop'; N.tabs = {};            // вкладки регистрируются из 27-newyear-extra.js
  N.shopHtml = () => { const s = st();
    const row = it => { const own = it.own && it.own() && !it.rep, can = s.fl >= it.pr && (!it.co || S.coins >= it.co);
      return `<div class="li ${own ? 'done' : ''}" style="${it.big ? 'border:2px solid #e8737f;background:linear-gradient(90deg,#fff4f4,#f1fff5)' : ''}"><div style="flex:1;min-width:0"><b>${it.ic} ${it.t}</b>${it.d ? `<div class="sub" style="margin:2px 0 0">${it.d}</div>` : ''}</div>${own ? '<span class="pill">✓ есть</span>' : `<button class="btn sm ${can ? '' : 'ghost'}" data-nyb="${it.id}">${it.pr} ❄️${it.co ? ' + ' + it.co + ' 🪙' : ''}</button>`}</div>` };
    return `<p class="sub" style="margin:8px 2px">Снежинки дают: кормление и игры (до ${CAP} в день), победы в мини-играх, <b>каждое выполненное задание (+5)</b>, бонус за все задания (+10), вход каждый день (+3), подарок под ёлкой (+10), календарь подарков и новогодние игры.</p>${[...new Set(SHOP.map(i => i.cat || 'Прочее'))].map(c => `<div class="hd">🛍️ ${c}</div><div class="list">${SHOP.filter(i => (i.cat || 'Прочее') === c).map(row).join('')}</div>`).join('')}` };
  N.panel = (tab) => {
    if (typeof tab === 'string') N.tab = tab; if (!N.tabs[N.tab] && N.tab !== 'shop') N.tab = 'shop';
    const s = st(), act = N.active(), T = N.target(), left = Math.max(0, Math.ceil((T.t - N.now()) / 864e5));
    const names = [['shop', '🛍️ Магазин']].concat(Object.keys(N.tabs).map(k => [k, N.tabs[k].title]));
    const body = N.tab === 'shop' ? N.shopHtml() : N.tabs[N.tab].html();
    modal(`<h2>🎄 Новогодний ивент</h2>
 <p class="sub">${act ? (T.l === 'ивент завершён' ? '' : 'Осталось дней ' + T.l.replace('до ', 'до ') + ': <b>' + left + '</b>.') : 'Ивент закончился — можно потратить оставшиеся снежинки.'} Новогодняя улитка стоит <b>1200 ❄️ + 7200 🪙</b>.</p>
 <div class="li" style="justify-content:space-between"><div><b>❄️ Твои снежинки: <span style="font-size:20px">${s.fl}</span></b><div class="sub" style="margin:0">За дела сегодня: ${s.cap.d === today() ? s.cap.n : 0} / ${CAP}</div></div>${N.canGift() ? '<button class="btn rose sm" id="nyg">🎁 Подарок +10</button>' : act ? '<span class="pill">🎁 завтра новый</span>' : ''}</div>
 <div class="tabs" id="nyTabs">${names.map(n => `<button class="tab ${n[0] === N.tab ? 'on' : ''}" data-nyt="${n[0]}">${n[1]}</button>`).join('')}${N.musicBtn ? N.musicBtn() : ''}</div>
 <div id="nyBody">${body}</div>`);
    if ($('#nyMus')) $('#nyMus').onclick = () => { N.toggleMusic(); N.panel() };
    $$('[data-nyt]').forEach(b => b.onclick = () => N.panel(b.dataset.nyt));
    $$('[data-nyb]').forEach(b => b.onclick = () => N.buy(b.dataset.nyb)); if ($('#nyg')) $('#nyg').onclick = N.claimGift;
    if (N.tab !== 'shop' && N.tabs[N.tab].bind) N.tabs[N.tab].bind();
  };

  /* ----- кнопка, часы-календарь, снегопад ----- */
  let clock = null, lastLeaf = '';
  const leafHtml = d => `<div class="mon">${MON[d.getMonth()]}</div><div class="day">${d.getDate()}</div><div class="wd">${WD[d.getDay()]}</div>`;
  N.clockEl = () => clock;
  function clockMake() {
    clock = document.createElement('div'); clock.id = 'nyClock'; clock.className = 'nyclock';
    clock.innerHTML = '<div class="nycal"><i class="rg"></i><i class="rg r2"></i><div class="leaf" id="nyLeaf"></div></div><div class="nywatch"><div class="face"><div class="lbl" id="nyLbl"></div><div class="big"><b id="nyD">0</b> <span>дн</span></div><div class="hms" id="nyHMS"></div></div></div>';
    clock.onclick = () => { if (N.visible()) N.panel() };
    const host = document.getElementById('statsL'); if (host) host.prepend(clock);
  }
  N.tickClock = () => {
    const show = N.showClock(); if (!show) { if (clock) { clock.remove(); clock = null } return }
    if (!clock) clockMake(); else if (!clock.isConnected) { const h = document.getElementById('statsL'); if (h) h.prepend(clock) }
    const now = N.now(), T = N.target(), ms = Math.max(0, T.t - now), d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), sc = Math.floor(ms % 6e4 / 1e3);
    document.getElementById('nyD').textContent = d; document.getElementById('nyHMS').textContent = pad(h) + ':' + pad(m) + ':' + pad(sc); document.getElementById('nyLbl').textContent = T.l;
    /* листок календаря: новый день — старый отрывается и падает */
    const k = today(), lf = document.getElementById('nyLeaf'); if (lastLeaf !== k) {
      let prev = ''; try { prev = localStorage.getItem('snl_nyleaf') || '' } catch (e) { }
      if (lastLeaf === '') { lastLeaf = prev || k } 
      if (lastLeaf !== k) { const old = lf.cloneNode(true); old.id = ''; old.classList.add('tear'); lf.parentNode.appendChild(old); setTimeout(() => old.remove(), 1700) }
      lf.innerHTML = leafHtml(now); lastLeaf = k; try { localStorage.setItem('snl_nyleaf', k) } catch (e) { }
      if (lf.dataset.i !== '1') { lf.dataset.i = '1' }
    }
    if (!lf.innerHTML) lf.innerHTML = leafHtml(now);
  };
  N.refresh = () => {
    if (!S) return; const on = N.visible(), act = N.active(); document.body.classList.toggle('ny', act);
    let b = document.getElementById('btnNY');
    if (!on) { if (b) b.remove() } else {
      if (!b) { b = document.createElement('button'); b.className = 'ibtn'; b.id = 'btnNY'; b.setAttribute('aria-label', 'Новогодний ивент'); b.innerHTML = '🎄<i class="nydot"></i>'; b.onclick = N.panel; const ref = document.getElementById('btnSound'); ref.parentNode.insertBefore(b, ref) }
      b.classList.toggle('nyhot', N.canGift()) }
    try { if (typeof NYS !== 'undefined') { NYS.set(act); NYS.boost = act && P().sp === 'newyear' } } catch (e) { console.warn(e) }
    N.tickClock(); if (N.dirty) { N.dirty = 0; try { save() } catch (e) { } }
  };
  let cv, cx, fl = [], raf = 0, W = 0, H = 0;
  const snowOn = () => N.active() && !document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const snowLoop = () => { raf = 0; if (!snowOn()) { if (cv) cx.clearRect(0, 0, W, H); return }
    cx.clearRect(0, 0, W, H); cx.fillStyle = 'rgba(255,255,255,.9)';
    fl.forEach(f => { f.y += f.v; f.x += Math.sin((f.y + f.p) / 38) * .35; if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W } cx.globalAlpha = f.a; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 7); cx.fill() }); cx.globalAlpha = 1;
    raf = requestAnimationFrame(snowLoop) };
  const snowStart = () => { if (!N.active()) { if (cv) cx.clearRect(0, 0, W, H); return }
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'nySnow'; document.body.appendChild(cv); cx = cv.getContext('2d');
      const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight }; rs(); addEventListener('resize', rs);
      fl = Array.from({ length: innerWidth < 600 ? 30 : 55 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.2, v: .35 + Math.random() * .9, p: Math.random() * 99, a: .45 + Math.random() * .5 })) }
    if (!raf) raf = requestAnimationFrame(snowLoop) };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) snowStart() });

  N.init = () => { if (!S) return; const s = st(); if (N.active() && s.login !== today()) { s.login = today(); s.fl += 3; setTimeout(() => toast('Новогодний вход: +3 ❄️', 'gold'), 1500); save() } N.refresh(); snowStart() };
  setInterval(() => { if (S) { N.tickClock() } }, 1000);
  setInterval(() => { if (S) { N.refresh(); snowStart() } }, 20000);
  const _track = track; track = function (kind, n) { const r = _track.apply(this, arguments); try { N.onTrack(kind, n) } catch (e) { } return r };
  let tries = 0; const wait = setInterval(() => { if (typeof S !== 'undefined' && S && S.pets) { clearInterval(wait); N.init() } else if (++tries > 300) clearInterval(wait) }, 500);
  return N;
})();
