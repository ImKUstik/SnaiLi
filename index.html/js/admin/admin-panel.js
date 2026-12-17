/* Админ-панель. Загружается ТОЛЬКО после проверки, что вошёл админ-аккаунт (см. js/core/cloud-save.js).
   Пароля здесь нет — доступ даёт запись в Firestore: admins/<UID>. Настоящая защита — в firebase/firestore.rules. */
const adminCodesKey = 'snl_admin_codes';
const admCodesGet = () => { try { return JSON.parse(localStorage.getItem(adminCodesKey) || '[]'); } catch (e) { return []; } };
function admCodes(prefill) {
  const L = codeLists(), f = prefill || { t: 'S', i: 0, a: 1000 }, list = admCodesGet();
  const items = f.t === 'S' ? L.S.map((k, i) => `<option value="${i}" ${f.i == i ? 'selected' : ''}>${SP[k].n}${SP[k].limited ? ' 🔒' : ''}</option>`) : f.t === 'A' ? L.A.map((k, i) => `<option value="${i}" ${f.i == i ? 'selected' : ''}>${ACC[k][1]} ${ACC[k][0]}</option>`) : f.t === 'D' ? L.D.map((k, i) => `<option value="${i}" ${f.i == i ? 'selected' : ''}>${DECOR[k][1]} ${DECOR[k][0]}</option>`) : f.t === 'T' ? L.T.map((k, i) => `<option value="${i}" ${f.i == i ? 'selected' : ''}>${TERR[k][1]} ${TERR[k][0]}</option>`) : [];
  const needAmt = 'CELH'.includes(f.t);
  modal(`<h2>🎟️ Коды (админ)</h2><p class="sub">Создай одноразовый код: выбери награду. Код можно отправить игроку. Код создаётся на сервере и сработает один раз в мире.</p>
<div class="row" style="gap:6px;flex-wrap:wrap;justify-content:center"><select id="kt" style="padding:8px;border-radius:12px;border:3px solid #d9cfae;font-family:inherit">${Object.keys(CTYPES).map(k => `<option value="${k}" ${f.t === k ? 'selected' : ''}>${CTYPES[k]}</option>`).join('')}</select>
${needAmt ? `<input id="ka" type="number" min="1" max="1000000" value="${f.a}" style="padding:8px 10px;border-radius:12px;border:3px solid #d9cfae;width:130px;font-family:inherit">` : `<select id="ki" style="padding:8px;border-radius:12px;border:3px solid #d9cfae;font-family:inherit;max-width:230px">${items.join('')}</select>`}
<button class="btn" id="kmk">✨ Создать код</button></div><div class="row" style="justify-content:center;margin-top:6px"><input id="kkey" type="password" placeholder="Секретный ключ базы" value="${dbKeyGet()}" autocomplete="off" style="padding:8px 10px;border-radius:12px;border:3px solid #d9cfae;width:240px;font-family:inherit"></div><p class="sub" id="kout" style="text-align:center;min-height:30px"></p>
<p class="sub" style="text-align:center">${CODE_DB ? '🌐 Онлайн-проверка включена: код сработает один раз на всех устройствах.' : '⚠️ База не подключена: коды не работают.'}</p><div class="hd">Созданные коды (${list.length})</div><div id="klist">${list.length ? list.slice().reverse().map((c, n) => `<div class="adr" style="grid-template-columns:1fr auto auto auto"><span><b style="letter-spacing:.06em">${c.code}</b><br><small>${c.desc}</small></span><span data-st="${c.code.replace(/-/g, '')}">${isUsed(c.code.replace(/-/g, '')) ? '✅ использован' : '🟡 свободен'}</span><button class="btn ghost sm" data-cp="${c.code}">Копировать</button><button class="btn ghost sm" data-cd="${c.code}">✕</button></div>`).join('') : '<p class="sub">Пока нет кодов.</p>'}</div>
<details style="margin-top:8px"><summary class="sub" style="cursor:pointer">📥 Загрузить старые коды из файла</summary><textarea id="kold" rows="3" placeholder="Вставь коды из snail_codes.txt" style="width:100%;border-radius:12px;border:3px solid #d9cfae;font-family:inherit"></textarea><button class="btn ghost sm" id="kimp">Загрузить на сервер</button></details><div class="row" style="justify-content:center;margin-top:8px"><button class="btn ghost sm" id="kback">← В админ-панель</button></div>`);
  if (CODE_DB) $$('[data-st]').forEach(async s => { const u = await dbUsed(s.dataset.st); if (u === true) s.textContent = '✅ использован'; else if (u === false && !isUsed(s.dataset.st)) s.textContent = '🟡 свободен'; });
  $('#kt').onchange = () => admCodes({ t: $('#kt').value, i: 0, a: 1000 });
  $('#kback').onclick = admPanel;
  $('#kmk').onclick = async () => { const key = ($('#kkey').value || '').trim(); if (!CODE_DB) { $('#kout').textContent = 'Сначала подключи базу (CODE_DB)'; return; } if (!key) { $('#kout').textContent = 'Введи секретный ключ базы'; return; } try { sessionStorage.setItem('snl_dbkey', key); } catch (e) { } const t = $('#kt').value, idx = $('#ki') ? +$('#ki').value : 0, amt = $('#ka') ? clamp(Math.floor(+$('#ka').value || 0), 1, 1000000) : 1; const id = newId(), code = fmtId(id); $('#kout').textContent = 'Создаю…'; const st = await dbPut(id, payOf(t, idx, amt), key); if (st !== 'ok') { A.sfx('bad'); $('#kout').textContent = st === 'denied' ? 'Ключ не подошёл ❌ (' + (window.__dbErr || '') + ') — проверь ключ в Rules' : 'Нет связи с базой 📡 (' + (window.__dbErr || '?') + ')'; return; } const desc = CTYPES[t] + ': ' + (needAmt ? amt : codeName(t, idx)); const l = admCodesGet(); l.push({ code, desc, ts: Date.now() }); try { localStorage.setItem(adminCodesKey, JSON.stringify(l)); } catch (e) { } A.sfx('sparkle'); admCodes({ t, i: idx, a: amt }); setTimeout(() => { const o = $('#kout'); if (o) o.innerHTML = `Новый код: <b style="font-size:20px;letter-spacing:.08em;user-select:all">${code}</b>`; try { navigator.clipboard.writeText(code).then(() => toast('Код скопирован 📋')).catch(() => { }); } catch (e) { } }, 30); };
  $('#kimp').onclick = async () => { const key = ($('#kkey').value || '').trim(); if (!CODE_DB || !key) { $('#kout').textContent = 'Нужны база и ключ'; return; } const cs = ($('#kold').value.match(/[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}/gi) || []); let ok = 0, bad = 0; $('#kout').textContent = 'Загружаю…'; for (const raw of cs) { const o = legacyParse(raw); if (!o) { bad++; continue; } const L = codeLists(), t = o.t, k = L[t] ? L[t][o.idx] : ''; if (L[t] && !k) { bad++; continue; } const st = await dbPut(o.id, t + '.' + (k || '') + '.' + (L[t] ? 1 : o.amt), key); if (st === 'ok') ok++; else if (st === 'denied') { bad++; } else bad++; } $('#kout').textContent = `Загружено: ${ok}, не удалось/уже есть: ${bad}`; };
  $$('[data-cp]').forEach(b => b.onclick = () => { try { navigator.clipboard.writeText(b.dataset.cp).then(() => toast('Скопировано 📋')).catch(() => { }); } catch (e) { } });
  $$('[data-cd]').forEach(b => b.onclick = () => { const l = admCodesGet().filter(c => c.code !== b.dataset.cd); try { localStorage.setItem(adminCodesKey, JSON.stringify(l)); } catch (e) { } admCodes(f); });
}


function admPanel() {
  const p = P(), stats = [['hp', '❤️ Здоровье'], ['hunger', '🍽️ Сытость'], ['mood', '😊 Настроение'], ['energy', '⚡ Энергия'], ['hum', '💧 Влажность'], ['clean', '🧼 Чистота']];
  modal(`<h2>⚙️ Админ-панель</h2>
<div class="hd">🪙 Деньги и ресурсы</div>
<div class="pill" style="font-size:16px">Монет: <b id="amc">${S.coins}</b> · Уровень ${S.lvl}</div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0">${[100, 1000, 10000, 100000, 1000000].map(n => `<button class="btn ghost sm" data-ac="${n}">+${n.toLocaleString('ru')}</button>`).join('')}</div>
<div class="row" style="gap:6px;justify-content:center"><input id="acn" type="number" placeholder="Своя сумма" style="padding:8px 10px;border-radius:12px;border:3px solid #d9cfae;width:140px;font-family:inherit"><button class="btn sm" id="acs">Установить</button><button class="btn sm ${S.inf ? '' : 'ghost'}" id="ain">${S.inf ? '♾️ Бесконечные: ВКЛ' : '♾️ Бесконечные: ВЫКЛ'}</button></div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0"><button class="btn ghost sm" id="alp">Уровень +1</button><button class="btn ghost sm" id="al10">Уровень +10</button><button class="btn ghost sm" id="alr">🍃 +500 листьев</button><button class="btn ghost sm" id="aw">💦 Вода 100%</button></div>
<div class="hd">🐌 Характеристики улитки «${p.name}»</div>
${stats.map(s => `<label class="adr"><span>${s[1]}</span><input type="range" min="0" max="100" value="${Math.round(p[s[0]])}" data-as="${s[0]}"><b id="av_${s[0]}">${Math.round(p[s[0]])}</b></label>`).join('')}
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0"><button class="btn sm" id="amax">✨ Всё на максимум</button><button class="btn ghost sm" id="acure">💊 Вылечить</button><button class="btn ghost sm" id="awake">☀️ Разбудить</button><button class="btn ghost sm" id="afreeze">${p.noDecay ? '🧊 Без убыли: ВКЛ' : '🧊 Без убыли: ВЫКЛ'}</button></div>
<div class="row" style="gap:6px;justify-content:center"><input id="anm" value="${p.name}" maxlength="16" style="padding:8px 10px;border-radius:12px;border:3px solid #d9cfae;width:160px;font-family:inherit"><button class="btn ghost sm" id="anb">Переименовать</button></div>
<div class="row" style="gap:6px;justify-content:center;margin:8px 0"><select id="atr" style="padding:8px;border-radius:12px;border:3px solid #d9cfae;font-family:inherit">${Object.keys(TR).map(k => `<option value="${k}" ${p.trait === k ? 'selected' : ''}>${TR[k].n || k}</option>`).join('')}</select><button class="btn ghost sm" id="atb">Сменить характер</button></div>
<div class="hd">📢 Объявления для всех игроков</div>
<input id="nwk" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" name="dbkey-x" placeholder="Секретный ключ базы" style="width:100%;margin:4px 0"><textarea id="nwt" rows="3" maxlength="400" placeholder="Текст объявления" style="width:100%"></textarea><div class="row" style="justify-content:center;margin:6px 0"><button class="btn sm" id="nwa">📢 Опубликовать</button></div><div id="nwl" class="list"></div>
<div class="hd">🐌 Выдать / забрать вид</div>
<div class="row" style="flex-wrap:wrap;gap:5px;justify-content:center">${SPK.map(k => `<button class="btn sm ${S.pets[k] ? '' : 'ghost'}" data-gs="${k}">${S.pets[k] ? '✓ ' : '+ '}${SP[k].n}</button>`).join('')}</div>
<div class="hd">🎁 Всё сразу</div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center"><button class="btn sm" id="akus">🌈 Kustik — вечная радужная</button><button class="btn ghost sm" id="asp">🐌 Открыть все виды</button><button class="btn ghost sm" id="ade">🪴 Весь декор</button><button class="btn ghost sm" id="ate">🏞️ Все террариумы</button><button class="btn ghost sm" id="aac">👑 Все аксессуары</button><button class="btn sm" id="acd">🎟️ Коды</button></div>
<div class="hd">👥 Игроки и награды</div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center"><button class="btn sm" id="apl">👥 Счётчик игроков</button><button class="btn ghost sm" id="adr">🎁 Сбросить ежедневную</button></div>
<div class="hd">🎄 Новый год — бета-тест</div>
<div class="sub" style="margin:0 0 6px;text-align:center">Ивент: 31 дек — 25 янв. Сейчас: <b>${NY.active() ? 'включён' : 'выключен'}</b> · «сейчас» в игре: <b>${NY.now().toLocaleString('ru-RU')}</b>${NY.st().sim ? ' <span class="pill">🧪 подмена даты</span>' : ' (настоящее время)'} · ❄️ ${NY.st().fl}</div>
<div class="sub" style="margin:0 0 6px;text-align:center">Подмена даты видна только тебе: часы, календарь, ёлка, салют, окошки и игры работают как в этот день. Время идёт дальше от выбранного момента.</div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center">${[['30 дек 12:00', '12-30T12:00:00'], ['31 дек 12:00', '12-31T12:00:00'], ['31 дек 23:59:45 (ждать полночь)', '12-31T23:59:45'], ['1 янв 12:00', '01-01T12:00:00'], ['15 янв', '01-15T12:00:00'], ['25 янв 23:59:45', '01-25T23:59:45'], ['27 янв (после)', '01-27T12:00:00']].map(x => `<button class="btn ghost sm" data-nysim="${x[1]}">${x[0]}</button>`).join('')}</div>
<div class="row" style="gap:6px;justify-content:center;margin-top:6px"><input type="datetime-local" id="nyDt" style="padding:8px;border:2px solid var(--line);border-radius:10px;font:inherit"><button class="btn sm" id="nyDtOk">Перейти</button><button class="btn rose sm" id="nySimOff">Настоящее время</button></div>
<div class="sub" style="margin:8px 0 4px;text-align:center">Проще: принудительно</div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center"><button class="btn sm" id="nyOn">Тест: включить</button><button class="btn ghost sm" id="nyOff">Тест: выключить</button><button class="btn ghost sm" id="nyAuto">По дате</button><button class="btn ghost sm" id="nyFwB">🎆 Салют</button><button class="btn ghost sm" id="nyCalB">Сброс календаря и снеговика</button><button class="btn ghost sm" id="ny50">+50 ❄️</button><button class="btn ghost sm" id="ny150">=1000 ❄️</button><button class="btn ghost sm" id="nyRst">Сброс</button><button class="btn rose sm" id="nySnail">🎅 Выдать улитку</button></div>
<div class="hd">🍃 Все улитки сразу</div>
<div class="row" style="justify-content:center"><button class="btn" id="aall">🍃 Накормить и обслужить всех (${Object.keys(S.pets).length})</button></div>
<p class="sub" style="text-align:center">Восполняет сытость, настроение, энергию, чистоту, влажность и здоровье всем улиткам из коллекции, снимает болезни и будит.</p>
<div class="hd">⏳ Часы возраста (для ${p.name})</div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center"><span class="pill">Возраст: <b id="ahv">${Math.floor((Date.now() - p.born) / 36e5)}</b> ч</span>${[1, 2, 4, 12, 24].map(h => `<button class="btn sm" data-ahr="${h}">+${h} ч</button>`).join('')}<button class="btn ghost sm" data-ahr="-1">−1 ч</button></div>
<p class="sub" style="text-align:center">Для Трюкача: 2 часа — быстрая, 4 часа — прыгает. Для других игроков можно выдать часы кодом (тип «Возраст»).</p>
<div class="hd">📅 День ежедневной награды</div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center"><span class="pill">Пройдено дней: <b id="ads">${(S.daily && S.daily.total) || 0}</b></span><button class="btn ghost sm" data-ads="-1">−1</button><button class="btn sm" data-ads="1">+1</button><button class="btn sm" data-ads="7">+7</button><button class="btn sm" data-ads="30">+30</button></div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center;margin-top:6px"><input id="adn" type="number" min="1" max="30" placeholder="День 1–30" style="width:110px;padding:8px;border-radius:12px;border:3px solid #d9cfae;font-family:inherit"><button class="btn sm" id="adgo">Поставить день</button><button class="btn sm" id="ad30">🐱 Сразу день 30 (Кото)</button></div>
<p class="sub" style="text-align:center">После выбора дня награда станет доступна сразу: открой «🎁 Ежедневная награда» и забери.</p>
<div class="hd">🍀 Удача</div>
<div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center"><span class="pill">🍀 Удача: <b id="alk">${luckLv()}</b> / 10</span><button class="btn ghost sm" id="lkm">−1</button><button class="btn sm" id="lkp">🍀 Повысить удачу +1</button><button class="btn ghost sm" id="lkx">Макс</button></div>
<p class="sub" style="text-align:center">Удача: шанс ×2 к награде и больше шанс выиграть ставку.</p>
<p class="sub" style="text-align:center">Изменения сохраняются сразу.</p>`);
  const setLuck = v => { S.luck = Math.max(0, Math.min(10, v)); save(); const e = $('#alk'); if (e) e.textContent = S.luck; A.sfx('coin'); };
  $('#lkp').onclick = () => setLuck(luckLv() + 1); $('#lkm').onclick = () => setLuck(luckLv() - 1); $('#lkx').onclick = () => setLuck(10);
  const N0 = () => new Date(), NYY = () => { const d = new Date(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear() };
  const nyDo = f => () => { f(); save(); render(); NY.refresh(); toast('Готово', 'gold'); admPanel(); };
  $('#nyOn').onclick = nyDo(() => { NY.st().force = 1 }); $('#nyOff').onclick = nyDo(() => { NY.st().force = -1 }); $('#nyAuto').onclick = nyDo(() => { NY.st().force = 0 });
  $$('[data-nysim]').forEach(x => x.onclick = () => { const n = N0().getFullYear(), m = x.dataset.nysim, yr = +m.slice(0, 2) === 12 ? NYY() : NYY() + 1; NY.setSim(new Date(yr + '-' + m)); toast('🧪 Дата подменена', 'gold'); admPanel(); });
  $('#nyDtOk').onclick = () => { const v = $('#nyDt').value; if (!v) return toast('Выбери дату', 'bad'); NY.setSim(new Date(v)); toast('🧪 Дата подменена', 'gold'); admPanel(); };
  $('#nySimOff').onclick = () => { NY.setSim(null); toast('Настоящее время', 'gold'); admPanel(); };
  $('#nyFwB').onclick = () => { try { NY.nyeDemo() } catch (e) { } }; $('#nyCalB').onclick = nyDo(() => { const z = NY.st(); z.cal = {}; z.smp = 0; z.smd = 0; z.nye = 0; z.gb = null });
  $('#ny50').onclick = nyDo(() => { NY.st().fl += 50 }); $('#ny150').onclick = nyDo(() => { NY.st().fl = 1000 }); $('#nyRst').onclick = nyDo(() => { const z = NY.st(); z.fl = 0; z.claimed = {}; z.gift = ''; z.login = ''; z.cap = { d: '', n: 0 } });
  $('#nySnail').onclick = nyDo(() => { S.unl = S.unl || {}; S.unl.newyear = 1; if (!S.pets.newyear) S.pets.newyear = newPet('newyear', pick(NAMES)) });
  $('#aall').onclick = () => { Object.values(S.pets).forEach(q => { q.hunger = 100; q.mood = 100; q.energy = 100; q.clean = 100; q.hum = 100; q.hp = 100; q.sick = null; q.sleep = false; q.last = Date.now(); }); save(); SS.sig = ''; SS.skey = ''; render(); A.sfx('win'); toast('🍃 Все улитки (' + Object.keys(S.pets).length + ') накормлены и обслужены ✨', 'gold'); };
  $$('[data-ahr]').forEach(x => x.onclick = () => { const h = +x.dataset.ahr, q = P(); q.born -= h * 36e5; save(); try { stuntCheck(); } catch (e) { } render(); const e = $('#ahv'); if (e) e.textContent = Math.max(0, Math.floor((Date.now() - q.born) / 36e5)); A.sfx('coin'); toast(`⏳ ${q.name}: ${h > 0 ? '+' : ''}${h} ч`); });
  const setDay = n => { const d = DAILY.st(); d.total = Math.max(0, n); d.last = ''; if (!d.streak) d.streak = 1; save(); const e = $('#ads'); if (e) e.textContent = d.total; A.sfx('coin'); };
  $$('[data-ads]').forEach(x => x.onclick = () => { setDay((DAILY.st().total || 0) + (+x.dataset.ads)); toast('📅 Дней пройдено: ' + DAILY.st().total + ' · награда доступна'); });
  $('#adgo').onclick = () => { const v = Math.floor(+$('#adn').value); if (!(v >= 1 && v <= 30)) { toast('Введи день от 1 до 30'); return; } setDay(v - 1); toast('📅 Следующая награда: день ' + v); };
  $('#ad30').onclick = () => { setDay(29); closeModal(); DAILY.panel(); };
  $('#apl').onclick = () => VIS.panel(); $('#adr').onclick = () => { S.daily = null; save(); const e = $('#ads'); if (e) e.textContent = 0; toast('Ежедневная награда сброшена'); };
  const upd = () => { render(); save(); const c = $('#amc'); if (c) c.textContent = S.coins.toLocaleString('ru'); };
  $$('[data-ac]').forEach(b => b.onclick = () => { S.coins += +b.dataset.ac; A.sfx('coin'); upd(); });
  $('#acs').onclick = () => { const v = +$('#acn').value; if (isFinite(v) && v >= 0) { S.coins = Math.floor(v); A.sfx('coin'); upd(); } };
  $('#ain').onclick = () => { S.inf = !S.inf; if (S.inf) { S.coins = 999999999; S.leaves = 99999; S.water = 100; } save(); admPanel(); };
  $('#alp').onclick = () => { S.lvl++; upd(); }; $('#al10').onclick = () => { S.lvl += 10; upd(); }; $('#alr').onclick = () => { S.leaves = (S.leaves || 0) + 500; upd(); }; $('#aw').onclick = () => { S.water = 100; upd(); };
  $$('[data-as]').forEach(r => r.oninput = () => { p[r.dataset.as] = +r.value; $('#av_' + r.dataset.as).textContent = r.value; if (p.sleep && r.dataset.as === 'energy') { } render(); save(); });
  $('#amax').onclick = () => { stats.forEach(s => p[s[0]] = s[0] === 'hum' ? 78 : 100); p.sick = null; upd(); admPanel(); };
  $('#acure').onclick = () => { p.sick = null; p.hp = Math.max(p.hp, 80); upd(); toast('Вылечена 💊'); };
  $('#awake').onclick = () => { p.sleep = false; p.auto = false; upd(); toast('Проснулась ☀️'); };
  $('#afreeze').onclick = () => { p.noDecay = !p.noDecay; save(); admPanel(); };
  $('#anb').onclick = () => { const v = $('#anm').value.trim(); if (v) { p.name = v; upd(); toast('Новое имя: ' + v); } };
  $('#atb').onclick = () => { p.trait = $('#atr').value; upd(); toast('Характер изменён'); };
  $('#akus').onclick = () => { if (!S.pets.kustik) { S.pets.kustik = newPet('kustik', 'Kustik'); } S.pets.kustik.noDecay = true; save(); switchPet('kustik'); toast('🌈 Kustik с тобой навсегда!'); };
  $('#asp').onclick = () => { SPK.forEach(k => { if (!S.pets[k]) S.pets[k] = newPet(k, pick(NAMES)); }); save(); upd(); toast('Все виды открыты 🐌'); admPanel(); };
  try { NEWS.adminInit(); } catch (e) { }
  $$('[data-gs]').forEach(b => b.onclick = () => { const k = b.dataset.gs; if (S.pets[k]) { if (Object.keys(S.pets).length < 2) return toast('Нельзя убрать последнюю улитку'); delete S.pets[k]; if (S.active === k) S.active = Object.keys(S.pets)[0]; } else { S.pets[k] = newPet(k, pick(NAMES)); if (k === 'stunt') { S.terrs = S.terrs || []; if (!S.terrs.includes('track')) S.terrs.push('track'); } } save(); try { render(); } catch (e) { } admPanel(); });
  $('#ade').onclick = () => { Object.keys(DECOR).forEach(k => S.decor[k] = 1); upd(); toast('Весь декор открыт'); };
  $('#ate').onclick = () => { Object.keys(TERR).forEach(k => { if (!S.terrs.includes(k)) S.terrs.push(k); }); upd(); toast('Все террариумы открыты'); };
  $('#acd').onclick = () => admCodes();
  $('#aac').onclick = () => { Object.keys(ACC).forEach(k => S.accs[k] = 1); upd(); toast('Все аксессуары открыты'); };
}
