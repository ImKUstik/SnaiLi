/* ====== РЕАЛИСТИЧНАЯ УЛИТКА (3D-раковина + анимированное тело) ====== */
const RS = (function () {
  const ST = SNE.SHELL_TYPES, SK = SNE.SKINS, TAU = Math.PI * 2;
  const mix = (t, o) => Object.assign({}, ST[t], o);
  ST.garden = ST.burgundy; SK.garden = SK.burgundy;
  ST.achatina = mix('choco', { W: 2.7, turns: 4.3, Dd: .42, T: 2.2, c1: [238, 210, 154], c2: [176, 118, 62], band: [78, 44, 22], bands: [.2, .55, .9, 1.25, 1.6, 1.95], bw: .11, ba: .8, lip: [244, 226, 192] });
  SK.achatina = { top: [110, 88, 62], mid: [166, 138, 102], bot: [196, 172, 134], tent: [96, 76, 52], tentTip: [62, 48, 34], collar: [220, 184, 126] };
  ST.grape = mix('burgundy', { c1: [232, 224, 214], c2: [190, 168, 150], band: [110, 84, 70], bands: [.2, .7, 1.2], bw: .1, ba: .45, lip: [248, 242, 234] });
  SK.grape = { top: [128, 120, 112], mid: [186, 178, 168], bot: [210, 202, 192], tent: [108, 100, 92], tentTip: [72, 66, 60], collar: [224, 214, 200] };
  ST.banana = mix('grove', { c1: [255, 240, 150], c2: [246, 200, 70], band: [120, 72, 18], bands: [.15, .65, 1.15, 1.65], bw: .12, ba: .7 });
  SK.banana = { top: [214, 196, 120], mid: [244, 228, 150], bot: [252, 240, 180], tent: [190, 170, 96], tentTip: [140, 118, 60], collar: [255, 236, 150] };
  ST.rainbow = mix('grove', { c1: [255, 232, 244], c2: [255, 168, 208], band: [214, 96, 170], bands: [.2, .7, 1.2, 1.7], bw: .15, ba: .7, lip: [255, 244, 250] });
  SK.rainbow = { top: [226, 186, 206], mid: [250, 214, 230], bot: [255, 232, 242], tent: [212, 160, 190], tentTip: [170, 110, 150], collar: [255, 214, 232] };
  ST.crystal = mix('burgundy', { c1: [230, 246, 255], c2: [150, 206, 242], band: [70, 130, 200], bands: [.25, .85, 1.45], bw: .12, ba: .5, lip: [244, 250, 255], gloss: 1.7 });
  SK.crystal = { top: [160, 190, 214], mid: [206, 228, 244], bot: [228, 242, 252], tent: [140, 170, 196], tentTip: [96, 128, 160], collar: [214, 236, 252] };
  ST.golden = mix('grove', { c1: [255, 242, 168], c2: [240, 190, 54], band: [150, 98, 10], bands: [.2, .7, 1.2, 1.7], bw: .13, ba: .8, lip: [255, 246, 200], gloss: 1.5 });
  SK.golden = { top: [208, 170, 72], mid: [244, 214, 112], bot: [255, 234, 150], tent: [184, 146, 54], tentTip: [130, 100, 30], collar: [255, 226, 120] };

  const NT = {
    tiger: ['choco', { W: 2.6, turns: 4.1, Dd: .4, c1: [250, 214, 140], c2: [214, 150, 70], band: [40, 22, 12], bands: [.15, .45, .75, 1.05, 1.35, 1.65, 1.95], bw: .15, ba: .95, lip: [250, 232, 196] }, { top: [138, 108, 70], mid: [206, 172, 120], bot: [230, 204, 160], tent: [110, 84, 52], tentTip: [66, 46, 28], collar: [236, 196, 130] }],
    sakura: ['grove', { c1: [255, 236, 244], c2: [250, 176, 208], band: [236, 120, 170], bands: [.3, .9, 1.5], bw: .1, ba: .5, lip: [255, 246, 250], gloss: 1.4 }, { top: [236, 196, 212], mid: [250, 222, 234], bot: [255, 238, 246], tent: [222, 170, 196], tentTip: [186, 120, 152], collar: [255, 220, 236] }],
    jade: ['burgundy', { c1: [214, 246, 226], c2: [110, 204, 150], band: [34, 122, 86], bands: [.25, .8, 1.35], bw: .13, ba: .55, lip: [236, 252, 242], gloss: 1.8 }, { top: [138, 190, 156], mid: [190, 226, 202], bot: [218, 244, 226], tent: [112, 166, 132], tentTip: [66, 120, 90], collar: [200, 240, 214] }],
    amber: ['grove', { c1: [255, 224, 140], c2: [236, 150, 40], band: [150, 70, 10], bands: [.2, .75, 1.3], bw: .12, ba: .6, lip: [255, 238, 182], gloss: 1.7 }, { top: [214, 170, 100], mid: [242, 208, 140], bot: [252, 228, 174], tent: [190, 144, 76], tentTip: [140, 96, 40], collar: [255, 216, 130] }],
    obsidian: ['choco', { W: 2.5, turns: 4, Dd: .42, c1: [96, 92, 112], c2: [38, 36, 52], band: [10, 8, 18], bands: [.3, .9, 1.5], bw: .1, ba: .6, lip: [150, 146, 168], gloss: 2 }, { top: [78, 76, 92], mid: [122, 120, 138], bot: [150, 148, 166], tent: [60, 58, 74], tentTip: [30, 28, 40], collar: [140, 138, 158] }],
    giant: ['choco', { W: 3, turns: 4.6, Dd: .44, T: 2.4, c1: [236, 196, 140], c2: [170, 112, 56], band: [70, 38, 18], bands: [.15, .5, .85, 1.2, 1.55, 1.9, 2.25], bw: .12, ba: .85, lip: [244, 222, 186] }, { top: [118, 90, 60], mid: [176, 144, 104], bot: [204, 176, 136], tent: [100, 76, 48], tentTip: [60, 44, 28], collar: [224, 184, 120] }],
    ghost: ['burgundy', { c1: [244, 248, 255], c2: [200, 216, 240], band: [160, 184, 222], bands: [.3, .9, 1.5], bw: .1, ba: .3, lip: [255, 255, 255], gloss: 2.1 }, { top: [214, 226, 244], mid: [236, 243, 252], bot: [248, 251, 255], tent: [190, 204, 228], tentTip: [150, 168, 204], collar: [244, 248, 255] }],
    galaxy: ['burgundy', { c1: [120, 100, 200], c2: [34, 24, 90], band: [220, 190, 255], bands: [.2, .6, 1, 1.4, 1.8], bw: .06, ba: .8, lip: [170, 150, 230], gloss: 1.6 }, { top: [96, 84, 160], mid: [140, 126, 204], bot: [170, 158, 226], tent: [80, 68, 140], tentTip: [50, 40, 100], collar: [160, 146, 226] }],
    lava: ['choco', { W: 2.6, turns: 4.2, Dd: .42, c1: [255, 150, 50], c2: [120, 24, 10], band: [30, 8, 6], bands: [.2, .6, 1, 1.4, 1.8], bw: .13, ba: .9, lip: [255, 190, 100], gloss: 1.3 }, { top: [92, 52, 40], mid: [150, 90, 70], bot: [188, 120, 92], tent: [74, 40, 30], tentTip: [40, 20, 16], collar: [200, 100, 60] }]
  };
  for (const k in NT) { ST[k] = mix(NT[k][0], NT[k][1]); SK[k] = NT[k][2]; }
  ST.kustik = ST.rainbow; SK.kustik = SK.rainbow;

  const NT2 = {
    moss: ['grove', { c1: [214, 226, 170], c2: [140, 170, 84], band: [66, 98, 40], bands: [.3, .9, 1.5], bw: .12, ba: .5, lip: [236, 242, 210], gloss: .7 }, { top: [150, 164, 112], mid: [196, 210, 158], bot: [222, 232, 190], tent: [124, 142, 90], tentTip: [80, 100, 56], collar: [200, 216, 160] }],
    dune: ['grove', { c1: [250, 232, 186], c2: [214, 170, 100], band: [150, 104, 50], bands: [.25, .85, 1.45], bw: .11, ba: .55, lip: [253, 242, 214], gloss: .9 }, { top: [214, 184, 130], mid: [238, 216, 168], bot: [248, 234, 200], tent: [192, 158, 104], tentTip: [140, 108, 60], collar: [240, 218, 160] }],
    pearl: ['burgundy', { c1: [255, 246, 250], c2: [232, 206, 232], band: [206, 170, 206], bands: [.3, .9, 1.5], bw: .09, ba: .35, lip: [255, 252, 254], gloss: 2.2 }, { top: [232, 212, 224], mid: [248, 234, 242], bot: [255, 246, 250], tent: [214, 188, 206], tentTip: [180, 146, 172], collar: [250, 232, 242] }],
    ruby: ['choco', { c1: [255, 130, 150], c2: [140, 18, 48], band: [60, 6, 20], bands: [.25, .8, 1.35], bw: .11, ba: .7, lip: [255, 190, 200], gloss: 1.9 }, { top: [196, 120, 130], mid: [232, 168, 176], bot: [246, 202, 208], tent: [170, 96, 108], tentTip: [120, 50, 66], collar: [240, 150, 164] }],
    moon: ['burgundy', { c1: [236, 242, 255], c2: [150, 168, 214], band: [104, 124, 186], bands: [.3, .9, 1.5], bw: .09, ba: .4, lip: [248, 250, 255], gloss: 2 }, { top: [176, 190, 224], mid: [214, 224, 244], bot: [236, 242, 252], tent: [150, 166, 208], tentTip: [108, 126, 176], collar: [222, 232, 252] }],
    sun: ['grove', { c1: [255, 240, 150], c2: [240, 150, 30], band: [210, 100, 10], bands: [.2, .7, 1.2, 1.7], bw: .1, ba: .6, lip: [255, 246, 190], gloss: 1.7 }, { top: [230, 190, 100], mid: [250, 222, 140], bot: [255, 238, 176], tent: [214, 160, 70], tentTip: [170, 110, 30], collar: [255, 220, 120] }],
    festive: ['burgundy', { c1: [255, 104, 118], c2: [214, 34, 60], band: [255, 224, 110], bands: [.2, .6, 1, 1.4, 1.8], bw: .09, ba: .85, lip: [255, 232, 200], gloss: 1.6 }, { top: [210, 160, 150], mid: [240, 200, 194], bot: [252, 226, 220], tent: [190, 120, 120], tentTip: [140, 60, 64], collar: [48, 150, 96] }],
    newyear: ['burgundy', { c1: [70, 176, 110], c2: [18, 92, 56], band: [232, 54, 66], bands: [.25, .7, 1.15, 1.6, 2], bw: .11, ba: .95, lip: [255, 244, 230], gloss: 1.8 }, { top: [226, 214, 206], mid: [246, 238, 232], bot: [255, 250, 246], tent: [206, 170, 160], tentTip: [200, 50, 60], collar: [210, 40, 56] }],
    grinch: ['burgundy', { c1: [150, 214, 70], c2: [70, 132, 34], band: [190, 40, 52], bands: [.3, .8, 1.3, 1.8], bw: .1, ba: .8, lip: [230, 244, 190], gloss: 1.2 }, { top: [120, 188, 70], mid: [160, 214, 100], bot: [200, 234, 150], tent: [110, 170, 60], tentTip: [230, 200, 40], collar: [196, 40, 52] }],
    aurora: ['burgundy', { c1: [120, 250, 200], c2: [104, 70, 214], band: [200, 160, 255], bands: [.25, .75, 1.25, 1.75], bw: .09, ba: .7, lip: [200, 250, 232], gloss: 1.8 }, { top: [150, 210, 196], mid: [194, 234, 224], bot: [224, 246, 240], tent: [120, 180, 170], tentTip: [86, 120, 170], collar: [170, 240, 214] }],
    frost: ['burgundy', { c1: [236, 248, 255], c2: [140, 190, 236], band: [96, 146, 206], bands: [.3, .9, 1.5], bw: .1, ba: .45, lip: [250, 254, 255], gloss: 2.3 }, { top: [186, 214, 236], mid: [220, 238, 250], bot: [240, 249, 255], tent: [160, 196, 228], tentTip: [110, 154, 202], collar: [226, 242, 254] }],
    cat: ['choco', { W: 2.6, turns: 3.8, Dd: .4, c1: [255, 184, 96], c2: [255, 236, 210], band: [170, 90, 34], bands: [.2, .55, .9, 1.25, 1.6, 1.95], bw: .12, ba: .85, lip: [255, 236, 210] }, { top: [226, 150, 80], mid: [244, 188, 120], bot: [255, 226, 190], tent: [214, 136, 70], tentTip: [255, 170, 170], collar: [255, 240, 220] }],
    stunt: ['burgundy', { c1: [38, 46, 104], c2: [10, 12, 36], band: [214, 28, 40], bands: [.25, .8, 1.35], bw: .1, ba: .92, lip: [255, 200, 0], gloss: 2.4 }, { top: [58, 64, 96], mid: [92, 100, 138], bot: [132, 140, 174], tent: [70, 78, 112], tentTip: [214, 28, 40], collar: [214, 28, 40] }]
  };
  for (const k in NT2) { ST[k] = mix(NT2[k][0], NT2[k][1]); SK[k] = NT2[k][2]; }
  const ALLSP = [...Object.keys(NT2), 'kustik', 'garden', 'achatina', 'grape', 'banana', 'rainbow', 'crystal', 'golden', ...Object.keys(NT)];
  const SIZE = { kustik: 420, achatina: 420, giant: 440, obsidian: 420, tiger: 420 }, R = { spr: {}, q: [], busy: false, still: {}, accImg: {}, st: { ret: 0, crawl: 0, phase: 0, lift: 0 }, mouse: { x: -1, y: -1 } };
  addEventListener('pointermove', e => { R.mouse.x = e.clientX; R.mouse.y = e.clientY; }, { passive: true });
  async function pump() {
    if (R.busy) return; R.busy = true;
    while (R.q.length) {
      const sp = R.q.shift(); if (R.spr[sp]) continue;
      try { const sh = await SNE.renderShell(ST[sp], SIZE[sp] || 360, true); const s = SNE.makeSnail(sp, sh); s.shellW = ['achatina', 'tiger', 'obsidian', 'lava'].includes(sp) ? 200 : sp === 'giant' ? 210 : 188; R.spr[sp] = s; } catch (e) { console.log('shell', sp, e); }
      upgrade(); if (R.onReady) R.onReady(sp);
      await new Promise(r => setTimeout(r, 30));
    }
    R.busy = false;
  }
  R.need = sp => { if (!R.spr[sp] && !R.q.includes(sp)) { R.q.unshift(sp); pump(); } };
  R.all = () => { for (const k of ALLSP) if (!R.spr[k] && !R.q.includes(k)) R.q.push(k); pump(); };
  accParts_();
  function accParts_() { }
  /* ---- аксессуары как картинки ---- */
  R.accImage = (acc, key) => {
    const k = key + JSON.stringify(acc || {}); if (R.accImg[k]) return R.accImg[k];
    const p = accParts(acc || {}), body = key === 'shl' ? p.shd : key === 'hat' ? p.hat : (acc && acc.jew === 'glasses' ? '' : p.jw);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" width="480" height="360">${body}</svg>`, im = new Image();
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); return R.accImg[k] = im;
  };
  /* ---- общая отрисовка улитки ---- */
  R.paint = (ctx, sp, x, y, k, o) => {
    const s = R.spr[sp]; o = o || {};
    if (!s) { try { R.need(sp); } catch (e) { } return null; }
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    let res; const tint = o.tint;
    const col = SP[sp] ? SP[sp].col.t : '';
    if (tint || ['rainbow', 'crystal', 'gold', 'ghost', 'galaxy', 'lava', 'amber', 'sakura', 'moon', 'sun', 'festive', 'newyear', 'aurora', 'frost', 'pearl', 'ruby'].includes(col) || o.sick) {
      const oc = R.off || (R.off = document.createElement('canvas')), W = 480, H = 330; if (oc.width !== W) { oc.width = W; oc.height = H; }
      const og = oc.getContext('2d'); og.setTransform(1, 0, 0, 1, 0, 0); og.clearRect(0, 0, W, H); og.translate(W / 2 + 22, H - 16);
      res = SNE.drawSnail(og, s, o);
      og.setTransform(1, 0, 0, 1, 0, 0); og.globalCompositeOperation = 'source-atop';
      if (col === 'rainbow') { const g = og.createLinearGradient(0, 0, W, H); ['rgba(255,80,110,.34)', 'rgba(255,190,70,.34)', 'rgba(255,240,100,.3)', 'rgba(110,220,140,.34)', 'rgba(90,190,255,.36)', 'rgba(170,130,255,.36)'].forEach((c, i) => g.addColorStop(i / 5, c)); og.fillStyle = g; og.fillRect(0, 0, W, H); }
      else if (col === 'crystal') { og.fillStyle = 'rgba(180,230,255,.2)'; og.fillRect(0, 0, W, H); const g = og.createLinearGradient(0, 0, W, 0); const sh = (Date.now() / 2600) % 1; g.addColorStop(Math.max(0, sh - .12), 'rgba(255,255,255,0)'); g.addColorStop(sh, 'rgba(255,255,255,.5)'); g.addColorStop(Math.min(1, sh + .12), 'rgba(255,255,255,0)'); og.fillStyle = g; og.fillRect(0, 0, W, H); }
      else if (col === 'moon') { og.fillStyle = 'rgba(200,220,255,.18)'; og.fillRect(0, 0, W, H); og.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 10; i++) { og.beginPath(); og.arc((i * 83 % W), (i * 47 % H), 1 + (i % 3), 0, 7); og.fill(); } }
      else if (col === 'sun') { const pu = .14 + .08 * Math.sin(Date.now() / 500); og.fillStyle = `rgba(255,200,60,${pu})`; og.fillRect(0, 0, W, H); }
      else if (col === 'festive') { og.fillStyle = 'rgba(255,230,120,.85)'; const tt = Date.now() / 300; for (let i = 0; i < 22; i++) { og.globalAlpha = .4 + .6 * Math.abs(Math.sin(tt + i * 2.1)); og.beginPath(); og.arc((i * 71 % W), (i * 59 % H), 1.4 + (i % 3) * .7, 0, 7); og.fill(); } og.globalAlpha = 1; }
      else if (col === 'newyear') { og.fillStyle = 'rgba(255,255,255,.14)'; og.fillRect(0, 0, W, H); og.fillStyle = 'rgba(255,255,255,.85)'; const tt = Date.now() / 900; for (let i = 0; i < 18; i++) { og.globalAlpha = .35 + .5 * Math.abs(Math.sin(tt + i * 1.7)); og.beginPath(); og.arc((i * 67 % W), (i * 41 % H), 1 + (i % 3) * .6, 0, 7); og.fill(); } og.globalAlpha = 1; }
      else if (col === 'aurora') { const gr = og.createLinearGradient(0, 0, W, H), ph = (Date.now() / 3000) % 1; gr.addColorStop(0, `hsla(${150 + ph * 120},90%,60%,.3)`); gr.addColorStop(1, `hsla(${270 - ph * 120},90%,60%,.3)`); og.fillStyle = gr; og.fillRect(0, 0, W, H); }
      else if (col === 'frost') { og.fillStyle = 'rgba(210,235,255,.22)'; og.fillRect(0, 0, W, H); og.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 16; i++) { og.beginPath(); og.arc((i * 89 % W), (i * 43 % H), .8 + (i % 3) * .6, 0, 7); og.fill(); } }
      else if (col === 'pearl') { og.fillStyle = 'rgba(255,240,250,.2)'; og.fillRect(0, 0, W, H); }
      else if (col === 'ruby') { const pu = .1 + .08 * Math.sin(Date.now() / 600); og.fillStyle = `rgba(255,30,80,${pu})`; og.fillRect(0, 0, W, H); }
      else if (col === 'ghost') { og.fillStyle = 'rgba(200,225,255,.22)'; og.fillRect(0, 0, W, H); og.globalCompositeOperation = 'destination-out'; og.fillStyle = 'rgba(0,0,0,.2)'; og.fillRect(0, 0, W, H); og.globalCompositeOperation = 'source-atop'; }
      else if (col === 'galaxy') { og.fillStyle = 'rgba(255,255,255,.9)'; const tt = Date.now() / 700; for (let i = 0; i < 26; i++) { const a = Math.sin(tt + i * 1.7) * .5 + .5; og.globalAlpha = a; og.beginPath(); og.arc((i * 97 % W), (i * 53 % H), 1 + (i % 3) * .6, 0, 7); og.fill(); } og.globalAlpha = 1; og.fillStyle = 'rgba(120,80,255,.14)'; og.fillRect(0, 0, W, H); }
      else if (col === 'lava') { const pu = .14 + .08 * Math.sin(Date.now() / 420); og.fillStyle = `rgba(255,110,20,${pu})`; og.fillRect(0, 0, W, H); }
      else if (col === 'amber') { og.fillStyle = 'rgba(255,170,40,.14)'; og.fillRect(0, 0, W, H); }
      else if (col === 'sakura') { og.fillStyle = 'rgba(255,170,200,.12)'; og.fillRect(0, 0, W, H); }
      else if (col === 'gold') { og.fillStyle = 'rgba(255,214,70,.16)'; og.fillRect(0, 0, W, H); }
      if (o.sick) { og.fillStyle = 'rgba(120,200,90,.34)'; og.fillRect(0, 0, W, H); }
      if (tint) { og.fillStyle = tint; og.fillRect(0, 0, W, H); }
      og.globalCompositeOperation = 'source-over';
      ctx.drawImage(oc, -W / 2 - 22, -H + 16);
    } else res = SNE.drawSnail(ctx, s, o);
    if (sp === 'cat' && res && R.cat) { try { R.cat(ctx, res, o); } catch (e) { } }
    if (sp === 'stunt' && res && R.stunt) { try { R.stunt(ctx, res, o); } catch (e) { } }
    ctx.restore(); return res;
  };
  /* ---- главная улитка в террариуме ---- */
  R.mount = (p, face) => {
    R.p = p.sp; R.face = face; R.acc = p.acc || {}; R.need(p.sp);
    const host = document.getElementById('snailHost'); if (!host) return;
    if (!R.spr[p.sp]) { if (!host.querySelector('.snload')) host.innerHTML = '<div class="snload"><i></i></div>'; R.cv = null; return; }
    if (!R.cv || !host.contains(R.cv)) {
      host.innerHTML = ''; const c = document.createElement('canvas'); c.className = 'sn rsmain'; host.appendChild(c); R.cv = c; R.ctx = c.getContext('2d'); R.fit();
    }
  };
  R.fit = () => { const c = R.cv; if (!c) return; const w = c.clientWidth || 180, h = c.clientHeight || 135, d = Math.min(devicePixelRatio || 1, 1.5); c.width = Math.round(w * d); c.height = Math.round(h * d); R.d = d; };
  addEventListener('resize', () => { clearTimeout(R.rt); R.rt = setTimeout(R.fit, 150); });
  let last = performance.now(), acc = 0;
  function loop(now) {
    requestAnimationFrame(loop); const dt = Math.min(.1, (now - last) / 1000); last = now; acc += dt; if (acc < .028) return; const dd = acc; acc = 0;
    if (!hasS()) return;
    if (R.spr[R.p] && (!R.cv || !R.cv.isConnected)) { R.cv = null; try { R.mount(P(), R.face); } catch (e) { } }
    if (!R.cv || !R.spr[R.p]) return;
    if (!R.cv.isConnected) { R.cv = null; return; }
    if (R.cv.width < 20) R.fit();
    const st = R.st, p = P(), f = R.face, sleep = p.sleep;
    const tgtRet = SS.hide ? 1 : sleep ? .82 : f === 'sick' ? .25 : 0;
    st.ret += (tgtRet - st.ret) * (1 - Math.exp(-dd * 6));
    st.crawl += ((SS.crawl ? 1 : 0) - st.crawl) * (1 - Math.exp(-dd * 5)); if (SS.crawl) st.phase = (st.phase + dd * .85) % 1;
    const tl = f === 'eat' ? -.9 : f === 'happy' ? .75 : f === 'sad' ? -.55 : f === 'sick' ? -.7 : sleep ? -.3 : 0; st.lift += (tl - st.lift) * (1 - Math.exp(-dd * 5));
    const c = R.cv, g = R.ctx, w = c.width, h = c.height, k = w / 440;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    const flipped = document.getElementById('snailbox').classList.contains('left'), rc = c.getBoundingClientRect();
    let look = null;
    if (R.mouse.x >= 0 && !sleep && st.ret < .3) { const px = (R.mouse.x - rc.left) / rc.width * w, py = (R.mouse.y - rc.top) / rc.height * h; let lx = (px - (w / 2 - 12 * k)) / k, ly = (py - (h - 14 * k)) / k; if (flipped) lx = -lx - 44; look = { x: lx + 22, y: ly }; }
    const t = now / 1000, res = R.paint(g, R.p, w / 2 - 12 * k, h - 14 * k, k, { t, crawl: st.crawl, phase: st.phase, ret: st.ret, lift: st.lift, look, lookAmt: .75, shadow: false, sick: f === 'sick', stage: (typeof stuntStage === 'function' ? stuntStage(p) : 0) });
    if (res) overlay(g, res, k, w / 2 - 12 * k, h - 14 * k, f, t);
    const sv = document.getElementById('snailHost');
  }
  function overlay(g, res, k, ox, oy, f, t) {
    g.save(); g.translate(ox, oy); g.scale(k, k);
    const acc = R.acc || {}, hd = res.head, mo = res.mouth;
    /* декор раковины */
    if (acc.shl) { const im = R.accImage(acc, 'shl'); if (im.complete) { g.save(); g.translate(res.shellC[0] + 3, res.shellC[1] + 2); g.rotate(-.1); g.scale(1.4, 1.4); g.drawImage(im, -105, -92, 240, 180); g.restore(); } }
    /* лицо */
    if (f === 'eat') { g.fillStyle = '#7a2638'; g.beginPath(); g.ellipse(mo[0] + 4, mo[1] + 2, 5, 2 + 3.5 * Math.abs(Math.sin(t * 9)), .3, 0, TAU); g.fill(); }
    else if (f === 'happy') { g.strokeStyle = '#3a2418'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.arc(mo[0] + 1, mo[1] - 3, 7, .15, Math.PI - .25); g.stroke(); g.fillStyle = 'rgba(255,120,150,.4)'; g.beginPath(); g.ellipse(hd[0] - 8, hd[1] + 12, 9, 5, 0, 0, TAU); g.fill(); }
    else if (f === 'sad' || f === 'sick') { g.strokeStyle = '#3a2418'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.arc(mo[0] + 1, mo[1] + 6, 6, Math.PI + .3, TAU - .3); g.stroke(); }
    else if (f === 'sleep') { g.fillStyle = 'rgba(255,255,255,.0)'; }
    if (f === 'sick') { g.fillStyle = 'rgba(130,210,255,.9)'; const sy = ((t * 30) % 20); g.beginPath(); g.ellipse(hd[0] + 22, hd[1] - 34 + sy, 4, 6, 0, 0, TAU); g.fill(); }
    /* очки на щупальцах, шляпа и украшения на голове */
    if (acc.jew === 'glasses' && res.tips) { g.strokeStyle = '#2a1a10'; g.lineWidth = 2.4; g.fillStyle = 'rgba(190,230,255,.35)'; res.tips.forEach(tp => { if (!tp) return; const x = tp.x != null ? tp.x : tp[0], y = tp.y != null ? tp.y : tp[1]; g.beginPath(); g.arc(x, y, 11, 0, TAU); g.fill(); g.stroke(); }); }
    if (acc.jew && acc.jew !== 'glasses') { const jm = R.accImage(acc, 'jw'); if (jm.complete) { g.save(); g.translate(hd[0] - 32, hd[1] - 8); g.rotate(.05); g.scale(1.3, 1.3); g.drawImage(jm, -186, -136, 240, 180); g.restore(); } }
    if (acc.hat) { const hm = R.accImage(acc, 'hat'); if (hm.complete) { g.save(); g.translate(hd[0] - 10, hd[1] - 21); g.rotate(.1); g.scale(1.25, 1.25); g.drawImage(hm, -193, -80, 240, 180); g.restore(); } }
    g.restore();
  }
  requestAnimationFrame(loop);
  /* ---- статичные картинки для карточек ---- */
  R.stillURL = (sp, o) => {
    o = o || {}; const key = sp + (o.face || ''); if (R.still[key]) return R.still[key]; if (!R.spr[sp]) return null;
    const c = document.createElement('canvas'); c.width = 520; c.height = 340; const g = c.getContext('2d'), k = 1.1;
    const res = R.paint(g, sp, 270, 318, k, { t: 1.2, crawl: .1, phase: .3, lift: o.face === 'happy' ? .6 : 0, look: { x: 400, y: -60 }, lookAmt: .6, shadow: true });
    const u = c.toDataURL('image/png'); R.still[key] = u; return u;
  };
  function upgrade() {
    document.querySelectorAll('.rsimg:not([data-up])').forEach(el => {
      const sp = el.dataset.sp, u = R.stillURL(sp, { face: el.dataset.face }); if (!u) return;
      const crawl = el.innerHTML.includes('class="sn crawl"'); el.dataset.up = 1; el.innerHTML = `<img class="sn ${crawl ? 'crawl' : ''}" alt="" src="${u}">`;
    });
  }
  R.upgrade = upgrade;
  new MutationObserver(() => { if (R.mq) return; R.mq = 1; requestAnimationFrame(() => { R.mq = 0; upgrade(); }); }).observe(document.documentElement, { childList: true, subtree: true });
  R.need('garden'); setTimeout(R.all, 1500);
  return R;
})();
function snailSVG(spId, o) { o = o || {}; return `<span class="rsimg" data-sp="${spId}" data-face="${o.face || ''}">${snailSVGold(spId, o)}</span>`; }
function accParts(acc){const sh=acc.shl;let shd='';
 if(sh==='stars')shd=[[84,82],[132,112],[110,70]].map(s=>`<path d="M${s[0]} ${s[1]-8}l2.4 5.6 6 .6-4.6 4 1.4 6-5.2-3.2-5.2 3.2 1.4-6-4.6-4 6-.6z" fill="#ffd93d" stroke="#e0a800" stroke-width="1"/>`).join('');
 if(sh==='garland')shd=[[60,90],[66,68],[84,52],[110,48],[134,58],[148,80]].map((s,i)=>`<circle cx="${s[0]}" cy="${s[1]}" r="6" fill="${['#ff8fb1','#ffd1dc','#fff'][i%3]}" stroke="#7bc47f" stroke-width="2"/>`).join('');
 if(sh==='gem')shd=`<path d="M106 88l14 12-14 20-14-20z" fill="#7be0ff" stroke="#2a9fd0" stroke-width="2"/><path d="M92 100h28M106 88l-5 12 5 20 5-20z" stroke="#fff" fill="none" stroke-width="1.4"/>`;
 if(sh==='ribbon')shd=`<path d="M66 104 Q106 76 148 98" fill="none" stroke="#ff7aa8" stroke-width="8" stroke-linecap="round"/><path d="M142 98l12-6-3 14z" fill="#ff7aa8"/>`;
 let hat='';const h=acc.hat;
 if(h==='straw')hat=`<ellipse cx="193" cy="80" rx="31" ry="7" fill="#e8c26a"/><path d="M174 80 Q176 56 193 56 Q210 56 212 80Z" fill="#f3d98c"/><rect x="175" y="71" width="36" height="5" fill="#e87fa0"/>`;
 if(h==='party')hat=`<path d="M176 82 L193 36 L210 82Z" fill="#7bc8ff" stroke="#3a8fd0" stroke-width="2"/><circle cx="188" cy="64" r="3" fill="#ffd93d"/><circle cx="198" cy="72" r="3" fill="#ff7aa8"/><circle cx="193" cy="34" r="5" fill="#ff7aa8"/>`;
 if(h==='crown')hat=`<path d="M174 82 L174 56 L184 68 L193 50 L202 68 L212 56 L212 82Z" fill="#ffd93d" stroke="#c99a00" stroke-width="2.4" stroke-linejoin="round"/><circle cx="193" cy="72" r="3" fill="#ff5a7a"/>`;
 if(h==='mushhat')hat=`<path d="M170 82 Q172 52 193 52 Q214 52 216 82Z" fill="#e9494e"/><circle cx="182" cy="66" r="4" fill="#fff"/><circle cx="198" cy="62" r="5" fill="#fff"/><circle cx="208" cy="74" r="3" fill="#fff"/>`;
 if(h==='top')hat=`<rect x="177" y="40" width="32" height="40" fill="#2f2a3a"/><ellipse cx="193" cy="80" rx="26" ry="6" fill="#2f2a3a"/><rect x="177" y="68" width="32" height="6" fill="#e87fa0"/>`;
 let jw='';const j=acc.jew;
 if(j==='bow')jw=`<path d="M186 134 l-14 -9 v18z M186 134 l14 -9 v18z" fill="#ff7aa8" stroke="#c4467a" stroke-width="1.6"/><circle cx="186" cy="134" r="4" fill="#c4467a"/>`;
 if(j==='bandana')jw=`<path d="M158 128 Q186 140 214 128 L190 154Z" fill="#e5586b" stroke="#b03040" stroke-width="2"/><circle cx="188" cy="138" r="2" fill="#fff"/><circle cx="196" cy="136" r="2" fill="#fff"/>`;
 if(j==='flowerj')jw=[0,1,2,3,4].map(i=>`<circle cx="${186+Math.cos(i*1.256)*8}" cy="${134+Math.sin(i*1.256)*8}" r="4.5" fill="#ff8fb1"/>`).join('')+`<circle cx="186" cy="134" r="4" fill="#ffd93d"/>`;
 if(j==='glasses')jw=`<circle cx="183" cy="102" r="10" fill="#bfeaff55" stroke="#3b2a20" stroke-width="2.2"/><circle cx="202" cy="102" r="10" fill="#bfeaff55" stroke="#3b2a20" stroke-width="2.2"/><path d="M193 102h-1" stroke="#3b2a20" stroke-width="2.2"/>`;
 if(j==='pearls')jw=[0,1,2,3,4,5,6].map(i=>`<circle cx="${160+i*9}" cy="${134+Math.sin(i/6*Math.PI)*12}" r="4" fill="#fff" stroke="#cfc3d8" stroke-width="1.2"/>`).join('');
 if(sh==='lights')shd=[[62,92],[72,70],[90,54],[112,50],[134,60],[148,82]].map((s,i)=>`<circle cx="${s[0]}" cy="${s[1]}" r="5" fill="${['#ffd93d','#ff7aa8','#7be0ff'][i%3]}"/><circle cx="${s[0]}" cy="${s[1]}" r="9" fill="${['#ffd93d','#ff7aa8','#7be0ff'][i%3]}" opacity=".3"/>`).join('')+`<path d="M62 92 Q72 70 90 54 Q112 44 134 60 Q148 70 148 82" fill="none" stroke="#3a5a3a" stroke-width="1.4"/>`;
 if(sh==='flag')shd=`<rect x="104" y="40" width="3" height="48" fill="#6a4a2a"/><path d="M107 42 L138 52 L107 62Z" fill="#e8283a" stroke="#8a1020" stroke-width="1.5"/>`;
 if(sh==='snowfl')shd=[[82,80,9],[120,66,7],[126,104,10],[96,108,6]].map(s=>`<g stroke="#e8f6ff" stroke-width="2" stroke-linecap="round"><path d="M${s[0]-s[2]} ${s[1]}h${s[2]*2}M${s[0]} ${s[1]-s[2]}v${s[2]*2}M${s[0]-s[2]*.7} ${s[1]-s[2]*.7}l${s[2]*1.4} ${s[2]*1.4}M${s[0]+s[2]*.7} ${s[1]-s[2]*.7}l${-s[2]*1.4} ${s[2]*1.4}"/></g>`).join('');
 if(sh==='paint')shd=`<path d="M70 96 Q90 60 112 80 T150 70" fill="none" stroke="#ff7aa8" stroke-width="5" stroke-linecap="round"/><path d="M72 108 Q96 84 118 100 T148 92" fill="none" stroke="#7be0ff" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="56" r="4" fill="#ffd93d"/><circle cx="130" cy="86" r="4" fill="#9be08a"/>`;
 if(h==='cap')hat=`<path d="M174 82 Q176 56 193 56 Q210 56 212 82Z" fill="#3a78d8"/><path d="M200 80 Q226 76 232 84 Q214 88 200 84Z" fill="#2a58a8"/><circle cx="193" cy="56" r="3" fill="#fff"/>`;
 if(h==='grad')hat=`<path d="M176 74 L193 66 L210 74 L210 82 Q193 90 176 82Z" fill="#2a2a3a"/><path d="M164 62 L193 48 L222 62 L193 76Z" fill="#33334a" stroke="#1a1a28" stroke-width="1.6"/><path d="M193 62 L218 66 L218 80" fill="none" stroke="#ffd93d" stroke-width="2"/><circle cx="218" cy="82" r="3.5" fill="#ffd93d"/>`;
 if(h==='wizard')hat=`<path d="M172 82 Q190 74 196 30 Q206 62 218 80 Q196 90 172 82Z" fill="#5a3ab0" stroke="#3a2280" stroke-width="2"/><ellipse cx="195" cy="82" rx="30" ry="6" fill="#4a2a98"/><path d="M190 56l2 5 5 .6-4 3.6 1 5-4-2.6-4 2.6 1-5-4-3.6 5-.6z" fill="#ffd93d"/>`;
 if(h==='santa')hat=`<path d="M174 82 Q176 50 206 56 Q222 60 226 76 Q210 62 200 72 Q198 82 190 84Z" fill="#e8283a"/><rect x="170" y="78" width="46" height="9" rx="4.5" fill="#fff"/><circle cx="226" cy="76" r="6" fill="#fff"/>`;
 if(j==='heart')jw=`<path d="M186 146 C170 134 172 122 180 122 C184 122 186 126 186 128 C186 126 188 122 192 122 C200 122 202 134 186 146Z" fill="#ff5a8a" stroke="#c42a5a" stroke-width="1.6"/><ellipse cx="180" cy="126" rx="3" ry="2" fill="#fff" opacity=".7"/>`;
 if(j==='medal')jw=`<path d="M176 122 L186 140 L196 122" fill="none" stroke="#3a78d8" stroke-width="5"/><circle cx="186" cy="146" r="9" fill="#ffd93d" stroke="#c99a00" stroke-width="2"/><path d="M186 140l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5z" fill="#c99a00"/>`;
 if(j==='bell')jw=`<path d="M158 128 Q186 140 214 128" fill="none" stroke="#e8283a" stroke-width="4"/><path d="M178 138 Q178 128 186 128 Q194 128 194 138Z" fill="#ffd93d" stroke="#c99a00" stroke-width="1.6"/><circle cx="186" cy="140" r="2.4" fill="#8a5a00"/>`;
 if(j==='butterfly')jw=`<path d="M186 134 C170 118 160 132 172 142 C176 146 184 140 186 136 C188 140 196 146 200 142 C212 132 202 118 186 134Z" fill="#9a6bff" stroke="#5a2ab0" stroke-width="1.6"/><circle cx="178" cy="132" r="3" fill="#fff" opacity=".7"/><circle cx="196" cy="132" r="3" fill="#fff" opacity=".7"/>`;
 if(h==='crown')hat=`<path d="M170 82 L172 54 L182 68 L193 48 L204 68 L214 54 L216 82Z" fill="#ffd93d" stroke="#b07a00" stroke-width="2"/><rect x="170" y="78" width="46" height="8" rx="3" fill="#f0b820" stroke="#b07a00" stroke-width="1.6"/><circle cx="193" cy="52" r="3.4" fill="#e8283a"/><circle cx="173" cy="58" r="2.6" fill="#4dd2ff"/><circle cx="213" cy="58" r="2.6" fill="#7bff8a"/><circle cx="193" cy="82" r="2.6" fill="#e8283a"/>`;
 if(h==='halo')hat=`<ellipse cx="193" cy="56" rx="26" ry="7" fill="none" stroke="#ffe27a" stroke-width="5"/><ellipse cx="193" cy="56" rx="26" ry="7" fill="none" stroke="#fff6c0" stroke-width="2"/><ellipse cx="193" cy="56" rx="30" ry="10" fill="#ffe27a" opacity=".25"/>`;
 if(h==='wreath')hat=`<path d="M168 80 Q193 64 218 80" fill="none" stroke="#4aa94a" stroke-width="6" stroke-linecap="round"/>`+[[174,76,'#ff7aa8'],[184,70,'#ffd93d'],[194,68,'#fff'],[204,70,'#ff7aa8'],[213,76,'#ffd93d']].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5.5" fill="${p[2]}" stroke="#0003" stroke-width="1"/><circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#ff9a3c"/>`).join('');
 if(j==='dstar')jw=`<path d="M158 124 Q186 136 214 124" fill="none" stroke="#c99a00" stroke-width="2.4"/><path d="M186 132 l5 11 12 1.4-9 8 2.6 12-10.6-6-10.6 6 2.6-12-9-8 12-1.4z" fill="#ffd93d" stroke="#b07a00" stroke-width="1.8"/><circle cx="186" cy="148" r="2.6" fill="#fff" opacity=".8"/>`;
 if(j==='ribbon')jw=`<path d="M170 124 L202 146 L194 150 L164 130Z" fill="#e8283a" stroke="#8a1020" stroke-width="1.6"/><circle cx="198" cy="150" r="9" fill="#ffd93d" stroke="#b07a00" stroke-width="2"/><path d="M198 143l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5z" fill="#b07a00"/>`;
 if(sh==='wings')shd=`<g stroke="#9ab8e0" stroke-width="1.6"><path d="M76 84 Q50 40 38 58 Q42 66 52 66 Q44 72 50 82 Q60 86 68 82Z" fill="#fff"/><path d="M106 70 Q96 30 80 38 Q82 48 90 50 Q84 58 90 66Z" fill="#f4faff"/></g>`;
 if(sh==='candy')shd=[[84,66,'#ff7aa8'],[112,54,'#7bd8ff'],[134,72,'#ffd93d']].map(p=>`<rect x="${p[0]-1.5}" y="${p[1]}" width="3" height="22" fill="#e8e0d0"/><circle cx="${p[0]}" cy="${p[1]}" r="10" fill="${p[2]}" stroke="#0003" stroke-width="1.4"/><path d="M${p[0]-7} ${p[1]} a7 7 0 0 1 14 0 M${p[0]-4} ${p[1]} a4 4 0 0 1 8 0" fill="none" stroke="#fff" stroke-width="2"/>`).join('');
 if(sh==='gems')shd=[[78,92,'#e8283a'],[100,64,'#4dd2ff'],[128,58,'#7bff8a'],[146,84,'#c77dff']].map(p=>`<path d="M${p[0]} ${p[1]-9} L${p[0]+8} ${p[1]} L${p[0]} ${p[1]+9} L${p[0]-8} ${p[1]}Z" fill="${p[2]}" stroke="#fff" stroke-width="1.6"/><path d="M${p[0]-8} ${p[1]} L${p[0]+8} ${p[1]} M${p[0]} ${p[1]-9} L${p[0]} ${p[1]+9}" stroke="#fff6" stroke-width="1"/>`).join('');
 if(typeof NYACC!=='undefined'){const o=NYACC(acc);if(o.hat)hat=o.hat;if(o.jew)jw=o.jew;if(o.shl)shd=o.shl}
 return{shd,hat,jw}}

