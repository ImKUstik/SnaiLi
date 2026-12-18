/* ====== ОДНОРАЗОВЫЕ КОДЫ ====== */
const CODE_SECRET = 'snl~kustik~2026', CB = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', CTYPES = { S: 'Вид улитки', A: 'Аксессуар', C: 'Монеты', D: 'Декор', T: 'Террариум', E: 'Листья', L: 'Уровни', H: 'Возраст улитки (часы)' };
const b32 = (n, len) => { let s = ''; for (let i = 0; i < len; i++) { s = CB[n % 32] + s; n = Math.floor(n / 32); } return s; }, unb32 = s => [...s].reduce((a, c) => a * 32 + CB.indexOf(c), 0);
const chk = str => { let h = 2166136261; for (const c of CODE_SECRET + str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return b32(h & 32767, 3); };
function codeLists() { return { S: Object.keys(SP).filter(k => k !== 'kustik' && k !== 'newyear' && k !== 'grinch'), A: Object.keys(ACC).filter(k => !/^ny_/.test(k)), D: Object.keys(DECOR).filter(k => !/^ny/.test(k) && k !== 'snowman'), T: Object.keys(TERR).filter(k => !/^ny/.test(k)) }; }
function codeName(t, i) { const L = codeLists(); if (t === 'S') return SP[L.S[i]]?.n; if (t === 'A') return ACC[L.A[i]]?.[0]; if (t === 'D') return DECOR[L.D[i]]?.[0]; if (t === 'T') return TERR[L.T[i]]?.[0]; return ''; }
function newId() { const u = new Uint8Array(15); (crypto || window.crypto).getRandomValues(u); const c = [...u].map(x => CB[x % 32]).join(''); return c; }
const fmtId = c => c.replace(/(.{5})(.{5})(.{5})/, '$1-$2-$3');
function parseCode(raw) { const c = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length !== 15 || [...c].some(x => CB.indexOf(x) < 0)) return null; return { id: c }; }
function legacyParse(raw) { const c = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length !== 15) return null; if ([...c].some(x => CB.indexOf(x) < 0)) return null; const body = c.slice(0, 12); if (chk(body) !== c.slice(12)) return null; const t = c[0]; if (!CTYPES[t]) return null; return { id: c, t, idx: unb32(c.slice(1, 3)), amt: unb32(c.slice(3, 7)) }; }
/* КОДЫ ХРАНЯТСЯ НА СЕРВЕРЕ (Firebase). Вставь сюда адрес базы, например 'https://мой-проект-default-rtdb.firebaseio.com'. Пусто = коды не работают. */
const CODE_DB = 'https://ttestik-4e4f4-default-rtdb.firebaseio.com';
const dbU = p => CODE_DB.replace(/\/$/, '') + '/' + p + '.json';
/* игрок: получить награду кода (только по точному коду; список кодов прочитать нельзя) */
async function dbGetPayload(id) { try { const r = await fetch(dbU('codes/' + id + '/p')); if (!r.ok) return 'err'; const j = await r.json(); return typeof j === 'string' ? j : null; } catch (e) { return 'err'; } }
async function dbClaim(id) { try { const r = await fetch(dbU('used/' + id), { method: 'PUT', headers: { 'if-match': 'null_etag', 'content-type': 'application/json' }, body: JSON.stringify({ t: Date.now() }) }); if (r.ok) return 'ok'; if (r.status === 412 || r.status === 401 || r.status === 403) return 'used'; return 'err'; } catch (e) { return 'err'; } }
async function dbUsed(id) { if (!CODE_DB) return null; try { const r = await fetch(dbU('used/' + id)); if (!r.ok) return null; return (await r.json()) !== null; } catch (e) { return null; } }
/* админ: создать код на сервере, нужен секретный ключ из правил базы (в файле игры его НЕТ) */
const dbKeyGet = () => { try { return sessionStorage.getItem('snl_dbkey') || ''; } catch (e) { return ''; } };
async function dbPut(id, p, key) { try { const r = await fetch(dbU('codes/' + id), { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ p, k: key }) }); if (r.ok) return 'ok'; window.__dbErr = 'HTTP ' + r.status; if (r.status === 401 || r.status === 403 || r.status === 412) return 'denied'; return 'err'; } catch (e) { window.__dbErr = 'сеть: ' + (e && e.message || e); return 'err'; } }
function payOf(t, idx, amt) { const L = codeLists(); if ('SADT'.includes(t)) return t + '.' + L[t][idx] + '.1'; return t + '..' + amt; }
function payParse(p) { const [t, k, a] = String(p).split('.'); if (!CTYPES[t]) return null; const L = codeLists(); if ('SADT'.includes(t) && !L[t].includes(k)) return null; return { t, k, amt: +a || 1 }; }
const usedKey = 'snl_used_codes';
const usedGet = () => { try { return JSON.parse(localStorage.getItem(usedKey) || '[]'); } catch (e) { return []; } };
const usedAdd = id => { try { const u = usedGet(); u.push(id); localStorage.setItem(usedKey, JSON.stringify(u)); } catch (e) { } if (S) { S.usedCodes = S.usedCodes || []; S.usedCodes.push(id); } };
const isUsed = id => usedGet().includes(id) || (S && (S.usedCodes || []).includes(id));
function codeReward(c) {
  const L = codeLists(); S.unl = S.unl || {};
  if (c.t === 'S') { const k = c.k; if (!k) return null; S.unl[k] = 1; if (!S.pets[k]) { S.pets[k] = newPet(k, pick(NAMES)); } return `Новая улитка: ${SP[k].n}! Она уже в коллекции 🐌`; }
  if (c.t === 'A') { const k = c.k; if (!k) return null; S.accs[k] = 1; return `Аксессуар: ${ACC[k][1]} ${ACC[k][0]}`; }
  if (c.t === 'D') { const k = c.k; if (!k) return null; S.decor[k] = 1; return `Декор: ${DECOR[k][1]} ${DECOR[k][0]}`; }
  if (c.t === 'T') { const k = c.k; if (!k) return null; if (!S.terrs.includes(k)) S.terrs.push(k); return `Террариум: ${TERR[k][1]} ${TERR[k][0]}`; }
  if (c.t === 'C') { S.coins += c.amt; return `+${c.amt} 🪙 монет`; }
  if (c.t === 'E') { S.leaves = (S.leaves || 0) + c.amt; return `+${c.amt} 🍃 листьев`; }
  if (c.t === 'L') { S.lvl += c.amt; return `+${c.amt} уровней`; }
  if (c.t === 'H') { const h = Math.min(c.amt, 24 * 365); const p = P(); p.born -= h * 36e5; save(); try { render(); stuntCheck(); } catch (e) { } return `⏩ ${p.name} стала старше на ${h} ч! ⏳`; }
  return null;
}
function codePanel() {
  modal(`<h2>🎟️ Ввести код</h2><p class="sub">Секретный одноразовый код даёт подарок: улитку, аксессуар, монеты и не только. Каждый код работает один раз.</p><div class="row" style="justify-content:center;gap:8px"><input id="cin" placeholder="XXXXX-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" style="padding:12px 14px;border-radius:14px;border:3px solid #d9cfae;font-size:18px;width:260px;font-family:inherit;letter-spacing:.08em;text-transform:uppercase"><button class="btn" id="cgo">Применить</button></div><p class="sub" id="cmsg" style="text-align:center;min-height:22px"></p>`);
  let busy = false; const go = async () => { if (busy) return; const m = $('#cmsg'), c = parseCode($('#cin').value); if (!c) { A.sfx('bad'); m.textContent = 'Код не подходит 🔒'; return; } if (isUsed(c.id)) { A.sfx('bad'); m.textContent = 'Этот код уже использован ❌'; return; } if (!CODE_DB) { A.sfx('bad'); m.textContent = 'Коды временно недоступны 🔧'; return; } busy = true; m.textContent = 'Проверяю код…'; const pl = await dbGetPayload(c.id); if (pl === 'err') { busy = false; A.sfx('bad'); m.textContent = 'Нет связи с проверкой кодов. Попробуй ещё раз 📡'; return; } const rw = pl && payParse(pl); if (!rw) { busy = false; A.sfx('bad'); m.textContent = 'Код не подходит 🔒'; return; } const st = await dbClaim(c.id); busy = false; if (st === 'used') { usedAdd(c.id); A.sfx('bad'); m.textContent = 'Этот код уже использован ❌'; return; } if (st === 'err') { A.sfx('bad'); m.textContent = 'Нет связи с проверкой кодов. Попробуй ещё раз 📡'; return; } c.t = rw.t; c.k = rw.k; c.amt = rw.amt; const r = codeReward(c); if (!r) { A.sfx('bad'); m.textContent = 'Код не подходит 🔒'; return; } usedAdd(c.id); A.sfx('win'); try { checkAch(); } catch (e) { } render(); save(); m.innerHTML = `<b style="color:#2a8a4a">Готово! ${r}</b>`; toast('🎁 ' + r, 'gold'); $('#cin').value = ''; };
  $('#cgo').onclick = go; $('#cin').onkeydown = e => { if (e.key === 'Enter') go(); };
}
/* ====== АДМИН-ПАНЕЛЬ И УЛИТКА KUSTIK ====== */
const KUSTIK = {
  n: 'Kustik', latin: 'Helix arcus aeternus', d: 'Единственная в мире вечная радужная улитка. Светится, переливается и никогда не болеет. Принадлежит только своему хозяину.',
  love: ['strawberry', 'watermelon', 'mango', 'sweetpot', 'kiwi', 'petals', 'grapes', 'cucumber', 'apple', 'pumpkin', 'mint', 'clover'], ok: ['carrot', 'lettuce', 'pear', 'banana', 'corn', 'broccoli', 'zucchini'], bad: [],
  rate: 1, hum: 70, fav: 'puzzle', col: { body: '#ffe3f1', belly: '#fff2f8', s1: '#ffd0e8', s2: '#ff7aa8', t: 'rainbow' }, tr: ['playful'], wt: 77, sz: 1.2, climb: .9, rar: 'legend', life: 999
};
/* вечные характеристики и бесконечные деньги */
setInterval(() => {
  try {
    if (typeof S === 'undefined' || !S || !S.pets) return; const p = P(); if (!p) return;
    if (S.inf) { if (S.coins < 9e8) S.coins = 999999999; if ((S.leaves || 0) < 9e4) S.leaves = 99999; S.water = 100; }
    if (p.sp === 'kustik' || p.noDecay) { p.hp = 100; p.hunger = Math.max(p.hunger, 95); p.mood = Math.max(p.mood, 95); p.energy = Math.max(p.energy, 95); p.clean = Math.max(p.clean, 92); p.sick = null; if (p.hum < 55 || p.hum > 88) p.hum = 72; if (p.sleep && p.sp === 'kustik') { p.sleep = false; p.auto = false; } }
    const b = document.getElementById('snailbox'); if (b) b.dataset.sp = p.sp;
  } catch (e) { }
}, 700);

/* ====== ЕЖЕДНЕВНЫЕ НАГРАДЫ, СЧЁТЧИК ИГРОКОВ, ДЕНЬ И НОЧЬ ====== */
const dkLocal = (off) => { const d = new Date(); d.setDate(d.getDate() - (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const DAILY = (function () {
  const D = {}, MAPS = { 7: 'sakura', 14: 'beach', 21: 'snow', 28: 'cave' }, ACCD = { 4: 2, 10: 5, 17: 8, 24: 11 };
  const accKey = n => { const ks = Object.keys(ACC).filter(k => !/^ny_/.test(k) && !['wreath','dstar','candy','ribbon','halo','gems','wings','crown'].includes(k)).sort((a, b) => ACC[a][2] - ACC[b][2]); return ks[ACCD[n] % ks.length]; };
  D.MAPS = MAPS;
  D.st = () => (S.daily = S.daily || { last: '', streak: 0, total: 0 });
  D.avail = () => !!S && D.st().last !== dkLocal();
  D.doneEff = () => { const d = D.st(); return d.last === dkLocal() ? (d.total ? ((d.total - 1) % 30) + 1 : 0) : d.total % 30; };
  D.loopOf = () => { const d = D.st(); return d.last === dkLocal() ? Math.floor(Math.max(0, d.total - 1) / 30) : Math.floor(d.total / 30); };
  D.reward = (n, loop) => { const k = 1 + loop * .5, own = loop > 0 || (MAPS[n] && S.terrs.includes(MAPS[n])); let c = Math.round((40 + n * 12) * k), l = n === 30 ? 3 : n % 3 === 0 ? 1 : 0, lv = n % 5 === 0 ? 30 : 0, t = MAPS[n] && !own ? MAPS[n] : null; if (MAPS[n] && !t) c += 300; if (n === 30) c += 500; const a = ACCD[n] !== undefined ? accKey(n) : null, sp = n === 30 && loop === 0 && !S.pets.cat ? 'cat' : null; if (a && S.accs[a]) c += Math.round(ACC[a][2] * .5); return { c, l, lv, t, a: a && !S.accs[a] ? a : null, sp }; };
  D.label = r => [r.sp ? `🐱 ${SP[r.sp].n}` : '', r.a ? `${ACC[r.a][1]} ${ACC[r.a][0]}` : '', r.t ? `${TERR[r.t][1]} Карта «${TERR[r.t][0]}»` : '', `+${r.c} 🪙`, r.l ? `+${r.l} ур.` : '', r.lv ? `+${r.lv} 🍃` : ''].filter(Boolean).join(' · ');
  D.claim = () => {
    if (!D.avail()) return null; const d = D.st(), streak = d.last === dkLocal(1) ? d.streak + 1 : 1; d.streak = streak; d.last = dkLocal(); d.total++;
    const n = ((d.total - 1) % 30) + 1, loop = Math.floor((d.total - 1) / 30), r = D.reward(n, loop), bonus = Math.min(streak, 10) * 5;
    S.coins += r.c + bonus; if (r.l) S.lvl += r.l; if (r.lv) S.leaves = (S.leaves || 0) + r.lv;
    if (r.a) { S.accs[r.a] = 1; } if (r.sp && !S.pets[r.sp]) { S.pets[r.sp] = newPet(r.sp, pick(NAMES)); } if (r.t) { if (!S.terrs.includes(r.t)) S.terrs.push(r.t); S.terr = r.t; SS.skey = ''; }
    try { checkAch(); } catch (e) { } save(); render(); return { n, r, bonus, streak };
  };
  D.panel = () => {
    const d = D.st(), av = D.avail(), done = D.doneEff(), loop = D.loopOf(), next = av ? done + 1 : 0, cells = [];
    for (let n = 1; n <= 30; n++) { const r = D.reward(n, loop), st = n <= done ? 'ok' : n === next ? 'now' : 'wait', ic = r.sp ? '🐱' : r.t ? TERR[r.t][1] : r.a ? ACC[r.a][1] : r.l ? '⭐' : '🪙'; cells.push(`<div class="dcell ${st} ${MAPS[n] || r.sp || r.a ? 'map' : ''}"><i>${n}</i><b>${ic}</b><small>${r.sp ? 'улитка' : r.t ? 'карта' : r.a ? 'вещь' : '+' + r.c}</small>${st === 'ok' ? '<u>✓</u>' : ''}</div>`); }
    const nm = Object.keys(MAPS).map(Number).find(x => x > done && loop === 0), mapHint = loop === 0 && nm ? `Следующая карта: ${TERR[MAPS[nm]][1]} «${TERR[MAPS[nm]][0]}» — на ${nm}-й день` : loop > 0 ? 'Все карты уже открыты! Награды стали больше ✨' : '';
    const tomorrow = () => { const t = new Date(); t.setHours(24, 0, 0, 0); const m = Math.max(0, t - Date.now()), h = Math.floor(m / 36e5), mm = Math.floor(m % 36e5 / 6e4); return `${h} ч ${mm} мин`; };
    modal(`<h2>🎁 Ежедневная награда</h2><p class="sub">Заходи каждый день: монеты, уровни, листья, карты-террариумы, аксессуары, а на 30-й день — особая Кото-улитка! Серия подряд даёт бонус монет.</p><div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap"><span class="pill">🔥 Серия: ${d.streak || 0} дн.</span><span class="pill">📅 Всего дней: ${d.total || 0}</span></div><div class="dgrid">${cells.join('')}</div><p class="sub" style="text-align:center">${mapHint}</p><div class="row" style="justify-content:center">${av ? `<button class="btn" id="dgo">🎁 Забрать: ${D.label(D.reward(next, loop))}</button>` : `<button class="btn ghost" disabled>Следующая награда через ${tomorrow()}</button>`}</div>`);
    const b = $('#dgo'); if (b) b.onclick = () => { const x = D.claim(); if (!x) return; A.sfx('win'); toast('🎁 ' + D.label(x.r) + (x.bonus ? ` · серия +${x.bonus} 🪙` : ''), 'gold'); D.panel(); if (x.r.sp) setTimeout(() => toast('🐱 В коллекции новая улитка: Кото-улитка!', 'gold'), 700); if (x.r.t) setTimeout(() => toast(`🗺️ Новая карта: ${TERR[x.r.t][1]} ${TERR[x.r.t][0]}!`, 'gold'), 700); };
  };
  D.auto = () => { if (D.avail()) { if (!D.shown) { D.shown = 1; D.panel(); } } };
  return D;
})();

/* ---- счётчик игроков (через Firebase, если подключён) ---- */
const VIS = (function () {
  const V = {}, u = (p, q) => CODE_DB.replace(/\/$/, '') + '/' + p + '.json' + (q || '');
  const vid = () => { try { let v = localStorage.getItem('snl_vid'); if (!v) { v = newId(); localStorage.setItem('snl_vid', v); } return v; } catch (e) { return null; } };
  const put = async (p) => { try { const r = await fetch(u(p), { method: 'PUT', headers: { 'if-match': 'null_etag', 'content-type': 'application/json' }, body: '1' }); return r.ok || r.status === 412 ? 'ok' : 'no'; } catch (e) { return 'no'; } };
  V.ping = async () => { if (!CODE_DB) return; const id = vid(), day = dkLocal(); if (!id) return; let last = ''; try { last = localStorage.getItem('snl_vday') || ''; } catch (e) { } if (last === day) return; const a = await put('visitors/' + id), b = await put('days/' + day + '/' + id); if (a === 'ok' && b === 'ok') { try { localStorage.setItem('snl_vday', day); } catch (e) { } } };
  const cnt = async (p) => { try { const r = await fetch(u(p, '?shallow=true')); if (!r.ok) return null; const j = await r.json(); return j ? Object.keys(j) : []; } catch (e) { return null; } };
  V.stats = async () => { const all = await cnt('visitors'); if (all === null) return null; const days = []; for (let i = 6; i >= 0; i--) { const k = dkLocal(i), l = await cnt('days/' + k); days.push([k, l ? l.length : 0]); } return { total: all.length, today: days[6][1], days }; };
  V.panel = async () => {
    modal(`<h2>👥 Игроки</h2><p class="sub" id="vmsg">Загружаю…</p><div id="vbody"></div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn ghost sm" id="vback">← В админ-панель</button></div>`); $('#vback').onclick = admPanel;
    if (!CODE_DB) { $('#vmsg').textContent = 'База не подключена.'; return; }
    const s = await V.stats(); if (!$('#vmsg')) return; if (!s) { $('#vmsg').innerHTML = 'Не удалось прочитать счётчик. Обнови правила Firebase из файла <b>firebase_rules.txt</b> (там добавлены разделы visitors и days).'; return; }
    const mx = Math.max(1, ...s.days.map(x => x[1])); $('#vmsg').innerHTML = `Всего разных игроков: <b style="font-size:22px">${s.total}</b> · Сегодня: <b style="font-size:22px">${s.today}</b>`;
    $('#vbody').innerHTML = s.days.map(x => `<div class="adr" style="grid-template-columns:90px 1fr 36px"><span>${x[0].slice(5)}</span><span style="background:#e8dcb0;border-radius:8px;height:14px;display:block"><i style="display:block;height:100%;border-radius:8px;background:#7cc47f;width:${x[1] / mx * 100}%"></i></span><b>${x[1]}</b></div>`).join('') + '<p class="sub">Один игрок = одно устройство/браузер. Если человек очистит данные сайта, он посчитается заново.</p>';
  };
  return V;
})();

/* ---- день и ночь ---- */
const DN = (function () {
  const N = {}, MODES = [['Авто (по часам)', '🕒', null, null], ['День', '☀️', 'day', 13], ['Вечер', '🌇', 'evening', 19], ['Ночь', '🌙', 'night', 0]];
  let mi = 0; try { mi = +localStorage.getItem('snl_tod') || 0; } catch (e) { }
  const K = [[0, [10, 20, 70, .42]], [5, [25, 30, 90, .36]], [6.5, [255, 165, 110, .2]], [8, [255, 225, 170, .06]], [12, [255, 255, 255, 0]], [16.5, [255, 240, 200, .05]], [18.5, [255, 150, 90, .2]], [20.5, [70, 40, 120, .28]], [24, [10, 20, 70, .42]]];
  const BR = [[0, .45], [5, .5], [7, .92], [9, 1], [17, 1], [19, .8], [21, .52], [24, .45]];
  const lerp = (T, h, f) => { for (let i = 1; i < T.length; i++) if (h <= T[i][0]) { const a = T[i - 1], b = T[i], t = (h - a[0]) / (b[0] - a[0] || 1); return f(a[1], b[1], t); } return T[T.length - 1][1]; };
  N.hour = () => { const m = MODES[mi]; if (m[3] !== null) return m[3]; const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
  N.apply = () => { window.__tf = MODES[mi][2]; window.__hf = MODES[mi][3]; };
  N.tint = () => {
    const h = N.hour(), c = lerp(K, h, (a, b, t) => a.map((x, i) => x + (b[i] - x) * t)), br = lerp(BR, h, (a, b, t) => a + (b - a) * t);
    const terr = document.getElementById('terr'); if (terr) { let e = document.getElementById('dnTint'); if (!e) { e = document.createElement('div'); e.id = 'dnTint'; terr.appendChild(e); } e.style.background = `rgba(${c.slice(0, 3).map(Math.round).join(',')},${c[3].toFixed(3)})`; }
    ['pageBg', 'pageFx'].forEach(i => { const bg = document.getElementById(i); if (bg) bg.style.filter = `brightness(${br.toFixed(2)}) saturate(${(.7 + br * .3).toFixed(2)})`; });
    document.documentElement.dataset.tod = (typeof todOf === 'function') ? todOf(h) : '';
  };
  N.isNight = () => { try { return todOf(N.hour()) === 'night'; } catch (e) { return false; } };
  N.cycle = () => { mi = (mi + 1) % MODES.length; try { localStorage.setItem('snl_tod', mi); } catch (e) { } N.apply(); if (typeof SS !== 'undefined') SS.skey = ''; render(); N.tint(); toast(`${MODES[mi][1]} Время суток: ${MODES[mi][0]}`); A.sfx('tap'); };
  N.shoot = () => { const terr = document.getElementById('terr'); if (!terr || !N.isNight() || document.hidden) return; const e = document.createElement('div'); e.className = 'shoot'; e.style.left = (30 + Math.random() * 60) + '%'; e.style.top = (4 + Math.random() * 22) + '%'; terr.appendChild(e); setTimeout(() => e.remove(), 1400); };
  N.apply();
  setInterval(() => { if (typeof S !== 'undefined' && S) N.tint(); }, 15000);
  setInterval(() => { if (typeof S !== 'undefined' && S && window.__hf == null) { SS.skey = ''; render(); } }, 300000);
  setInterval(() => { if (Math.random() < .45) N.shoot(); }, 7000);
  addEventListener('click', e => { const t = e.target.closest && e.target.closest('#dayInfo'); if (t) N.cycle(); });
  return N;
})();

/* ====== УЛИТКА-ТРЮКАЧ: чем старше, тем круче. 2 ч — двигатель, 4 ч — шлем и ×3 монет ====== */
const STUNT_H = 36e5;
const stuntHours = p => (Date.now() - p.born) / STUNT_H;
function stuntStage(p) { if (!p || p.sp !== 'stunt') return 0; const h = stuntHours(p); return h >= 4 ? 2 : h >= 2 ? 1 : 0; }
const STUNT_MUL = [4, 4, 4];
/* множитель монет: Трюкач ×1 → ×2 (2 ч) → ×3 (4 ч) */
function coinMul() { try { if (typeof hasS === 'function' && !hasS()) return 1; const p = P(); return p && p.sp === 'stunt' ? STUNT_MUL[stuntStage(p)] : 1; } catch (e) { return 1; } }
/* удача: шанс удвоить заработок, плюс бонус к ставке */
const luckLv = () => Math.max(0, Math.min(10, (typeof S !== 'undefined' && S && S.luck) || 0));
function luckMul() { const L = luckLv(); if (L > 0 && Math.random() < L * .06) { try { setTimeout(() => toast('🍀 Повезло! Награда ×2'), 50); } catch (e) { } return 2; } return 1; }
/* скорость передвижения */
function spdMul() { try { const p = P(); if (!p || p.sp !== 'stunt') return 1; return [1.2, 4, 5.5][stuntStage(p)]; } catch (e) { return 1; } }

