'use strict';
/* ===================== Новый год: аксессуары, декор и домики =====================
   Всё это продаётся ТОЛЬКО в магазине ивента за ❄️ (в обычном магазине цен нет). */
const NYACCS = {   // ключ: [название, эмодзи, цена ❄️, слот, группа]
  ny_elf: ['Шапка эльфа', '🧝', 70, 'hat'], ny_antlers: ['Рога оленя', '🦌', 90, 'hat'], ny_snowcrown: ['Снежная корона', '👑', 140, 'hat'],
  ny_beanie: ['Вязаная шапка', '🧢', 60, 'hat'], ny_ushanka: ['Ушанка', '🪖', 80, 'hat'], ny_tinsel: ['Венок из мишуры', '🎄', 75, 'hat'],
  ny_scarf: ['Полосатый шарф', '🧣', 55, 'jew'], ny_candynl: ['Леденцовое ожерелье', '🍭', 50, 'jew'], ny_dotbow: ['Красный бант', '🎀', 45, 'jew'],
  ny_flakeP: ['Снежинка-кулон', '❄️', 65, 'jew'], ny_ballnl: ['Ёлочный шар на ленте', '🔴', 60, 'jew'], ny_ginger: ['Медаль-пряник', '🍪', 70, 'jew'],
  ny_snowcap: ['Снежная шапка на раковину', '🏔️', 85, 'shl'], ny_wreath: ['Венок на раковину', '🎍', 90, 'shl'], ny_topstar: ['Звезда-макушка', '🌟', 100, 'shl'],
  ny_giftsh: ['Подарочек на раковине', '🎁', 80, 'shl'], ny_icicles: ['Сосульки', '🧊', 75, 'shl'], ny_balls: ['Шарики на раковине', '🎊', 95, 'shl']
};
const NYDEC = {    // ключ: [название, эмодзи, цена ❄️, масштаб, группа магазина]
  ny_gingerhouse: ['Пряничный домик', '🏠', 220, 1.8, 'h'], ny_igloo: ['Иглу', '🛖', 180, 1.7, 'h'], ny_cabin: ['Зимняя избушка', '🏡', 260, 1.8, 'h'],
  ny_icecastle: ['Ледяной замок', '🏰', 320, 2, 'h'], ny_snowfort: ['Снежная крепость', '⛺', 150, 1.7, 'h'], ny_sleigh: ['Сани Деда Мороза', '🛷', 200, 1.6, 'h'],
  ny_fir: ['Ёлочка в снегу', '🌲', 60, 1.5, 'd'], ny_candycane: ['Леденец-столб', '🍭', 45, 1.3, 'd'], ny_sock: ['Рождественский носок', '🧦', 40, 1, 'd'],
  ny_penguin: ['Пингвинёнок', '🐧', 110, 1.2, 'd'], ny_reindeer: ['Олень', '🦌', 130, 1.5, 'd'], ny_lantern: ['Фонарик', '🏮', 55, 1.1, 'd'],
  ny_skates: ['Коньки', '⛸️', 50, 1, 'd'], ny_cocoa: ['Какао с маршмеллоу', '☕', 45, 1, 'd'], ny_mitten: ['Варежка', '🧤', 35, 1, 'd'],
  ny_bigflake: ['Большая снежинка', '❄️', 70, 1.3, 'd'], ny_cookie: ['Пряничный человечек', '🍪', 55, 1.1, 'd'], ny_icecube: ['Ледяной кристалл', '🧊', 65, 1.2, 'd'],
  ny_fireplace: ['Камин', '🔥', 140, 1.5, 'd'], ny_owl: ['Сова в шарфике', '🦉', 100, 1.2, 'd']
};

/* Эксклюзив: выпадает ТОЛЬКО с колеса фортуны, в магазине их нет */
const NYWHEEL = {
  ny_whg: ['Колпак Гринча', '🎩', 0, 'hat'], ny_whaurora: ['Северное сияние', '🌌', 0, 'shl'], ny_whglass: ['Снежные очки', '🥽', 0, 'jew'],
  ny_whheart: ['Сердце Гринча', '💚', 0, 'jew'], ny_whcloud: ['Снежная тучка', '☁️', 0, 'hat'], ny_whwings: ['Ледяные крылья', '🪽', 0, 'shl']
};
/* Ивентовые террариумы: [название, эмодзи, цена ❄️, основа сцены] */
const NYTERR = {
  ny_frost: ['Ледяной грот', '🧊', 220, 'cave'], ny_cozy: ['Уютная зима', '🕯️', 200, 'snow'],
  ny_night: ['Новогодняя ночь', '🌃', 260, 'night'], ny_pine: ['Зимний бор', '🌲', 180, 'snow']
};
const NYK = { coin: 6, round: 5 };    // коэффициенты цен: монеты = снежинки × 6, цены ❄️ подняты на 25%
(() => {
  Object.keys(NYWHEEL).forEach(k => { const a = NYWHEEL[k]; ACC[k] = [a[0], a[1], 0, a[3], a[3] === 'hat' ? 'Шляпки' : a[3] === 'jew' ? 'Украшения' : 'Декор раковины', 1] });
  Object.keys(NYTERR).forEach(k => { TERR[k] = [NYTERR[k][0], NYTERR[k][1], -1] });
  Object.keys(NYACCS).forEach(k => { const a = NYACCS[k]; ACC[k] = [a[0], a[1], 0, a[3], a[3] === 'hat' ? 'Шляпки' : a[3] === 'jew' ? 'Украшения' : 'Декор раковины', 1] });
  Object.keys(NYDEC).forEach(k => { const d = NYDEC[k]; DECOR[k] = [d[0], d[1], 0, 'Новый год', d[3]] });
  const shop = NY.SHOP; shop.forEach(it => { it.cat = { snail: 'Улитка', santa: 'Аксессуары', snowfl: 'Аксессуары', lights: 'Аксессуары', terr: 'Террариумы', coins: 'Прочее' }[it.id] || 'Декор и домики' });
  Object.keys(NYACCS).forEach(k => { const a = NYACCS[k]; shop.push({ id: k, ic: a[1], t: a[0], d: { hat: 'Шляпка для улитки', jew: 'Украшение на шею', shl: 'Украшение раковины' }[a[3]], pr: a[2], cat: 'Аксессуары', own: () => !!S.accs[k], buy: () => { S.accs[k] = 1 } }) });
  Object.keys(NYDEC).forEach(k => { const d = NYDEC[k]; shop.push({ id: k, ic: d[1], t: d[0], d: d[4] === 'h' ? 'Домик для террариума' : 'Декор для террариума', pr: d[2], cat: 'Декор и домики', own: () => !!S.decor[k], buy: () => { S.decor[k] = 1 } }) });
  Object.keys(NYTERR).forEach(k => { const t = NYTERR[k]; shop.push({ id: k, ic: t[1], t: 'Террариум «' + t[0] + '»', d: 'Новая карта-аквариум', pr: t[2], cat: 'Террариумы', own: () => S.terrs.includes(k), buy: () => { if (!S.terrs.includes(k)) S.terrs.push(k) } }) });
  const R5 = v => Math.round(v / 5) * 5;
  shop.forEach(it => { if (it.id === 'coins') { it.t = '150 монет'; it.pr = 60; it.buy = () => { gain(150, false) }; return } it.pr = it.id === 'snail' ? 1200 : R5(it.pr * 1.25); it.co = it.pr * NYK.coin });
  const ORD = ['Улитка', 'Аксессуары', 'Декор и домики', 'Террариумы', 'Прочее']; shop.sort((a, b) => ORD.indexOf(a.cat) - ORD.indexOf(b.cat));
})();

/* ---------- рисунки аксессуаров (в системе координат улитки: голова ~ (193,82), шея ~ (186,134), раковина ~ (106,104) r≈54) ---------- */
function NYACC(acc) {
  const o = {}, h = acc.hat, j = acc.jew, s = acc.shl;
  if (h === 'ny_elf') o.hat = `<path d="M172 84 Q178 48 214 40 Q206 60 216 82Z" fill="#2fa65a" stroke="#1b7a3c" stroke-width="2"/><path d="M172 84 L216 82" stroke="#e8283a" stroke-width="7"/><circle cx="214" cy="40" r="5" fill="#ffd93d"/><circle cx="188" cy="64" r="2.6" fill="#ffd93d"/>`;
  if (h === 'ny_antlers') o.hat = `<g stroke="#7a4a22" stroke-width="5" stroke-linecap="round" fill="none"><path d="M180 80 Q172 62 176 44 M176 56 Q166 54 164 46 M176 66 Q184 58 186 50"/><path d="M206 80 Q214 62 210 44 M210 56 Q220 54 222 46 M210 66 Q202 58 200 50"/></g><circle cx="193" cy="82" r="0" fill="#e8283a"/>`;
  if (h === 'ny_snowcrown') o.hat = `<path d="M172 82 L174 56 L184 70 L193 48 L202 70 L212 56 L214 82Z" fill="#cfeeff" stroke="#6bb8e8" stroke-width="2.4" stroke-linejoin="round"/><circle cx="193" cy="54" r="3.4" fill="#fff"/><path d="M174 80h38" stroke="#fff" stroke-width="3"/><circle cx="183" cy="74" r="2" fill="#7be0ff"/><circle cx="203" cy="74" r="2" fill="#7be0ff"/>`;
  if (h === 'ny_beanie') o.hat = `<path d="M174 84 Q176 52 194 52 Q212 52 214 84Z" fill="#3f7fd8"/><rect x="171" y="76" width="46" height="10" rx="5" fill="#fff"/><path d="M180 78v6M188 78v6M196 78v6M204 78v6" stroke="#cfe0ff" stroke-width="2"/><circle cx="194" cy="50" r="7" fill="#fff"/>`;
  if (h === 'ny_ushanka') o.hat = `<path d="M172 84 Q174 54 194 54 Q214 54 216 84Z" fill="#8a6a4a"/><rect x="172" y="76" width="44" height="9" rx="4" fill="#e8dcc8"/><path d="M172 80 Q164 96 172 108 Q180 100 178 84Z" fill="#8a6a4a" stroke="#6a4a2a" stroke-width="1.4"/><circle cx="194" cy="62" r="4" fill="#ffd93d"/>`;
  if (h === 'ny_tinsel') o.hat = `<path d="M168 82 Q193 62 218 82" fill="none" stroke="#e8283a" stroke-width="5" stroke-linecap="round"/><path d="M168 84 Q193 66 218 84" fill="none" stroke="#ffd93d" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/><circle cx="178" cy="76" r="4" fill="#4db8ff"/><circle cx="193" cy="70" r="4" fill="#ff7bd3"/><circle cx="208" cy="76" r="4" fill="#4de07a"/>`;
  if (j === 'ny_scarf') o.jew = `<path d="M156 126 Q186 144 216 126 L216 138 Q186 156 156 138Z" fill="#e8283a"/><path d="M168 134v10M180 138v10M192 138v10M204 134v10" stroke="#fff" stroke-width="4"/><path d="M200 140 L206 168 L194 168Z" fill="#e8283a" stroke="#8a1020" stroke-width="1.4"/><path d="M198 152h8M197 158h9" stroke="#fff" stroke-width="3"/>`;
  if (j === 'ny_candynl') o.jew = `<path d="M158 126 Q186 142 214 126" fill="none" stroke="#fff" stroke-width="2"/>` + [0, 1, 2, 3, 4].map(i => `<circle cx="${166 + i * 12}" cy="${132 + Math.sin(i / 4 * Math.PI) * 9}" r="5.4" fill="${i % 2 ? '#fff' : '#e8283a'}" stroke="#c4465e" stroke-width="1.4"/>`).join('');
  if (j === 'ny_dotbow') o.jew = `<path d="M186 134 l-17 -10 v20z M186 134 l17 -10 v20z" fill="#e8283a" stroke="#8a1020" stroke-width="1.6"/><circle cx="186" cy="134" r="4.6" fill="#b01428"/><circle cx="175" cy="134" r="1.8" fill="#fff"/><circle cx="197" cy="134" r="1.8" fill="#fff"/><circle cx="178" cy="139" r="1.5" fill="#fff"/>`;
  if (j === 'ny_flakeP') o.jew = `<path d="M158 124 Q186 138 214 124" fill="none" stroke="#9ab8e0" stroke-width="2"/><g stroke="#e8f6ff" stroke-width="3" stroke-linecap="round"><path d="M176 148h20M186 138v20M179 141l14 14M193 141l-14 14"/></g><circle cx="186" cy="148" r="3" fill="#7be0ff"/>`;
  if (j === 'ny_ballnl') o.jew = `<path d="M158 124 Q186 138 214 124" fill="none" stroke="#ffd93d" stroke-width="2.4"/><rect x="183" y="132" width="6" height="5" fill="#e6c25a"/><circle cx="186" cy="147" r="11" fill="#e8283a" stroke="#8a1020" stroke-width="1.6"/><ellipse cx="182" cy="142" rx="3.4" ry="2.4" fill="#fff" opacity=".7"/>`;
  if (j === 'ny_ginger') o.jew = `<path d="M176 122 L186 140 L196 122" fill="none" stroke="#e8283a" stroke-width="5"/><path d="M186 140 q-8 0 -8 7 q0 3 4 4 l-2 8 h12 l-2 -8 q4 -1 4 -4 q0 -7 -8 -7z" fill="#b5702f" stroke="#7a4a1a" stroke-width="1.4"/><circle cx="183" cy="145" r="1.2" fill="#fff"/><circle cx="189" cy="145" r="1.2" fill="#fff"/><path d="M182 150 q4 3 8 0" stroke="#fff" stroke-width="1.2" fill="none"/>`;
  if (s === 'ny_snowcap') o.shl = `<path d="M62 92 Q70 56 106 50 Q144 54 150 90 Q140 74 128 82 Q118 70 106 80 Q94 68 84 82 Q72 72 62 92Z" fill="#fff" stroke="#bcd4ee" stroke-width="2"/><circle cx="92" cy="66" r="3" fill="#e8f6ff"/>`;
  if (s === 'ny_wreath') o.shl = `<circle cx="106" cy="104" r="26" fill="none" stroke="#2f9b57" stroke-width="9"/><circle cx="106" cy="104" r="26" fill="none" stroke="#1b6b3a" stroke-width="3" stroke-dasharray="3 5"/>` + [[106, 78], [132, 104], [106, 130], [80, 104]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4.4" fill="${i % 2 ? '#ffd93d' : '#e8283a'}"/>`).join('') + `<path d="M98 130 l8 -6 8 6 -4 6h-8z" fill="#e8283a"/>`;
  if (s === 'ny_topstar') o.shl = `<path d="M106 28 l8 18 20 2 -15 13 5 20 -18 -11 -18 11 5 -20 -15 -13 20 -2z" fill="#ffd93d" stroke="#c99a00" stroke-width="2.2"/><circle cx="106" cy="46" r="14" fill="#ffe27a" opacity=".35"/>`;
  if (s === 'ny_giftsh') o.shl = `<rect x="88" y="62" width="36" height="30" fill="#e8283a" stroke="#8a1020" stroke-width="2"/><rect x="104" y="62" width="6" height="30" fill="#ffd93d"/><rect x="88" y="74" width="36" height="6" fill="#ffd93d"/><path d="M107 62 q-14 -16 -16 -4 q4 8 16 4 q12 4 16 -4 q-2 -12 -16 4z" fill="#ffd93d" stroke="#c99a00" stroke-width="1.4"/>`;
  if (s === 'ny_icicles') o.shl = [[66, 96, 18], [78, 78, 26], [92, 66, 20], [108, 60, 30], [124, 64, 22], [138, 74, 26], [148, 90, 16]].map(p => `<path d="M${p[0] - 5} ${p[1]} L${p[0]} ${p[1] + p[2]} L${p[0] + 5} ${p[1]}Z" fill="#cfeeff" stroke="#7bc8f0" stroke-width="1.4"/>`).join('');
  if (s === 'ny_balls') o.shl = [[70, 94, '#e8283a'], [82, 68, '#4db8ff'], [108, 54, '#ffd23d'], [134, 64, '#c77dff'], [148, 88, '#4de07a'], [112, 140, '#ff9a3c']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${p[2]}" stroke="#0004" stroke-width="1.4"/><ellipse cx="${p[0] - 3}" cy="${p[1] - 3}" rx="2.6" ry="1.8" fill="#fff" opacity=".7"/>`).join('');

  if (h === 'ny_whg') o.hat = `<path d="M172 84 Q172 56 196 54 Q214 54 222 72 Q208 66 200 76 Q196 84 186 86Z" fill="#b8202e" stroke="#7a0c1a" stroke-width="2"/><rect x="170" y="80" width="48" height="9" rx="4.5" fill="#e8ffd0"/><circle cx="224" cy="72" r="6" fill="#e8ffd0"/><path d="M180 70 l6 6 M190 64 l4 8" stroke="#7a0c1a" stroke-width="1.6"/>`;
  if (h === 'ny_whcloud') o.hat = `<g fill="#e8f2ff" stroke="#b6cde8" stroke-width="2"><circle cx="182" cy="56" r="11"/><circle cx="196" cy="48" r="14"/><circle cx="210" cy="56" r="11"/><rect x="182" y="52" width="28" height="15" stroke="none"/></g><path d="M186 70v8M194 70v12M202 70v8M210 70v10" stroke="#8fd0ff" stroke-width="2.4" stroke-linecap="round"/>`;
  if (j === 'ny_whglass') o.jew = `<circle cx="183" cy="102" r="11" fill="#9fe8ff88" stroke="#2a8ab8" stroke-width="2.6"/><circle cx="203" cy="102" r="11" fill="#9fe8ff88" stroke="#2a8ab8" stroke-width="2.6"/><path d="M194 101h-2" stroke="#2a8ab8" stroke-width="2.6"/><g stroke="#fff" stroke-width="1.6" stroke-linecap="round"><path d="M183 96v12M177 102h12M203 96v12M197 102h12"/></g>`;
  if (j === 'ny_whheart') o.jew = `<path d="M158 124 Q186 138 214 124" fill="none" stroke="#3a8a2a" stroke-width="2.6"/><path d="M186 166 C158 146 164 126 178 126 C184 126 186 132 186 134 C186 132 188 126 194 126 C208 126 214 146 186 166Z" fill="#53d63a" stroke="#2a7a1a" stroke-width="2"/><ellipse cx="177" cy="134" rx="5" ry="3" fill="#fff" opacity=".6"/>`;
  if (s === 'ny_whaurora') o.shl = `<path d="M60 100 Q74 40 100 56 T150 60" fill="none" stroke="#4dffb0" stroke-width="9" stroke-linecap="round" opacity=".6"/><path d="M64 112 Q90 62 116 80 T152 76" fill="none" stroke="#b07bff" stroke-width="8" stroke-linecap="round" opacity=".55"/><path d="M70 90 Q92 48 112 52" fill="none" stroke="#7be0ff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  if (s === 'ny_whwings') o.shl = `<g stroke="#8fc8f0" stroke-width="2"><path d="M76 84 Q38 30 24 60 Q28 74 46 74 Q34 84 44 98 Q60 100 70 92Z" fill="#e6f6ff"/><path d="M106 70 Q92 14 66 24 Q70 40 82 42 Q72 52 80 64Z" fill="#f4fbff"/></g><path d="M44 74 Q58 70 66 84M80 42 Q88 50 92 62" fill="none" stroke="#b6dcf8" stroke-width="1.4"/>`;
  return o;
}
