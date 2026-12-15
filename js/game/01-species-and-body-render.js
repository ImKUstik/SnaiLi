/* ====== НОВЫЕ ВИДЫ, ВЕС, РЕДКОСТЬ ====== */
const BADF = ['onion', 'garlic', 'chips', 'candy', 'lemon', 'pineapple'];
const NEWSP = {
  tiger: { n: 'Тигровая ахатина', latin: 'Achatina tigerina', d: 'Крупная и полосатая. Любит сочные овощи, едва переносит сухость.', love: ['pumpkin', 'carrot', 'cucumber', 'zucchini', 'corn'], ok: ['lettuce', 'apple', 'pepper', 'broccoli', 'sprouts'], bad: BADF, rate: 1.35, hum: 50, fav: 'run', unlock: { lvl: 4, coins: 650 }, col: { body: '#d9b98a', belly: '#f0dcc0', s1: '#e0a85a', s2: '#3a2412', t: 'tiger' }, tr: ['playful', 'curious', 'picky'], wt: 260, sz: 1.15, climb: .6, rar: 'rare', life: 8 },
  sakura: { n: 'Сакура', latin: 'Helix sakurae', d: 'Нежно-розовая улитка. Любит цветы, клубнику и арбуз. Ранима, быстро грустит без внимания.', love: ['petals', 'strawberry', 'watermelon', 'sweetpot'], ok: ['apple', 'pear', 'cucumber', 'dandelion', 'grapes'], bad: ['carrot', ...BADF], rate: 1, hum: 55, fav: 'memory', unlock: { lvl: 5, coins: 900 }, col: { body: '#f6dbe6', belly: '#fff0f6', s1: '#ffd0e0', s2: '#f08ab0', t: 'sakura' }, tr: ['calm', 'picky', 'sleepy'], wt: 20, sz: .95, climb: 1, rar: 'rare', life: 6 },
  jade: { n: 'Нефритовая улитка', latin: 'Jadeus verdis', d: 'Зелёный камень в виде улитки. Обожает мяту, клевер и киви, прекрасно лазает по стеклу.', love: ['mint', 'clover', 'kiwi', 'broccoli', 'lettuce'], ok: ['cucumber', 'zucchini', 'apple', 'pear', 'sprouts'], bad: BADF, rate: .95, hum: 60, fav: 'find', unlock: { lvl: 6, coins: 1100 }, col: { body: '#bfe3c8', belly: '#e2f6e6', s1: '#8fe0a8', s2: '#2d8a5c', t: 'jade' }, tr: ['calm', 'curious', 'playful'], wt: 28, sz: .95, climb: 1, rar: 'rare', life: 9 },
  amber: { n: 'Янтарная улитка', latin: 'Helix succinea', d: 'Тёплая, как закат. Сладкоежка: манго, батат и тыква. Её раковина светится изнутри.', love: ['mango', 'sweetpot', 'pumpkin', 'corn', 'banana'], ok: ['carrot', 'apple', 'pear', 'strawberry'], bad: BADF, rate: 1.1, hum: 55, fav: 'dew', unlock: { lvl: 6, coins: 1200 }, col: { body: '#f0cf90', belly: '#fbe8bd', s1: '#ffc860', s2: '#c76a14', t: 'amber' }, tr: ['playful', 'calm', 'picky'], wt: 60, sz: 1.05, climb: .9, rar: 'epic', life: 9 },
  obsidian: { n: 'Обсидиановая улитка', latin: 'Achatina obsidiana', d: 'Чёрная, как вулканическое стекло. Тяжёлая и медлительная, не любит жару и яркий свет.', love: ['mushroom', 'broccoli', 'sweetpot', 'zucchini', 'grapes'], ok: ['carrot', 'cucumber', 'apple', 'lettuce'], bad: ['mango', ...BADF], rate: 1.5, hum: 60, fav: 'maze', unlock: { lvl: 9, coins: 2500 }, col: { body: '#9a97a6', belly: '#c6c3d0', s1: '#58566a', s2: '#16151f', t: 'obsidian' }, tr: ['sleepy', 'calm', 'picky'], wt: 350, sz: 1.25, climb: .45, rar: 'epic', life: 12 },
  giant: { n: 'Гигантская ахатина', latin: 'Achatina achatina', d: 'Настоящий исполин. Раковина до 20 см, вес до полукилограмма. Ест очень много и ползает по стеклу только понизу.', love: ['pumpkin', 'corn', 'broccoli', 'carrot', 'zucchini', 'pepper', 'cucumber'], ok: ['lettuce', 'apple', 'banana', 'mushroom', 'sprouts'], bad: BADF, rate: 1.9, hum: 55, fav: 'race', unlock: { lvl: 7, coins: 1800 }, col: { body: '#c9a679', belly: '#e8d3b0', s1: '#b17a3c', s2: '#4a2a14', t: 'giant' }, tr: ['playful', 'curious', 'picky'], wt: 480, sz: 1.4, climb: .35, rar: 'epic', life: 10 },
  ghost: { n: 'Призрачная улитка', latin: 'Spectrum helix', d: 'Полупрозрачная и светящаяся в темноте. Открывается за 9 достижений. Любит грибы, грушу и огурец.', love: ['mushroom', 'pear', 'cucumber', 'petals'], ok: ['lettuce', 'apple', 'mint', 'watermelon'], bad: ['tomato', ...BADF], rate: .85, hum: 75, fav: 'memory', unlock: { ach: 9, lvl: 6 }, col: { body: '#eef3fa', belly: '#fbfdff', s1: '#e3ecf9', s2: '#a7b9d6', t: 'ghost' }, tr: ['calm', 'sleepy', 'picky'], wt: 15, sz: 1, climb: 1, rar: 'legend', life: 15 },
  galaxy: { n: 'Звёздная улитка', latin: 'Stellaria cosmica', d: 'Раковина, в которой видна ночная галактика. Открывается за 12 достижений и ценные монеты. Любит виноград, киви и арбуз.', love: ['grapes', 'kiwi', 'watermelon', 'mushroom', 'strawberry'], ok: ['apple', 'pear', 'cucumber', 'mint'], bad: ['carrot', ...BADF], rate: 1, hum: 65, fav: 'puzzle', unlock: { ach: 12, lvl: 8, coins: 3000 }, col: { body: '#6d62a8', belly: '#a89fd8', s1: '#5a4fb0', s2: '#14103a', t: 'galaxy' }, tr: ['curious', 'calm', 'playful'], wt: 90, sz: 1.1, climb: 1, rar: 'legend', life: 20 },
  lava: { n: 'Магмовая улитка', latin: 'Pyrohelix magma', d: 'Самая редкая и тяжёлая. Раковина раскалена изнутри. Нужны 14 достижений, высокий уровень и большие деньги.', love: ['pepper', 'mango', 'sweetpot', 'corn', 'pumpkin'], ok: ['carrot', 'banana', 'apple', 'strawberry'], bad: ['mint', 'watermelon', ...BADF], rate: 1.7, hum: 50, fav: 'race', unlock: { ach: 14, lvl: 10, coins: 5000 }, col: { body: '#6a3a2a', belly: '#a8644a', s1: '#ff8a2a', s2: '#7a1208', t: 'lava' }, tr: ['playful', 'picky', 'curious'], wt: 420, sz: 1.3, climb: .5, rar: 'legend', life: 25 }
};
function SPEXT() {
  const ex = { garden: [30, 1, 1, 'common', 'Cornu aspersum', 6], achatina: [220, 1.2, .6, 'common', 'Achatina fulica', 8], grape: [35, 1, 1, 'common', 'Helix pomatia', 10], banana: [12, .9, 1, 'common', 'Helix citrina', 5], rainbow: [25, .95, 1, 'rare', 'Iris helix', 7], crystal: [18, .95, 1, 'rare', 'Crystallus helix', 8], golden: [40, 1.05, 1, 'epic', 'Aurea helix', 12] };
  for (const k in ex) Object.assign(SP[k], { wt: ex[k][0], sz: ex[k][1], climb: ex[k][2], rar: ex[k][3], latin: ex[k][4], life: ex[k][5] });
}
const RARITY = { common: ['Обычная', '#8aa88a'], rare: ['Редкая', '#4a9fe0'], epic: ['Эпическая', '#a35fd6'], legend: ['Легендарная', '#f0a020'] };
const RAR = k => { const r = RARITY[SP[k].rar || 'common']; return `<span class="pill" style="background:${r[1]};color:#fff">${k === 'golden' ? '★ ' : ''}${r[0]}</span> <span class="pill">⚖️ ${SP[k].wt} г</span>${SP[k].limited ? ' <span class="pill" style="background:#222;color:#ffd24d">🔒 Лимит</span>' : ''}`; };
const wtOf = p => { const sp = SP[p.sp], age = (Date.now() - p.born) / 864e5; const g = Math.round(sp.wt * (.2 + .8 * Math.min(1, age / 12)) * (.92 + p.hunger / 100 * .16)); return g; };
function canUnlock(k) { const u = SP[k].unlock; if (!u) return true; if (u.reward) return false; if (u.limited) return !!(S.adm || (S.unl && S.unl[k])); return (!u.ach || achCount() >= u.ach) && (!u.lvl || S.lvl >= u.lvl) && (!u.coins || S.coins >= u.coins) && (!u.need || !!S.pets[u.need]); }
function reqText(k) { const u = SP[k].unlock; if (!u) return ''; if (u.reward) return '🎁 только за награду: 30-й день ежедневных наград'; if (u.limited) return 'лимитированный вид: только по одноразовому коду 🎟️'; const a = []; if (u.ach) a.push(`достижений: ${u.ach} (сейчас ${achCount()})`); if (u.lvl) a.push('уровень ' + u.lvl); if (u.coins) a.push('🪙 ' + u.coins); if (u.need) a.push('🐌 ' + SP[u.need].n + ' в коллекции'); return 'Нужно: ' + a.join(', '); }

(function(){
/* =====================================================================
   SNAIL ENGINE — процедурная улитка: раковина рендерится попиксельно
   (логарифмическая спираль + освещение), тело анимируется на canvas.
   ===================================================================== */
const TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function h2(x, y) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function vn(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = h2(xi, yi), b = h2(xi + 1, yi), c = h2(xi, yi + 1), d = h2(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function fbm(x, y) { return vn(x, y) * .55 + vn(x * 2.1, y * 2.1) * .28 + vn(x * 4.3, y * 4.3) * .17; }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- типы раковин ---------- */
const SHELL_TYPES = {
  burgundy: { W: 3.3, turns: 3.3, Dd: .55, T: 1.5, sx: 1, sz: 1.02, flare: .16, roll: .7, yaw: 1.1, pitch: -.2, c1: [240, 220, 178], c2: [198, 152, 94], band: [112, 66, 32], bands: [.15, .6, 1.05, 1.5], bw: .12, ba: .5, lip: [246, 234, 210], gloss: 1 },
  grove: { W: 3.2, turns: 3.2, Dd: .56, T: 1.3, sx: 1, sz: 1.02, flare: .16, roll: .65, yaw: 1.0, pitch: -.18, c1: [252, 230, 124], c2: [226, 178, 62], band: [58, 30, 14], bands: [.1, .5, .9, 1.3, 1.75], bw: .15, ba: .95, lip: [250, 240, 205], gloss: 1.1 },
  choco: { W: 3.4, turns: 3.3, Dd: .52, T: 1.6, sx: 1, sz: 1.02, flare: .16, roll: .75, yaw: 1.1, pitch: -.22, c1: [176, 118, 66], c2: [112, 66, 32], band: [58, 32, 16], bands: [.4, 1.1], bw: .22, ba: .35, lip: [224, 202, 162], gloss: 1.2 }
};
const SKINS = {
  burgundy: { top: [92, 76, 54], mid: [150, 132, 100], bot: [182, 166, 130], tent: [92, 78, 56], tentTip: [60, 50, 36], collar: [212, 176, 116] },
  grove: { top: [122, 112, 86], mid: [178, 166, 132], bot: [196, 184, 148], tent: [100, 90, 66], tentTip: [66, 58, 42], collar: [226, 198, 130] },
  choco: { top: [80, 68, 52], mid: [120, 104, 82], bot: [150, 136, 108], tent: [66, 56, 42], tentTip: [46, 38, 30], collar: [172, 138, 92] }
};

/* ---------- текстура кожи (ячейки Вороного) ---------- */
let SKIN_TILES = null;
function vnp(x, y, px, py) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const w = (a, b) => h2(((a % px) + px) % px, ((b % py) + py) % py);
  const a = w(xi, yi), b = w(xi + 1, yi), c = w(xi, yi + 1), d = w(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function skinTiles() {
  if (SKIN_TILES) return SKIN_TILES;
  const w = 256, h = 128, mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const dk = mk(), lt = mk(), gd = dk.getContext('2d'), gl = lt.getContext('2d');
  const id1 = gd.createImageData(w, h), id2 = gl.createImageData(w, h);
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
    const u = px / w, v = py / h;
    const n = vnp(u * 3, v * 14, 3, 14) * .55 + vnp(u * 6, v * 30, 6, 30) * .3 + vnp(u * 12, v * 60, 12, 60) * .15;
    const m = vnp(u * 16 + 3.3, v * 40 + 1.7, 16, 40);
    const l1 = 1 - sstep(0, .05, Math.abs(n - .47)), l2 = 1 - sstep(0, .035, Math.abs(n - .58)), line = Math.max(l1, l2 * .8);
    const bump = sstep(.35, .75, m), i4 = (py * w + px) * 4;
    id1.data[i4] = 44; id1.data[i4 + 1] = 32; id1.data[i4 + 2] = 18; id1.data[i4 + 3] = clamp(line * 70 + (1 - bump) * 26, 0, 255);
    id2.data[i4] = 255; id2.data[i4 + 1] = 250; id2.data[i4 + 2] = 232; id2.data[i4 + 3] = bump * (1 - line) * 46;
  }
  gd.putImageData(id1, 0, 0); gl.putImageData(id2, 0, 0);
  SKIN_TILES = { dk, lt }; return SKIN_TILES;
}
const PAT_CACHE = new WeakMap();
function getPat(ctx, key) {
  let m = PAT_CACHE.get(ctx); if (!m) { m = {}; PAT_CACHE.set(ctx, m); }
  if (!m[key]) { const p = ctx.createPattern(skinTiles()[key], 'repeat'); if (p.setTransform) p.setTransform(new DOMMatrix().scale(.62)); m[key] = p; }
  return m[key];
}

/* ---------- геометрия тела ---------- */
const TOP = [[-215, -1], [-190, -13], [-158, -32], [-120, -50], [-80, -68], [-36, -82], [10, -102], [44, -116], [80, -108], [112, -92], [138, -78], [158, -60], [170, -38], [170, -17], [160, -4], [146, 0]];
const SOLE = [[146, 0], [104, 1], [54, 0], [-6, 0], [-66, 0], [-126, 0], [-176, 0], [-215, -1]];
function crPath(c, p, move) {
  if (move) c.moveTo(p[0][0], p[0][1]);
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
}

function makeSnail(type, shell) { return { type, shell, skin: SKINS[type], rot: -.02, shellW: 186, ax: 56, ay: -106 }; }

function drawStalk(ctx, bx, by, a0, a1, len, w0, w1, ph, t, sk, eyeR, wob, aim) {
  const N = 16, seg = len / N, P = []; let x = bx, y = by;
  for (let i = 0; i <= N; i++) {
    P.push([x, y]); const f = i / N;
    const a = lerp(a0, a1, Math.pow(f, 1.3)) + wob * .12 * Math.sin(t * 1.7 + ph + i * .5) * f;
    x += Math.cos(a) * seg; y -= Math.sin(a) * seg;
  }
  const Lp = [], Rp = [];
  for (let i = 0; i <= N; i++) {
    const p = P[i], q = P[Math.min(i + 1, N)], r = P[Math.max(i - 1, 0)];
    let dx = q[0] - r[0], dy = q[1] - r[1]; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl;
    const w = lerp(w0, w1, Math.pow(i / N, .8)) * .5;
    Lp.push([p[0] - dy * w, p[1] + dx * w]); Rp.push([p[0] + dy * w, p[1] - dx * w]);
  }
  const tp = P[N];
  const gr = ctx.createLinearGradient(bx, by, tp[0], tp[1]);
  gr.addColorStop(0, `rgb(${sk.mid[0] - 30},${sk.mid[1] - 30},${sk.mid[2] - 28})`);
  gr.addColorStop(1, `rgb(${sk.tent[0]},${sk.tent[1]},${sk.tent[2]})`);
  ctx.beginPath(); ctx.moveTo(Lp[0][0], Lp[0][1]);
  for (let i = 1; i <= N; i++) ctx.lineTo(Lp[i][0], Lp[i][1]);
  for (let i = N; i >= 0; i--) ctx.lineTo(Rp[i][0], Rp[i][1]);
  ctx.closePath(); ctx.fillStyle = gr; ctx.fill();
  ctx.strokeStyle = 'rgba(255,250,230,.28)'; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 0; i <= N; i++) { const q = i < 1 ? Lp[0] : [(Lp[i][0] * 3 + Rp[i][0]) / 4, (Lp[i][1] * 3 + Rp[i][1]) / 4]; i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
  ctx.stroke();
  if (eyeR > 0) {
    const bg = ctx.createRadialGradient(tp[0] - eyeR * .35, tp[1] - eyeR * .4, eyeR * .1, tp[0], tp[1], eyeR);
    bg.addColorStop(0, `rgb(${sk.tent[0] + 64},${sk.tent[1] + 58},${sk.tent[2] + 44})`);
    bg.addColorStop(.7, `rgb(${sk.tent[0]},${sk.tent[1]},${sk.tent[2]})`);
    bg.addColorStop(1, `rgb(${sk.tentTip[0]},${sk.tentTip[1]},${sk.tentTip[2]})`);
    ctx.beginPath(); ctx.arc(tp[0], tp[1], eyeR, 0, TAU); ctx.fillStyle = bg; ctx.fill();
    const ex = tp[0] + Math.cos(aim) * eyeR * .52, ey = tp[1] - Math.sin(aim) * eyeR * .52;
    ctx.beginPath(); ctx.arc(ex, ey, eyeR * .3, 0, TAU); ctx.fillStyle = '#0a0705'; ctx.fill();
    ctx.beginPath(); ctx.arc(ex - eyeR * .09, ey - eyeR * .1, eyeR * .09, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
    ctx.beginPath(); ctx.arc(tp[0] - eyeR * .4, tp[1] - eyeR * .46, eyeR * .2, 0, TAU); ctx.fillStyle = 'rgba(255,255,245,.4)'; ctx.fill();
  }
  return tp;
}

/* ---------- главная отрисовка улитки (лицом вправо, подошва на y=0) ---------- */
function drawSnail(ctx, sn, o) {
  o = o || {};
  const sk = sn.skin, t = o.t || 0, ret = o.ret || 0, crawl = o.crawl || 0, ph = o.phase || 0, lift = o.lift || 0;
  const tr = ctx.getTransform(), K = Math.hypot(tr.a, tr.b) || 1;
  const NX = 34, kx = 1 - .78 * ret, ky = 1 - .3 * ret, EL = 48 * (1 - ret), tx = x => NX + (x - NX) * kx + EL * sstep(52, 150, x);
  const wv = x => Math.sin((x + 215) / 382 * 9.4 - ph * TAU);
  const topP = TOP.map(([x, y]) => { let yy = y * ky - crawl * 1.6 * wv(x) * (1 - sstep(40, 160, x)); if (x > 70) yy -= lift * 16 * sstep(70, 162, x); return [tx(x), yy]; });
  const soleP = SOLE.map(([x, y]) => [tx(x), y - (x < 130 ? crawl * 2.4 * Math.max(0, wv(x)) : 0)]);
  const body = new Path2D(); crPath(body, topP, true); crPath(body, soleP, false); body.closePath();
  const topLine = new Path2D(); crPath(topLine, topP, true);

  /* тень на опоре */
  if (o.shadow !== false) {
    ctx.save(); ctx.translate(tx(-34), 5); ctx.scale(1, .09);
    const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 240); sg.addColorStop(0, 'rgba(8,5,2,.5)'); sg.addColorStop(1, 'rgba(8,5,2,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, 240, 0, TAU); ctx.fill(); ctx.restore();
  }

  /* геометрия щупалец */
  const ret2 = (1 - .88 * ret) * (o.stalkK != null ? o.stalkK : 1), look = o.look, wob = 1 - ret * .7;
  const stalks = [{ bx: tx(116), by: -92 * ky - lift * 16 * .55, a0: 1.32, len: 84, ph: 1.7, w0: 11, w1: 5.6, er: 7.4, far: true },
                  { bx: tx(140), by: -77 * ky - lift * 16 * .8, a0: 1.22, len: 94, ph: 0, w0: 12, w1: 6, er: 8.2, far: false }];
  const tips = [];
  const doStalk = s => {
    let a1 = s.a0 + .26 * Math.sin(t * .75 + s.ph), aim = a1;
    if (look) {
      const ang = Math.atan2(s.by - look.y, look.x - s.bx), dist = Math.hypot(look.x - s.bx, look.y - s.by);
      const w = sstep(30, 90, dist) * (o.lookAmt == null ? 1 : o.lookAmt);
      a1 = lerp(a1, clamp(ang, .05, 2.9), w); aim = lerp(aim, ang, w);
    }
    a1 = lerp(a1, 1.6, ret);
    return drawStalk(ctx, s.bx, s.by, lerp(s.a0, 1.5, ret * .6), a1, s.len * ret2, s.w0, s.w1, s.ph, t, sk, s.er * (1 - .25 * ret), wob, aim);
  };
  ctx.save(); ctx.globalAlpha *= .9; tips[0] = doStalk(stalks[0]); ctx.restore();

  /* раковина: положение */
  const sh = sn.shell, S = sn.shellW / sh.w, mx = sh.mx, my = sh.my;
  const axl = sn.ax, ayl = sn.ay + 6 * ret, rot = sn.rot - ret * .05;
  const sp = (px, py) => { const dx = (px - mx) * S, dy = (py - my) * S, c = Math.cos(rot), s = Math.sin(rot); return [axl + dx * c - dy * s, ayl + dx * s + dy * c]; };
  const rimL = sh.rim.map(p => sp(p[0], p[1]));
  let cxr = 0, cyr = 0; rimL.forEach(p => { cxr += p[0]; cyr += p[1]; }); cxr /= rimL.length; cyr /= rimL.length;
  const plug = new Path2D(); rimL.forEach((p, i) => { const x = cxr + (p[0] - cxr) * 1.12, y = cyr + (p[1] - cyr) * 1.12; i ? plug.lineTo(x, y) : plug.moveTo(x, y); }); plug.closePath();

  /* тело */
  const paintBody = () => {
    let gr = ctx.createLinearGradient(0, -80, 0, 4);
    gr.addColorStop(0, `rgb(${sk.top})`); gr.addColorStop(.3, `rgb(${(sk.top[0] + sk.mid[0]) >> 1},${(sk.top[1] + sk.mid[1]) >> 1},${(sk.top[2] + sk.mid[2]) >> 1})`); gr.addColorStop(.58, `rgb(${sk.mid})`); gr.addColorStop(1, `rgb(${sk.bot})`);
    ctx.fillStyle = gr; ctx.fillRect(-260, -140, 470, 150);
    let hg = ctx.createLinearGradient(-232, 0, -40, 0); hg.addColorStop(0, 'rgba(20,12,4,.32)'); hg.addColorStop(1, 'rgba(20,12,4,0)');
    ctx.fillStyle = hg; ctx.fillRect(-260, -140, 230, 150);
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = getPat(ctx, 'dk'); ctx.globalAlpha = .8; ctx.fillRect(-260, -140, 470, 150);
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = getPat(ctx, 'lt'); ctx.globalAlpha = .7; ctx.fillRect(-260, -140, 470, 150);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.save(); ctx.translate(0, 11); ctx.strokeStyle = 'rgba(40,26,12,.16)'; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.stroke(topLine); ctx.restore();
    ctx.save(); ctx.translate(0, 6); ctx.strokeStyle = 'rgba(255,252,238,.13)'; ctx.lineWidth = 10; ctx.stroke(topLine);
    ctx.translate(0, -1); ctx.strokeStyle = 'rgba(255,252,238,.42)'; ctx.lineWidth = 2.6; ctx.stroke(topLine); ctx.restore();
    for (const [bx0, by0, br] of [[118, -86, 26], [-6, -78, 34], [-100, -40, 22]]) { const sg = ctx.createRadialGradient(bx0, by0, 0, bx0, by0, br); sg.addColorStop(0, 'rgba(255,255,244,.36)'); sg.addColorStop(1, 'rgba(255,255,244,0)'); ctx.fillStyle = sg; ctx.fillRect(bx0 - br, by0 - br, br * 2, br * 2); }
    let ff = ctx.createLinearGradient(0, -9, 0, 2); ff.addColorStop(0, 'rgba(238,228,188,0)'); ff.addColorStop(1, 'rgba(238,228,188,.65)');
    ctx.fillStyle = ff; ctx.fillRect(-260, -9, 470, 12);
  };
  ctx.save(); ctx.clip(body); paintBody(); ctx.restore();
  ctx.save(); ctx.clip(plug); paintBody(); ctx.restore();
  ctx.strokeStyle = 'rgba(30,20,10,.4)'; ctx.lineWidth = 1.2; ctx.stroke(body);

  /* раковина */
  ctx.save();
  if (o.shadow !== false) { ctx.shadowColor = 'rgba(14,8,3,.6)'; ctx.shadowBlur = 16 * K; ctx.shadowOffsetY = 7 * K; }
  ctx.translate(axl, ayl); ctx.rotate(rot); ctx.scale(S, S); ctx.drawImage(sh.cv, -mx, -my);
  ctx.restore();

  /* воротник мантии — задняя (правая) половина кромки */
  const col = sk.collar;
  let top = rimL[0], bot = rimL[0]; rimL.forEach(p => { if (p[1] < top[1]) top = p; if (p[1] > bot[1]) bot = p; });
  let axx = bot[0] - top[0], axy = bot[1] - top[1]; const axl2 = Math.hypot(axx, axy) || 1; axx /= axl2; axy /= axl2;
  let nrx = axy, nry = -axx; if (nrx < 0) { nrx = -nrx; nry = -nry; }
  const half = rimL.filter(p => (p[0] - cxr) * nrx + (p[1] - cyr) * nry > -2);
  half.sort((p, q) => ((p[0] - cxr) * axx + (p[1] - cyr) * axy) - ((q[0] - cxr) * axx + (q[1] - cyr) * axy));
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); half.forEach((p, i) => i ? ctx.lineTo(p[0] + 1.5, p[1]) : ctx.moveTo(p[0] + 1.5, p[1]));
  ctx.strokeStyle = `rgba(${col[0] - 120},${col[1] - 120},${col[2] - 100},.5)`; ctx.lineWidth = 7.5; ctx.stroke();
  ctx.strokeStyle = `rgb(${col[0] - 6},${col[1] - 10},${col[2] - 10})`; ctx.lineWidth = 5; ctx.stroke();
  ctx.translate(-.8, -1); ctx.strokeStyle = 'rgba(255,250,230,.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  /* дыхало */
  const pk = half[Math.max(0, Math.floor(half.length * .22))] || half[0];
  const pxn = pk[0] + 4, pyn = pk[1] + 2;
  const open = sstep(.55, .9, Math.sin(t * 1.3 + ph * 3)), pr = 2.1 + open * 2.2;
  ctx.beginPath(); ctx.ellipse(pxn, pyn, pr, pr * .7, .4, 0, TAU); ctx.fillStyle = 'rgba(22,12,6,.82)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,210,.35)'; ctx.lineWidth = .8; ctx.stroke();
  const mid = [cxr, cyr];

  /* ближнее щупальце и нижние щупальца */
  tips[1] = doStalk(stalks[1]);
  for (let i = 0; i < 2; i++) {
    const bx = tx(166 - i * 5), by = -30 * ky + i * 3 - lift * 5, a = -.3 - i * .35 + .22 * Math.sin(t * 2 + i * 2) * wob;
    drawStalk(ctx, bx, by, a + .3, a - .1 + .25 * Math.sin(t * 1.4 + i), 30 * ret2, 8, 4.2, i, t, sk, 0, wob, 0);
  }
  ctx.beginPath(); ctx.moveTo(tx(164), -14 * ky); ctx.quadraticCurveTo(tx(169), -9, tx(160), -5);
  ctx.strokeStyle = 'rgba(36,24,12,.55)'; ctx.lineWidth = 1.4; ctx.stroke();

  return { tips, collar: mid, colPt: half[Math.floor(half.length / 2)] || mid, pneu: [pxn, pyn], head: [tx(156), -40 * ky], mouth: [tx(160), -9], foot: [-60, -4], shellC: sp(sh.w * .38, sh.h * .36), heartP: sp(sh.w * .5, sh.h * .62), rim: rimL, sp };
}

/* ---------- раковина: настоящая 3D-спираль + программный растеризатор ---------- */
const mmul = (a, b) => { const r = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return r; };
const RXm = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; };
const RYm = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; };
const RZm = a => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; };

async function renderShell(T, S, yieldRows) {
  const NT = Math.round(T.turns * 190), NP = 44, NV = (NT + 1) * (NP + 1);
  const k = Math.log(T.W) / TAU, thEnd = TAU * 5 + (T.aEnd == null ? -Math.PI / 2 : T.aEnd), thStart = thEnd - TAU * T.turns;
  const M = mmul(RZm(T.roll), mmul(RYm(T.yaw), mmul(RXm(T.pitch), RXm(-Math.PI / 2))));
  const P = new Float64Array(NV * 3), Cc = new Float64Array(NV * 3), N = new Float64Array(NV * 3), TH = new Float32Array(NV), PH = new Float32Array(NV);
  for (let i = 0; i <= NT; i++) {
    const th = thStart + (thEnd - thStart) * i / NT, rho = Math.exp(-k * (thEnd - th));
    const r = rho * (1 + T.flare * Math.exp(-(thEnd - th) * 9)), R = T.Dd * rho, zc = -T.T * rho, ct = Math.cos(th), st = Math.sin(th);
    for (let j = 0; j <= NP; j++) {
      const ph = TAU * j / NP, idx = (i * (NP + 1) + j), rad = R + r * Math.cos(ph) * T.sx;
      P[idx * 3] = rad * ct; P[idx * 3 + 1] = rad * st; P[idx * 3 + 2] = zc + r * Math.sin(ph) * T.sz;
      Cc[idx * 3] = R * ct; Cc[idx * 3 + 1] = R * st; Cc[idx * 3 + 2] = zc;
      TH[idx] = th; PH[idx] = ph;
    }
  }
  /* нормали по сетке */
  for (let i = 0; i <= NT; i++) for (let j = 0; j <= NP; j++) {
    const i0 = Math.max(0, i - 1), i1 = Math.min(NT, i + 1), j0 = j === 0 ? NP - 1 : j - 1, j1 = j === NP ? 1 : j + 1;
    const a = (i1 * (NP + 1) + j) * 3, b = (i0 * (NP + 1) + j) * 3, c = (i * (NP + 1) + j1) * 3, d = (i * (NP + 1) + j0) * 3, id = (i * (NP + 1) + j) * 3;
    const ux = P[a] - P[b], uy = P[a + 1] - P[b + 1], uz = P[a + 2] - P[b + 2], vx = P[c] - P[d], vy = P[c + 1] - P[d + 1], vz = P[c + 2] - P[d + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    if (nx * (P[id] - Cc[id]) + ny * (P[id + 1] - Cc[id + 1]) + nz * (P[id + 2] - Cc[id + 2]) < 0) { nx = -nx; ny = -ny; nz = -nz; }
    N[id] = nx; N[id + 1] = ny; N[id + 2] = nz;
  }
  /* в видовое пространство */
  const V = new Float64Array(NV * 3), VN = new Float64Array(NV * 3);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let i = 0; i < NV; i++) {
    const p = M[0] * P[i * 3] + M[1] * P[i * 3 + 1] + M[2] * P[i * 3 + 2], q = M[3] * P[i * 3] + M[4] * P[i * 3 + 1] + M[5] * P[i * 3 + 2], z = M[6] * P[i * 3] + M[7] * P[i * 3 + 1] + M[8] * P[i * 3 + 2];
    V[i * 3] = p; V[i * 3 + 1] = q; V[i * 3 + 2] = z;
    VN[i * 3] = M[0] * N[i * 3] + M[1] * N[i * 3 + 1] + M[2] * N[i * 3 + 2]; VN[i * 3 + 1] = M[3] * N[i * 3] + M[4] * N[i * 3 + 1] + M[5] * N[i * 3 + 2]; VN[i * 3 + 2] = M[6] * N[i * 3] + M[7] * N[i * 3 + 1] + M[8] * N[i * 3 + 2];
    if (p < x0) x0 = p; if (p > x1) x1 = p; if (q < y0) y0 = q; if (q > y1) y1 = q;
  }
  const pad = 8, sc = (S - 2 * pad) / Math.max(x1 - x0, y1 - y0), cw = Math.ceil((x1 - x0) * sc + 2 * pad), ch = Math.ceil((y1 - y0) * sc + 2 * pad);
  const SX = new Float32Array(NV), SY = new Float32Array(NV);
  for (let i = 0; i < NV; i++) { SX[i] = (V[i * 3] - x0) * sc + pad; SY[i] = (y1 - V[i * 3 + 1]) * sc + pad; }
  /* растеризация */
  const NPX = cw * ch, zb = new Float32Array(NPX).fill(-1e9), thb = new Float32Array(NPX), phb = new Float32Array(NPX), nxb = new Float32Array(NPX), nyb = new Float32Array(NPX), nzb = new Float32Array(NPX);
  const tri = (a, b, c) => {
    const xa = SX[a], ya = SY[a], xb = SX[b], yb = SY[b], xc = SX[c], yc = SY[c];
    const area = (xc - xb) * (ya - yb) - (yc - yb) * (xa - xb); if (Math.abs(area) < 1e-7) return; const inv = 1 / area;
    const minx = Math.max(0, Math.floor(Math.min(xa, xb, xc))), maxx = Math.min(cw - 1, Math.ceil(Math.max(xa, xb, xc)));
    const miny = Math.max(0, Math.floor(Math.min(ya, yb, yc))), maxy = Math.min(ch - 1, Math.ceil(Math.max(ya, yb, yc)));
    const za = V[a * 3 + 2], zbb = V[b * 3 + 2], zc = V[c * 3 + 2];
    for (let y = miny; y <= maxy; y++) for (let x = minx; x <= maxx; x++) {
      const px = x + .5, py = y + .5;
      const wa = ((xc - xb) * (py - yb) - (yc - yb) * (px - xb)) * inv, wb = ((xa - xc) * (py - yc) - (ya - yc) * (px - xc)) * inv, wc = 1 - wa - wb;
      if (wa < -1e-4 || wb < -1e-4 || wc < -1e-4) continue;
      const z = wa * za + wb * zbb + wc * zc, id = y * cw + x;
      if (z > zb[id]) {
        zb[id] = z; thb[id] = wa * TH[a] + wb * TH[b] + wc * TH[c]; phb[id] = wa * PH[a] + wb * PH[b] + wc * PH[c];
        nxb[id] = wa * VN[a * 3] + wb * VN[b * 3] + wc * VN[c * 3]; nyb[id] = wa * VN[a * 3 + 1] + wb * VN[b * 3 + 1] + wc * VN[c * 3 + 1]; nzb[id] = wa * VN[a * 3 + 2] + wb * VN[b * 3 + 2] + wc * VN[c * 3 + 2];
      }
    }
  };
  for (let i = 0; i < NT; i++) {
    for (let j = 0; j < NP; j++) {
      const a = i * (NP + 1) + j, b = a + 1, c = a + NP + 1, d = c + 1;
      tri(a, b, c); tri(b, d, c);
    }
    if (yieldRows && i % 40 === 39) await new Promise(r => setTimeout(r, 0));
  }
  /* шейдинг */
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const g = cv.getContext('2d'), img = g.createImageData(cw, ch), D = img.data;
  const c1 = T.c1, c2 = T.c2, bc = T.band, lipc = T.lip;
  const Lx = -.48, Ly = .62, Lz = .62, Hx = -.267, Hy = .344, Hz = .9, L2x = .905, L2y = .302, L2z = .302;
  const r1 = Math.max(2, Math.round(S / 150)), r2 = r1 * 2.2 | 0;
  const offs = []; for (let a = 0; a < 8; a++) { offs.push([Math.round(Math.cos(a * Math.PI / 4) * r1), Math.round(Math.sin(a * Math.PI / 4) * r1)]); offs.push([Math.round(Math.cos(a * Math.PI / 4 + .4) * r2), Math.round(Math.sin(a * Math.PI / 4 + .4) * r2)]); }
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    const id = y * cw + x, z = zb[id]; if (z < -1e8) continue;
    let nx = nxb[id], ny = nyb[id], nz = nzb[id]; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    const o4 = id * 4;
    /* внутренняя стенка устья */
    if (nz < 0) {
      let oc = 0; for (let q = 0; q < 16; q++) { const xx = x + offs[q][0], yy = y + offs[q][1]; if (xx < 0 || yy < 0 || xx >= cw || yy >= ch) continue; const zz = zb[yy * cw + xx]; if (zz > -1e8 && zz - z > .02) oc += 1; }
      const dk = 1 - .55 * Math.min(1, oc / 8), sh = Math.max(0, -nz) * .5 + .12;
      D[o4] = (86 * sh + 22) * dk; D[o4 + 1] = (50 * sh + 12) * dk; D[o4 + 2] = (28 * sh + 7) * dk; D[o4 + 3] = 60 + 150 * Math.min(1, oc / 6); continue;
    }
    const th = thb[id], phi = phb[id];
    /* кольца роста */
    const ridge = Math.sin(th * 30 + 2.5 * fbm(th * 2.2, phi * .7));
    const tx = -ny * .0 + 0, tmp = ridge * .13;
    nx += tmp * (-ny) * 0 + ridge * .0; // ridges are applied below via spec jitter
    const jit = tmp * (1 - nz * .3);
    nx += jit * Math.cos(phi * 1.7 + th); ny += jit * Math.sin(phi * 1.7 + th);
    const nl2 = Math.hypot(nx, ny, nz) || 1; nx /= nl2; ny /= nl2; nz /= nl2;
    const streak = fbm(th * 5.5, phi * 1.3 + 3);
    const t = clamp(.2 + .7 * streak + .18 * Math.sin(phi), 0, 1);
    let R = lerp(c1[0], c2[0], t), G = lerp(c1[1], c2[1], t), B = lerp(c1[2], c2[2], t);
    let bm = 0;
    for (let j = 0; j < T.bands.length; j++) {
      let dd = Math.abs(((phi - T.bands[j] - .12 * Math.sin(th * 2.1 + j * 1.7) + Math.PI) % TAU + TAU) % TAU - Math.PI);
      const w = T.bw * (.8 + .5 * fbm(th * 2.4, j * 5));
      bm = Math.max(bm, 1 - sstep(w * .55, w, dd));
    }
    bm *= T.ba * (.8 + .35 * fbm(th * 7, 5.5));
    R = lerp(R, bc[0], bm); G = lerp(G, bc[1], bm); B = lerp(B, bc[2], bm);
    const fl = sstep(.74, .86, fbm(th * 26, phi * 9 + 4)); R += fl * 14; G += fl * 12; B += fl * 8;
    const gb = Math.pow(Math.max(0, Math.sin(th * 3.1 + fbm(th, 0) * 4)), 12) * .32; R *= 1 - gb; G *= 1 - gb; B *= 1 - gb;
    const de = thEnd - th;
    if (de < .22) { const lp = (1 - sstep(0, .22, de)) * .85; R = lerp(R, lipc[0], lp); G = lerp(G, lipc[1], lp); B = lerp(B, lipc[2], lp); }
    const tip = 1 - sstep(thStart, thStart + TAU * .7, th); R = lerp(R, 205, tip * .55); G = lerp(G, 160, tip * .55); B = lerp(B, 96, tip * .55);
    /* ambient occlusion по буферу глубины */
    let oc = 0; for (let q = 0; q < 16; q++) { const xx = x + offs[q][0], yy = y + offs[q][1]; if (xx < 0 || yy < 0 || xx >= cw || yy >= ch) continue; const zz = zb[yy * cw + xx]; if (zz > -1e8) { const df = zz - z; if (df > .015) oc += Math.min(1, df * 2.2); } }
    const ao = 1 - Math.min(.72, oc / 16 * 2.0);
    const nd = Math.max(0, nx * Lx + ny * Ly + nz * Lz), nh = Math.max(0, nx * Hx + ny * Hy + nz * Hz), nd2 = Math.max(0, nx * L2x + ny * L2y + nz * L2z);
    const I = (.26 + .16 * (.5 + .5 * ny) + .95 * nd) * ao + .2 * nd2 * ao;
    const spec = (Math.pow(nh, 110) * T.gloss + Math.pow(nh, 14) * .12) * (.4 + .6 * ao);
    const fres = Math.pow(1 - nz, 3) * .22, sss = Math.pow(1 - nz, 2) * .12;
    R = R * I + spec * 255 + fres * 120 + sss * 60; G = G * I + spec * 255 + fres * 150 + sss * 28; B = B * I + spec * 245 + fres * 105;
    D[o4] = R > 255 ? 255 : R; D[o4 + 1] = G > 255 ? 255 : G; D[o4 + 2] = B > 255 ? 255 : B; D[o4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const rim = []; let mxs = 0, mys = 0;
  for (let j = 0; j < NP; j++) { const id = NT * (NP + 1) + j; rim.push([SX[id], SY[id]]); mxs += SX[id]; mys += SY[id]; }
  return { cv, w: cw, h: ch, rim, mx: mxs / NP, my: mys / NP };
}

window.SNE={renderShell,makeSnail,drawSnail,SHELL_TYPES,SKINS};
})();

const hasS = () => { try { return !!S; } catch (e) { return false; } };
