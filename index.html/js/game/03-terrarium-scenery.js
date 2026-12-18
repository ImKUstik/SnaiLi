/* ====== ДЖУНГЛИ: фон страницы и террариум ====== */
const TAU = Math.PI * 2;

/* ====== НОВЫЕ КАРТЫ ====== */
const ALT = (function () {
  const A = {};
  const palm = (c, x, y, h, dir, R) => { c.strokeStyle = '#7a5a36'; c.lineCap = 'round'; c.lineWidth = 11; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dir * h * .12, y - h * .55, x + dir * h * .26, y - h); c.stroke(); const tx = x + dir * h * .26, ty = y - h; for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + (k - 3.5) * .5; c.strokeStyle = k % 2 ? '#2f9a56' : '#3fb868'; c.lineWidth = 7; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * h * .28, ty + Math.sin(a) * h * .28 - h * .12, tx + Math.cos(a) * h * .5, ty + Math.sin(a) * h * .5 + h * .14); c.stroke(); } };
  const pine = (c, x, y, h, w, snow) => { for (let k = 0; k < 3; k++) { const yy = y - h * (.28 * k), ww = w * (1 - k * .22), hh = h * .5; c.fillStyle = '#2d6a5a'; c.beginPath(); c.moveTo(x - ww, yy); c.lineTo(x, yy - hh); c.lineTo(x + ww, yy); c.closePath(); c.fill(); if (snow) { c.fillStyle = '#f4f9ff'; c.beginPath(); c.moveTo(x - ww * .55, yy - hh * .45); c.lineTo(x, yy - hh); c.lineTo(x + ww * .55, yy - hh * .45); c.closePath(); c.fill(); } } c.fillStyle = '#5a3a2e'; c.fillRect(x - 3, y, 6, 10); };
  const crystal = (c, x, y, h, w, col, glow) => { c.save(); if (glow) { c.shadowColor = col; c.shadowBlur = 18; } const g = c.createLinearGradient(x, y - h, x, y); g.addColorStop(0, '#fff'); g.addColorStop(.25, col); g.addColorStop(1, 'rgba(40,30,100,.9)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w * .35, y - h * .75); c.lineTo(x, y - h); c.lineTo(x + w * .35, y - h * .75); c.lineTo(x + w / 2, y); c.closePath(); c.fill(); c.restore(); };
  const blossom = (c, x, y, r, R) => { c.fillStyle = ['#ffb7d0', '#ff9ec0', '#ffd3e3', '#ffc4dc'][Math.floor(R() * 4)]; for (let k = 0; k < 5; k++) { const a = k * 1.2566; c.beginPath(); c.arc(x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6, r * .55, 0, TAU); c.fill(); } c.fillStyle = '#ffe36a'; c.beginPath(); c.arc(x, y, r * .25, 0, TAU); c.fill(); };
  A.back = function (c, id, W, H, R) {
    const gy = H * .8; let g;
    if (id === 'beach') {
      g = c.createLinearGradient(0, H * .4, 0, gy); g.addColorStop(0, '#1c8fb8'); g.addColorStop(1, '#5fd4e0'); c.fillStyle = g; c.fillRect(0, H * .4, W, gy - H * .4 + 10);
      g = c.createRadialGradient(W * .72, H * .24, 0, W * .72, H * .24, H * .3); g.addColorStop(0, 'rgba(255,252,210,1)'); g.addColorStop(.25, 'rgba(255,230,150,.55)'); g.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; for (let r = 0; r < 7; r++) { const y = H * .45 + r * H * .048; c.beginPath(); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + Math.sin(x * .04 + r * 1.3) * 3); c.stroke(); }
      palm(c, W * .12, gy + 8, H * .55, 1, R); palm(c, W * .9, gy + 8, H * .48, -1, R);
    } else if (id === 'snow') {
      [[.15, .5, '#b9d3ea'], [.5, .62, '#a7c6e2'], [.85, .48, '#bcd6ec']].forEach(([px, hh, col]) => { c.fillStyle = col; c.beginPath(); c.moveTo(W * (px - .32), gy); c.lineTo(W * px, H * (.8 - hh)); c.lineTo(W * (px + .32), gy); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(W * (px - .08), H * (.8 - hh * .78)); c.lineTo(W * px, H * (.8 - hh)); c.lineTo(W * (px + .08), H * (.8 - hh * .78)); c.closePath(); c.fill(); });
      for (let i = 0; i < 9; i++) pine(c, W * ((i + .4 + R() * .3) / 9), gy + 2 + R() * 10, H * (.22 + R() * .2), W * .04, true);
      c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { c.globalAlpha = .5 + R() * .5; c.beginPath(); c.arc(R() * W, R() * H * .85, 1.2 + R() * 2, 0, TAU); c.fill(); } c.globalAlpha = 1;
    } else if (id === 'sakura') {
      for (let i = 0; i < 6; i++) { const x = W * ((i + .5) / 6) + (R() - .5) * 30, h = H * (.42 + R() * .18); c.strokeStyle = '#4a2e28'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, gy + 6); c.quadraticCurveTo(x + (R() - .5) * 30, gy - h * .5, x + (R() - .5) * 20, gy - h); c.stroke(); for (let k = 0; k < 9; k++) { c.globalAlpha = .7 + R() * .25; c.fillStyle = ['#ffb7d0', '#ff9ec0', '#ffd3e3'][k % 3]; c.beginPath(); c.arc(x + (R() - .5) * W * .16, gy - h + (R() - .5) * H * .14, W * (.03 + R() * .03), 0, TAU); c.fill(); } c.globalAlpha = 1; }
      for (let i = 0; i < 70; i++) { c.globalAlpha = .55 + R() * .4; c.fillStyle = '#ffd0e0'; c.beginPath(); c.ellipse(R() * W, R() * H * .85, 3 + R() * 2.5, 1.8, R() * 3, 0, TAU); c.fill(); } c.globalAlpha = 1;
    } else if (id === 'track') {
      /* трибуны, прожекторы, баннер */
      g = c.createLinearGradient(0, H * .3, 0, gy); g.addColorStop(0, '#1a1f44'); g.addColorStop(1, '#2c3566'); c.fillStyle = g; c.fillRect(0, H * .38, W, gy - H * .38);
      for (let r = 0; r < 5; r++) { c.fillStyle = r % 2 ? '#2a2f5c' : '#343b70'; c.fillRect(0, H * (.42 + r * .07), W, H * .07); for (let i = 0; i < 70; i++) { c.fillStyle = ['#ff5a6a', '#ffd24d', '#7ad8ff', '#fff', '#9be08a'][Math.floor(R() * 5)]; c.globalAlpha = .75; c.beginPath(); c.arc(R() * W, H * (.45 + r * .07) + R() * H * .04, 2.2, 0, TAU); c.fill(); } c.globalAlpha = 1; }
      for (let k = 0; k < 4; k++) { const x = W * (.12 + k * .25); c.fillStyle = '#555c78'; c.fillRect(x - 3, H * .12, 6, H * .3); g = c.createRadialGradient(x, H * .12, 0, x, H * .12, H * .3); g.addColorStop(0, 'rgba(255,250,220,.95)'); g.addColorStop(.2, 'rgba(255,240,180,.4)'); g.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = g; c.fillRect(x - H * .3, 0, H * .6, H * .5); }
      const bw = W * .5, bx = (W - bw) / 2, by = H * .26, n = 14, cs = bw / n; c.fillStyle = '#10142e'; c.fillRect(bx - 4, by - 4, bw + 8, cs * 2 + 8); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? '#fff' : '#111'; c.fillRect(bx + i * cs, by + j * cs, cs, cs); }
      c.fillStyle = '#d3262e'; c.fillRect(0, gy - 6, W, 6); c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) if (i % 2) c.fillRect(i * W / 40, gy - 6, W / 40, 6);
    } else if (id === 'autumn') {
      for (let i = 0; i < 7; i++) { const x = W * ((i + .5) / 7) + (R() - .5) * 30, h = H * (.4 + R() * .2); c.strokeStyle = '#3a2216'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, gy + 6); c.lineTo(x + (R() - .5) * 20, gy - h); c.stroke(); for (let k = 0; k < 14; k++) { c.globalAlpha = .75; c.fillStyle = ['#e8731c', '#d4421c', '#f2b52a', '#b8501c'][Math.floor(R() * 4)]; c.beginPath(); c.arc(x + (R() - .5) * 90, gy - h + (R() - .5) * 70, 12 + R() * 14, 0, TAU); c.fill() } }
      c.globalAlpha = 1; for (let i = 0; i < 40; i++) { c.fillStyle = ['#e8731c', '#d4421c', '#f2b52a'][i % 3]; c.beginPath(); c.ellipse(R() * W, R() * H * .85, 4, 2.2, R() * 3, 0, TAU); c.fill() }
    } else if (id === 'desert') {
      g = c.createRadialGradient(W * .75, H * .2, 0, W * .75, H * .2, H * .3); g.addColorStop(0, 'rgba(255,250,200,1)'); g.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      [[.2, '#e8c88a'], [.6, '#dcb878'], [.95, '#e9cf98']].forEach(([px, col], i) => { c.fillStyle = col; c.beginPath(); c.moveTo(W * (px - .4), gy); c.quadraticCurveTo(W * px, H * (.42 + i * .05), W * (px + .4), gy); c.fill() });
      for (let i = 0; i < 4; i++) { const x = W * (.12 + R() * .76), h = H * (.14 + R() * .12); c.fillStyle = '#3f8a4a'; c.fillRect(x - 6, gy - h, 12, h); c.fillRect(x - 20, gy - h * .7, 8, h * .3); c.fillRect(x - 20, gy - h * .7, 14, 6); c.fillRect(x + 12, gy - h * .55, 8, h * .25); c.fillRect(x + 6, gy - h * .55, 14, 6) }
      palm(c, W * .86, gy + 8, H * .5, -1, R); c.fillStyle = 'rgba(40,150,190,.8)'; c.beginPath(); c.ellipse(W * .68, gy + 4, W * .12, H * .02, 0, 0, TAU); c.fill();
    } else if (id === 'swamp') {
      g = c.createLinearGradient(0, H * .3, 0, H); g.addColorStop(0, 'rgba(180,220,150,0)'); g.addColorStop(1, 'rgba(150,200,120,.4)'); c.fillStyle = g; c.fillRect(0, H * .3, W, H * .7);
      for (let i = 0; i < 6; i++) { const x = W * ((i + .5) / 6) + (R() - .5) * 30, h = H * (.5 + R() * .25); c.strokeStyle = '#1e2a18'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, gy + 6); c.quadraticCurveTo(x + 20, gy - h * .5, x - 8, gy - h); c.stroke(); for (let k = 0; k < 5; k++) { c.strokeStyle = 'rgba(120,160,90,.7)'; c.lineWidth = 3; c.beginPath(); const lx = x - 8 + (R() - .5) * 60; c.moveTo(lx, gy - h + R() * 30); c.quadraticCurveTo(lx + 3, gy - h * .6, lx - 2, gy - h * .25); c.stroke() } }
      for (let i = 0; i < 14; i++) { c.fillStyle = '#7aa04a'; c.beginPath(); c.ellipse(R() * W, gy + 2 + R() * 10, 18, 5, 0, 0, TAU); c.fill() }
      for (let i = 0; i < 6; i++) { c.fillStyle = '#4a2a14'; c.fillRect(W * (.1 + R() * .8) - 2, gy - 24 - R() * 20, 4, 30); }
      c.fillStyle = 'rgba(255,255,170,.9)'; for (let i = 0; i < 12; i++) { c.globalAlpha = .4 + R() * .6; c.beginPath(); c.arc(R() * W, H * (.3 + R() * .5), 2.4, 0, TAU); c.fill() } c.globalAlpha = 1;
    } else if (id === 'volcano') {
      c.fillStyle = '#1a0e0c'; c.beginPath(); c.moveTo(W * .15, gy); c.lineTo(W * .45, H * .28); c.lineTo(W * .55, H * .28); c.lineTo(W * .85, gy); c.fill();
      g = c.createRadialGradient(W * .5, H * .26, 0, W * .5, H * .26, H * .3); g.addColorStop(0, 'rgba(255,200,80,.95)'); g.addColorStop(.3, 'rgba(255,100,30,.55)'); g.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#ff7a20'; c.lineWidth = 5; c.lineCap = 'round'; [[.5, .3, .45, .7], [.52, .3, .6, .75], [.48, .3, .36, .72]].forEach(a => { c.beginPath(); c.moveTo(W * a[0], H * a[1]); c.quadraticCurveTo(W * (a[0] + a[2]) / 2 + 8, H * .5, W * a[2], gy); c.stroke() });
      c.fillStyle = 'rgba(70,60,60,.5)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(W * (.48 + R() * .1), H * (.2 - i * .03), 20 + i * 8, 0, TAU); c.fill() }
      c.fillStyle = '#ffa040'; for (let i = 0; i < 30; i++) { c.globalAlpha = .4 + R() * .6; c.beginPath(); c.arc(R() * W, R() * H * .8, 1.5 + R() * 1.5, 0, TAU); c.fill() } c.globalAlpha = 1;
    } else if (id === 'cave') {
      for (let i = 0; i < 13; i++) { const x = (i + R() * .6) / 13 * W, h = H * (.08 + R() * .28), w = W * (.03 + R() * .03); c.fillStyle = i % 2 ? '#1a1440' : '#2a2060'; c.beginPath(); c.moveTo(x - w, -2); c.lineTo(x + w * .2, h); c.lineTo(x + w, -2); c.closePath(); c.fill(); }
      for (let i = 0; i < 10; i++) crystal(c, W * (R()), gy + 6, H * (.08 + R() * .14), W * (.03 + R() * .02), ['#8fb4ff', '#c59bff', '#7ae6ff'][i % 3], true);
    }
  };
  A.front = function (f, id, W, H, R) {
    if (id === 'beach') { for (let i = 0; i < 4; i++) { f.strokeStyle = i % 2 ? '#2f9a56' : '#3fb868'; f.lineWidth = 9; f.lineCap = 'round'; f.beginPath(); f.moveTo(i < 2 ? -6 : W + 6, H * (.05 + (i % 2) * .1)); f.quadraticCurveTo(i < 2 ? W * .1 : W * .9, H * (.1 + (i % 2) * .12), i < 2 ? W * .2 : W * .8, H * (.3 + (i % 2) * .08)); f.stroke(); } f.fillStyle = '#e8cf94'; f.beginPath(); f.ellipse(W * .05, H, W * .18, H * .06, 0, 0, TAU); f.ellipse(W * .95, H, W * .18, H * .06, 0, 0, TAU); f.fill(); }
    else if (id === 'snow') { f.fillStyle = '#f4f9ff'; f.beginPath(); f.ellipse(W * .04, H, W * .2, H * .09, 0, 0, TAU); f.ellipse(W * .96, H, W * .22, H * .1, 0, 0, TAU); f.fill(); f.fillStyle = '#d6e8f7'; f.beginPath(); f.ellipse(W * .1, H * 1.01, W * .12, H * .05, 0, 0, TAU); f.fill(); }
    else if (id === 'sakura') { for (let s = 0; s < 2; s++) { const sx = s ? W : 0, dir = s ? -1 : 1; f.strokeStyle = '#4a2e28'; f.lineWidth = 8; f.lineCap = 'round'; f.beginPath(); f.moveTo(sx, H * .06); f.quadraticCurveTo(sx + dir * W * .12, H * .1, sx + dir * W * .26, H * .2); f.stroke(); for (let k = 0; k < 14; k++) blossom(f, sx + dir * (W * .03 + k * W * .018), H * (.07 + k * .01) + (R() - .5) * 18, 7 + R() * 5, R); } }
    else if (id === 'track') { for (let s = 0; s < 2; s++) { const sx = s ? W * .93 : W * .03; for (let k = 0; k < 3; k++) { f.fillStyle = '#16161a'; f.beginPath(); f.ellipse(sx + 18, H * (.98 - k * .045), 26, 11, 0, 0, TAU); f.fill(); f.strokeStyle = k % 2 ? '#d3262e' : '#fff'; f.lineWidth = 3; f.beginPath(); f.ellipse(sx + 18, H * (.98 - k * .045), 26, 11, 0, 0, TAU); f.stroke(); } } f.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) f.fillRect(W * (.04 + i * .11), H * .93, W * .06, 4); }
    else if (id === 'cave') { crystal(f, W * .05, H * 1.01, H * .38, W * .08, '#8fb4ff', true); crystal(f, W * .12, H * 1.01, H * .24, W * .06, '#c59bff', true); crystal(f, W * .95, H * 1.01, H * .34, W * .08, '#c59bff', true); crystal(f, W * .88, H * 1.01, H * .22, W * .06, '#7ae6ff', true); }
  };
  return A;
})();
const TS = (function () {

  const TH = {
    forest: { sky: ['#0d4a33', '#2f8a56', '#6cc77a'], gnd: ['#6a4a2c', '#2e1f12'], moss: '#4f9a42', leaf: [0, 1, 2, 3], ray: '255,246,190' },
    tropic: { sky: ['#06513f', '#1fa56c', '#8be59a'], gnd: ['#7a5430', '#33200f'], moss: '#59b84c', leaf: [1, 3, 4, 5], ray: '255,238,170' },
    flower: { sky: ['#2a7a52', '#6cc97a', '#d9f2a8'], gnd: ['#86603a', '#3a2614'], moss: '#7cc552', leaf: [1, 3, 4], ray: '255,250,205' },
    magic: { sky: ['#140c3a', '#4a2a8c', '#9a6ad8'], gnd: ['#3b2c6a', '#150e30'], moss: '#7a5ad0', leaf: [5, 2, 0], ray: '210,180,255' },
    night: { sky: ['#04121c', '#0b3a44', '#1c6a66'], gnd: ['#2c2a24', '#0f0d0a'], moss: '#2f7a62', leaf: [2, 5, 0], ray: '170,210,255' },
    sakura: { sky: ['#7a2a52', '#d9709a', '#ffd0e0'], gnd: ['#8a5a4a', '#3a2018'], moss: '#9acb6a', leaf: [1, 3, 4], ray: '255,225,235' },
    beach: { sky: ['#0c6a8a', '#37b8d0', '#ffe9b0'], gnd: ['#e8cf94', '#a98b52'], moss: '#6dc15a', leaf: [1, 3, 4], ray: '255,240,190' },
    snow: { sky: ['#1a3f6a', '#6aa6d8', '#e6f4ff'], gnd: ['#e8f2ff', '#9fb8d0'], moss: '#cfe6f5', leaf: [2, 5, 0], ray: '235,245,255' },
    track: { sky: ['#0a0e2c', '#2a3a7a', '#e8845a'], gnd: ['#3c3f48', '#14151a'], moss: '#8a8f9a', leaf: [5, 2, 0], ray: '255,240,200' },
    autumn: { sky: ['#5a2a14', '#c9742a', '#ffd89a'], gnd: ['#7a4a2a', '#2e1a0c'], moss: '#b8742a', leaf: [0, 1, 4], ray: '255,226,170' },
    desert: { sky: ['#2a7ab8', '#8fd0ea', '#ffe8b8'], gnd: ['#e6c88a', '#9c7a3e'], moss: '#8fa84a', leaf: [1, 3, 4], ray: '255,240,190' },
    swamp: { sky: ['#0e2a22', '#2a5a3a', '#8ab070'], gnd: ['#3a3a22', '#141408'], moss: '#6a8a3a', leaf: [1, 3, 5], ray: '220,255,180' },
    volcano: { sky: ['#1a0a0a', '#6a1a0a', '#ff7a2a'], gnd: ['#2c2220', '#0c0808'], moss: '#8a3a1a', leaf: [0, 5, 2], ray: '255,170,90' },
    cave: { sky: ['#0a0a2a', '#2a1a6a', '#5a3ab0'], gnd: ['#2a2050', '#0e0a24'], moss: '#6a8aff', leaf: [5, 2, 0], ray: '180,200,255' }
  };
  const T = { w: 0, h: 0 };
  function size(cv, w, h, d) { if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return g; }
  function blob(c, x, y, rx, ry, col, a) { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); c.globalAlpha = 1; }
  T.draw = function (tod, w) {
    const terr = document.getElementById('terr'); if (!terr) return;
    const W = terr.clientWidth || 600, H = terr.clientHeight || 450, d = Math.min(devicePixelRatio || 1, 1.5); T.w = W; T.h = H;
    const id = hasS() ? terrBase(S.terr) : 'forest', alt = ['sakura', 'beach', 'snow', 'cave', 'track', 'autumn', 'desert', 'swamp', 'volcano'].includes(id), th = TH[id] || TH.forest, R = lcg(id.length * 97 + 5), night = id === 'night' || tod === 'night';
    const c = size(document.getElementById('tbg'), W, H, d);
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, th.sky[0]); g.addColorStop(.5, th.sky[1]); g.addColorStop(1, th.sky[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    /* свет */
    if (!night) { g = c.createRadialGradient(W * .75, -H * .1, 0, W * .75, -H * .1, W * .9); g.addColorStop(0, 'rgba(255,252,210,.8)'); g.addColorStop(.35, 'rgba(220,255,180,.28)'); g.addColorStop(1, 'rgba(200,255,180,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    else { g = c.createRadialGradient(W * .78, H * .14, 0, W * .78, H * .14, W * .22); g.addColorStop(0, 'rgba(255,250,220,.95)'); g.addColorStop(.25, 'rgba(240,248,255,.5)'); g.addColorStop(1, 'rgba(160,200,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(W * .78, H * .14, W * .22, 0, TAU); c.fill(); c.fillStyle = '#fffbe8'; c.beginPath(); c.arc(W * .78, H * .14, W * .035, 0, TAU); c.fill(); for (let i = 0; i < 40; i++) { c.globalAlpha = .3 + R() * .6; c.fillStyle = '#fff'; c.fillRect(R() * W, R() * H * .45, 1.4, 1.4); } c.globalAlpha = 1; }
    /* далёкие стволы и кроны */
    (alt ? [] : [[.7, '#0c4030', 8, .55], [.9, '#146a45', 6, .6]]).forEach(([k, col, n, al], bi) => {
      for (let i = 0; i < n; i++) { const x = (i + .3 + R() * .4) / n * W, w2 = W * (.025 + R() * .03), top = H * (.04 + R() * .25); c.globalAlpha = al; c.fillStyle = col; c.beginPath(); c.moveTo(x - w2, H); c.quadraticCurveTo(x - w2 * .6, H * .5, x - w2 * .4, top); c.lineTo(x + w2 * .4, top); c.quadraticCurveTo(x + w2 * .6, H * .5, x + w2, H); c.fill(); for (let j = 0; j < 7; j++) blob(c, x + (R() - .5) * W * .12, top + R() * H * .08, W * (.05 + R() * .06), W * (.03 + R() * .035), col, al); }
      c.globalAlpha = 1; g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(180,240,200,.03)'); g.addColorStop(.7, 'rgba(180,240,200,.13)'); g.addColorStop(1, 'rgba(180,240,200,.03)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    });
    /* лучи */
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) { const x0 = W * (.45 + R() * .5), spread = W * (.03 + R() * .05), x1 = x0 - W * (.2 + R() * .25); g = c.createLinearGradient(x0, 0, x1, H); g.addColorStop(0, `rgba(${th.ray},${night ? .1 : .3})`); g.addColorStop(1, `rgba(${th.ray},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(x0 - spread, -4); c.lineTo(x0 + spread, -4); c.lineTo(x1 + spread * 3, H); c.lineTo(x1 - spread * 2, H); c.fill(); }
    c.globalCompositeOperation = 'source-over';
    if (alt) ALT.back(c, id, W, H, R);
    /* лианы и листья сверху/по краям */
    for (let i = 0; i < (alt ? 0 : 6); i++) liana(c, W * (.04 + i * .19 + R() * .06), H * (.2 + R() * .32), R, 3 + R() * 2);
    for (let i = 0; i < (alt ? 0 : 10); i++) { const left = i % 2 === 0; drawLeaf(c, left ? -6 : W + 6, H * (.1 + R() * .55), left ? (R() - .5) * .8 : Math.PI + (R() - .5) * .8, W * (.14 + R() * .12), W * (.045 + R() * .03), JUN[th.leaf[(R() * th.leaf.length) | 0]], .95, true); }
    if (id === 'magic' || id === 'cave' || night) for (let i = 0; i < 8; i++) { const x = R() * W, y = H * (.55 + R() * .3), r = 6 + R() * 12; g = c.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, id === 'magic' ? 'rgba(190,150,255,.8)' : 'rgba(120,255,220,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); c.fillStyle = id === 'magic' ? '#c8a8ff' : '#7af0d2'; c.beginPath(); c.ellipse(x, y - r * .2, r, r * .7, 0, Math.PI, 0); c.fill(); c.fillStyle = '#f4efe0'; c.fillRect(x - r * .22, y - r * .2, r * .44, r * 1.2); }
    if (id === 'flower') for (let i = 0; i < 22; i++) { const x = R() * W, y = H * (.62 + R() * .22), col = ['#ff8fb1', '#ffd93d', '#fff', '#c59bff', '#ff9a6a'][i % 5]; c.strokeStyle = '#3d8a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 30); c.quadraticCurveTo(x + 4, y + 14, x, y); c.stroke(); for (let k = 0; k < 6; k++) { c.fillStyle = col; c.beginPath(); c.ellipse(x + Math.cos(k * 1.047) * 6, y + Math.sin(k * 1.047) * 6, 5, 3, k * 1.047, 0, TAU); c.fill(); } c.fillStyle = '#ffe066'; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); }
    /* земля */
    const gy = H * .8; c.beginPath(); c.moveTo(0, gy + 8); for (let x = 0; x <= W; x += 20) c.lineTo(x, gy + Math.sin(x * .02 + 1) * 6 + Math.sin(x * .07) * 3); c.lineTo(W, H); c.lineTo(0, H); c.closePath();
    g = c.createLinearGradient(0, gy, 0, H); g.addColorStop(0, th.gnd[0]); g.addColorStop(1, th.gnd[1]); c.fillStyle = g; c.fill();
    for (let i = 0; i < 160; i++) { c.globalAlpha = .14 + R() * .2; c.fillStyle = R() < .5 ? '#1a0f06' : '#a47a4c'; c.beginPath(); c.ellipse(R() * W, gy + 10 + R() * (H - gy), 1 + R() * 3.5, .8 + R() * 1.6, 0, 0, TAU); c.fill(); } c.globalAlpha = 1;
    /* мох */
    for (let i = 0; i < 20; i++) { const x = R() * W, y = gy + R() * 12 - 2, r = 18 + R() * 40; g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, th.moss); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = .75; c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r, r * .35, 0, 0, TAU); c.fill(); } c.globalAlpha = 1;
    /* корни и камни */
    for (let i = 0; i < 3; i++) { const x = R() * W, y = gy + 6 + R() * 14; drawBranch(c, bezPts([x, y], [x + 30, y - 12], [x + 60, y + 6], [x + 90 + R() * 40, y - 4], 12), 7, 3); }
    for (let i = 0; i < 9; i++) { const x = R() * W, y = gy + 14 + R() * (H - gy - 22), rx = 6 + R() * 16; g = c.createRadialGradient(x - rx * .3, y - rx * .3, 1, x, y, rx); g.addColorStop(0, '#b9b0a0'); g.addColorStop(1, '#4a4338'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, rx * .62, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, y + rx * .55, rx * .9, rx * .14, 0, 0, TAU); c.fill(); }
    /* травинки */
    c.lineCap = 'round'; for (let i = 0; i < 120; i++) { const x = R() * W, y = gy + 4 + R() * 16, h = 8 + R() * 22; c.strokeStyle = ['#2f7a3a', '#4fae4c', '#7fd36a'][i % 3]; c.lineWidth = 1.5 + R(); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (R() - .5) * 10, y - h * .6, x + (R() - .5) * 14, y - h); c.stroke(); }
    /* переднее: папоротники по краям */
    const f = size(document.getElementById('tfg'), W, H, d), R2 = lcg(77 + id.length);
    for (let i = 0; i < (alt ? 0 : 5); i++) { fern(f, W * (.0 + R2() * .14), H * .98, -1.2 - R2() * .5, H * (.3 + R2() * .22), R2, ['#1d6a35', '#2d8a45', '#3fa856'][i % 3]); fern(f, W * (.86 + R2() * .14), H * .98, -1.9 + R2() * .5, H * (.3 + R2() * .22), R2, ['#1d6a35', '#2d8a45', '#3fa856'][i % 3]); }
    for (let i = 0; i < (alt ? 0 : 3); i++) { drawLeaf(f, W * (.02 + i * .03), H * 1.02, -1.0 - i * .25, W * (.2 + R2() * .08), W * .05, JUN[th.leaf[i % th.leaf.length]], .95, true); drawLeaf(f, W * (.98 - i * .03), H * 1.02, -2.1 + i * .25, W * (.2 + R2() * .08), W * .05, JUN[th.leaf[(i + 1) % th.leaf.length]], .95, true); }
    if (alt) ALT.front(f, id, W, H, R2);
    /* тёплый/вечерний оттенок */
    if (tod === 'evening') { c.fillStyle = 'rgba(255,120,60,.16)'; c.fillRect(0, 0, W, H); } else if (tod === 'morning') { c.fillStyle = 'rgba(255,200,130,.1)'; c.fillRect(0, 0, W, H); }
    T.drawDrops();
  };
  T.drawDrops = function () {
    const cv = document.getElementById('drops'); if (!cv || !T.w) return; const p = hasS() ? P() : null, hum = p ? p.hum : 60, d = Math.min(devicePixelRatio || 1, 1.5), c = size(cv, T.w, T.h, d), R = lcg(404), n = Math.round(Math.max(0, hum - 25) * .9);
    for (let i = 0; i < n; i++) { const x = R() * T.w, y = R() * T.h * .95, r = 1.4 + R() * 3.2; const g = c.createRadialGradient(x - r * .3, y - r * .3, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(.6, 'rgba(210,240,255,.28)'); g.addColorStop(1, 'rgba(150,200,230,.18)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r, r * 1.25, 0, 0, TAU); c.fill(); if (R() < .25) { c.strokeStyle = 'rgba(220,240,255,.18)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + r); c.lineTo(x, y + r + 8 + R() * 20); c.stroke(); } }
    T.dk = Math.round(hum / 8);
  };
  /* гигрометр и туман */
  T.upd = function (p) {
    const need = SP[p.sp].hum, h = Math.round(p.hum), el = document.getElementById('hyg'); if (!el) return;
    const ang = -120 + clamp_(h, 0, 100) / 100 * 240; el.querySelector('.hn').style.transform = `rotate(${ang}deg)`; el.querySelector('.hv').textContent = h + '%';
    const z = el.querySelector('.hz'); const a0 = -120 + need / 100 * 240, a1 = -120 + 90 / 100 * 240; z.setAttribute('d', arc(50, 50, 38, a0, a1));
    el.classList.toggle('bad', h < need - 12 || h > 90); document.getElementById('terr').style.setProperty('--fog', String(clamp_((h - 35) / 100 * .55, 0, .5)));
    if (Math.round(h / 8) !== T.dk) T.drawDrops();
  };
  const clamp_ = (v, a, b) => Math.max(a, Math.min(b, v));
  function arc(cx, cy, r, a0, a1) { const f = a => { const t = (a - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }, p = f(a0), q = f(a1); return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }
  addEventListener('resize', () => { clearTimeout(T.rt); T.rt = setTimeout(() => { if (hasS()) SS.skey = ''; if (typeof render === 'function') render(); if (RS.fit) RS.fit(); }, 200); });
  /* фон страницы */
  T.page = function () {
    const cv = document.getElementById('pageBg'); if (!cv) return; const W = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio || 1, 1.25); const c = size(cv, W, H, d), R = lcg(21);
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e5a3c'); g.addColorStop(.5, '#0a4731'); g.addColorStop(1, '#03201a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    g = c.createRadialGradient(W * .72, -H * .05, 0, W * .72, -H * .05, Math.max(W, H) * .8); g.addColorStop(0, 'rgba(230,255,170,.7)'); g.addColorStop(.35, 'rgba(170,235,140,.25)'); g.addColorStop(1, 'rgba(120,210,130,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    [['#2a8a5c', 11, 16, 30, .8], ['#17694a', 8, 22, 40, 1], ['#0d4e38', 6, 30, 54, 1.25]].forEach(([col, n, w0, w1, k]) => { for (let i = 0; i < n; i++) { const x = (i + .3 + R() * .4) / n * W, w2 = w0 + R() * (w1 - w0), top = H * (.02 + R() * .24); c.fillStyle = col; c.beginPath(); c.moveTo(x - w2 / 2, H); c.quadraticCurveTo(x - w2 * .4, H * .5, x - w2 * .3, top); c.lineTo(x + w2 * .3, top); c.quadraticCurveTo(x + w2 * .4, H * .5, x + w2 / 2, H); c.fill(); for (let j = 0; j < 9; j++) { c.globalAlpha = .9; c.beginPath(); c.ellipse(x + (R() - .5) * 200 * k, top + (R() - .3) * 60 * k, (60 + R() * 90) * k, (40 + R() * 50) * k, 0, 0, TAU); c.fill(); } c.globalAlpha = 1; } g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(160,230,190,.04)'); g.addColorStop(.7, 'rgba(160,230,190,.16)'); g.addColorStop(1, 'rgba(160,230,190,.05)'); c.fillStyle = g; c.fillRect(0, 0, W, H); });
    c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const x0 = W * (.5 + R() * .5), sp = W * (.02 + R() * .04), x1 = x0 - W * (.2 + R() * .3); g = c.createLinearGradient(x0, 0, x1, H); g.addColorStop(0, 'rgba(255,248,190,.2)'); g.addColorStop(1, 'rgba(255,248,190,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x0 - sp, -4); c.lineTo(x0 + sp, -4); c.lineTo(x1 + sp * 3, H); c.lineTo(x1 - sp * 2, H); c.fill(); } c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 9; i++) liana(c, W * (.02 + i * .12 + R() * .06), H * (.18 + R() * .3), R, 3 + R() * 3);
    for (let i = 0; i < 8; i++) { const l = i % 2 === 0; drawLeaf(c, l ? -10 : W + 10, H * (.15 + R() * .7), l ? (R() - .5) * .9 : Math.PI + (R() - .5) * .9, W * (.1 + R() * .08), W * (.03 + R() * .02), JUN[(R() * JUN.length) | 0], .95, true); }
    for (let i = 0; i < 6; i++) fern(c, W * R(), H * 1.01, -1.57 + (R() - .5) * 1.2, H * (.14 + R() * .12), R, ['#145a30', '#1d7a3e', '#2d9a50'][i % 3]);
    T.ff = Array.from({ length: 26 }, () => ({ x: R() * W, y: R() * H, a: R() * 7, s: .3 + R() * .6 }));
  };
  T.fly = function (now) {
    const cv = document.getElementById('pageFx'); if (!cv || document.hidden) return; const W = innerWidth, H = innerHeight; if (cv.width !== W) { cv.width = W; cv.height = H; } const c = cv.getContext('2d'); c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
    (T.ff || []).forEach(f => { f.a += .012 * f.s * 3; if (typeof LIVE !== 'undefined' && LIVE.m.px >= 0) { const dx = LIVE.m.px - f.x, dy = LIVE.m.py - f.y, d = Math.hypot(dx, dy); if (d < 220 && d > 30) { f.x += dx / d * 1.6; f.y += dy / d * 1.6; } else if (d <= 30) { f.x -= dx / (d + 1) * 6; f.y -= dy / (d + 1) * 6; } } f.x += Math.cos(f.a * .7) * .25; f.y += Math.sin(f.a * .6) * .2 - .03; if (f.y < -10) f.y = H + 10; const o = .5 + .5 * Math.sin(f.a * 3), g = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, 9); g.addColorStop(0, `rgba(235,255,150,${.8 * o})`); g.addColorStop(1, 'rgba(235,255,150,0)'); c.fillStyle = g; c.fillRect(f.x - 9, f.y - 9, 18, 18); });
    try { T.live(c, W, H, now); } catch (e) { }
  };
  /* ЖИВОЙ ФОН: лучи, лианы, листья, бабочки */
  const LV = { leaves: null, bf: null };
  T.live = function (c, W, H, now) {
    const t = (now || performance.now()) / 1000; c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 5; k++) { const x = W * (.12 + k * .2) + Math.sin(t * .25 + k) * W * .04, a = .035 + .03 * Math.sin(t * .5 + k * 1.7), g = c.createLinearGradient(x, 0, x + W * .12, H * .8); g.addColorStop(0, `rgba(255,250,200,${a})`); g.addColorStop(1, 'rgba(255,250,200,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + W * .07, 0); c.lineTo(x + W * .22, H * .85); c.lineTo(x + W * .06, H * .85); c.closePath(); c.fill(); }
    c.globalCompositeOperation = 'source-over';
    for (let k = 0; k < 9; k++) { const x0 = W * (k / 8) + Math.sin(k * 3.1) * 30, len = H * (.12 + ((k * 37) % 11) / 55), sw = Math.sin(t * .9 + k * 1.3) * 16; c.strokeStyle = 'rgba(40,120,60,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, -4); c.quadraticCurveTo(x0 + sw * .5, len * .5, x0 + sw, len); c.stroke(); for (let j = 1; j <= 4; j++) { const u = j / 4, lx = x0 + sw * u * u, ly = len * u; c.save(); c.translate(lx, ly); c.rotate((j % 2 ? 1 : -1) * (.9 + .25 * Math.sin(t * 1.5 + j + k))); c.fillStyle = j % 2 ? 'rgba(70,160,80,.6)' : 'rgba(50,140,70,.6)'; c.beginPath(); c.ellipse(9, 0, 11, 4.5, 0, 0, 7); c.fill(); c.restore(); } }
    if (!LV.leaves) { LV.leaves = Array.from({ length: 14 }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, s: 6 + Math.random() * 8, v: 12 + Math.random() * 22, p: Math.random() * 9, c: ['#7bc65a', '#4fa24a', '#b7d85a', '#e0b84a'][i % 4] })); LV.bf = Array.from({ length: 3 }, (_, i) => ({ p: Math.random() * 20, c: ['#ffb347', '#7fd0ff', '#ff8fc8'][i], s: .8 + Math.random() * .6 })); LV.t0 = t; }
    const dt = Math.min(.1, t - (LV.t0 || t)); LV.t0 = t;
    LV.leaves.forEach(l => { l.y += l.v * dt; l.x += Math.sin(t * .8 + l.p) * 22 * dt; if (l.y > H + 20) { l.y = -20; l.x = Math.random() * W; } c.save(); c.translate(l.x, l.y); c.rotate(Math.sin(t + l.p) * 1.2); c.scale(1, Math.cos(t * 1.3 + l.p) * .8 + .2); c.globalAlpha = .75; c.fillStyle = l.c; c.beginPath(); c.ellipse(0, 0, l.s, l.s * .45, 0, 0, 7); c.fill(); c.restore(); });
    LV.bf.forEach((b, i) => { const x = W * (.5 + .42 * Math.sin(t * .13 * b.s + b.p)) + Math.sin(t * 1.1 + i) * 40, y = H * (.35 + .25 * Math.sin(t * .17 * b.s + b.p * 2)) + Math.sin(t * 2.3 + i) * 25, fl = Math.abs(Math.sin(t * 11 + i)), sc = 9 * b.s; c.save(); c.translate(x, y); c.rotate(Math.cos(t * .13 * b.s + b.p) * .5); c.fillStyle = b.c; c.globalAlpha = .9; [-1, 1].forEach(sd => { c.beginPath(); c.ellipse(sd * sc * .55 * fl, -sc * .25, sc * .6 * fl + 1, sc * .8, sd * .4, 0, 7); c.fill(); c.beginPath(); c.ellipse(sd * sc * .4 * fl, sc * .55, sc * .4 * fl + 1, sc * .5, -sd * .3, 0, 7); c.fill(); }); c.fillStyle = '#2a1a10'; c.fillRect(-1, -sc * .6, 2, sc * 1.3); c.restore(); });
  };
  addEventListener('resize', () => { clearTimeout(T.pr); T.pr = setTimeout(T.page, 250); });
  let lt = 0; (function lp(now) { requestAnimationFrame(lp); if (now - lt < 50) return; lt = now; T.fly(now); })(0);
  return T;
})();
function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
function bezPts(p0, p1, p2, p3, n) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return o; }
const JUN = [['#0b5a30', '#3fae5c'], ['#0f6b38', '#5fcf7a'], ['#0a4a2a', '#2f9a52'], ['#157a42', '#8fe07a'], ['#1d6a2a', '#b6e86a'], ['#0c5c3e', '#46b89a']];
function drawLeaf(c, x, y, a, len, wid, col, al, veins) {
  c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = al;
  const g = c.createLinearGradient(0, 0, len, 0); g.addColorStop(0, col[1]); g.addColorStop(1, col[0]);
  c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * .45, -wid, len, 0); c.quadraticCurveTo(len * .45, wid, 0, 0); c.fill();
  c.globalAlpha = al * .55; c.strokeStyle = 'rgba(210,255,200,.4)'; c.lineWidth = Math.max(1, len * .025); c.beginPath(); c.moveTo(len * .03, 0); c.lineTo(len * .9, 0); c.stroke();
  if (veins) { c.lineWidth = Math.max(.8, len * .012); c.globalAlpha = al * .3; for (let i = 1; i < 6; i++) { const t = i / 6; c.beginPath(); c.moveTo(len * t, 0); c.lineTo(len * (t + .12), -wid * .7 * (1 - t * .6)); c.moveTo(len * t, 0); c.lineTo(len * (t + .12), wid * .7 * (1 - t * .6)); c.stroke(); } }
  c.restore();
}
function drawBranch(c, pts, w0, w1) {
  const n = pts.length, L = [], R = [];
  for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (n - 1)) / 2, nx = -dy / l * w, ny = dx / l * w; L.push([pts[i][0] + nx, pts[i][1] + ny]); R.push([pts[i][0] - nx, pts[i][1] - ny]); }
  c.beginPath(); c.moveTo(L[0][0], L[0][1]); for (let i = 1; i < n; i++) c.lineTo(L[i][0], L[i][1]); for (let i = n - 1; i >= 0; i--) c.lineTo(R[i][0], R[i][1]); c.closePath();
  const mid = pts[n >> 1], g = c.createLinearGradient(0, mid[1] - w0, 0, mid[1] + w0); g.addColorStop(0, '#5a4a2e'); g.addColorStop(.45, '#33281a'); g.addColorStop(1, '#150f09'); c.fillStyle = g; c.fill();
  c.strokeStyle = 'rgba(40,20,5,.35)'; c.lineWidth = 1.4; for (let k = 0; k < 6; k++) { c.beginPath(); for (let i = 0; i < n; i++) { const t = (k + 1) / 7, p = [L[i][0] + (R[i][0] - L[i][0]) * t, L[i][1] + (R[i][1] - L[i][1]) * t]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); }
  // мох сверху
  c.strokeStyle = '#4fa245'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < n; i++) { const p = L[i]; i ? c.lineTo(p[0], p[1] + 2) : c.moveTo(p[0], p[1] + 2); } c.stroke();
  c.strokeStyle = '#8fdc6a'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < n; i++) { const p = L[i]; i ? c.lineTo(p[0], p[1] - 1) : c.moveTo(p[0], p[1] - 1); } c.stroke();
}
function drawTrunk(c, x0, w, H, side, R) {
  const L = [], Rr = []; for (let y = -20; y <= H + 20; y += 24) { const o = Math.sin(y * .008 + x0) * 10; L.push([x0 + o + Math.sin(y * .05) * 3, y]); Rr.push([x0 + w + o * .6 + Math.sin(y * .04 + 2) * 5, y]); }
  c.beginPath(); L.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); for (let i = Rr.length - 1; i >= 0; i--) c.lineTo(Rr[i][0], Rr[i][1]); c.closePath();
  const g = c.createLinearGradient(x0, 0, x0 + w, 0); if (side < 0) { g.addColorStop(0, '#0e0a06'); g.addColorStop(.6, '#2b2014'); g.addColorStop(1, '#5a4528'); } else { g.addColorStop(0, '#5a4528'); g.addColorStop(.4, '#2b2014'); g.addColorStop(1, '#0e0a06'); } c.fillStyle = g; c.fill();
  c.lineCap = 'round'; for (let k = 0; k < 34; k++) { const t = R(), y0 = R() * H, len = 80 + R() * 220; c.strokeStyle = 'rgba(10,5,0,' + (.15 + R() * .25) + ')'; c.lineWidth = 1 + R() * 2.4; c.beginPath(); for (let j = 0; j <= 8; j++) { const y = y0 + len * j / 8, i = Math.max(0, Math.min(L.length - 1, Math.round((y + 20) / 24))); const x = L[i][0] + (Rr[i][0] - L[i][0]) * t + Math.sin(y * .05 + k) * 2; j ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  for (let k = 0; k < 40; k++) { const i = (R() * L.length) | 0, edge = side < 0 ? Rr[i] : L[i], x = edge[0] + (R() - .5) * 26, y = edge[1] + (R() - .5) * 30, r = 8 + R() * 22; const gg = c.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, 'rgba(110,200,80,.85)'); gg.addColorStop(.6, 'rgba(60,140,50,.55)'); gg.addColorStop(1, 'rgba(60,140,50,0)'); c.fillStyle = gg; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
}
function liana(c, x, len, R, thick) {
  const sw = (R() - .5) * 120, p0 = [x, -10], p1 = [x + sw, len * .3], p2 = [x - sw * .8, len * .65], p3 = [x + sw * .4, len], pts = bezPts(p0, p1, p2, p3, 40);
  c.lineCap = 'round'; for (const [col, wd, off] of [['#13210f', thick + 2, 0], ['#2f4a1c', thick, 0], ['#5f8a34', Math.max(1.2, thick * .35), -thick * .22]]) { c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0] + off, p[1]) : c.moveTo(p[0] + off, p[1])); c.stroke(); }
  for (let i = 3; i < pts.length; i += 3) { const p = pts[i], q = pts[i - 1], a = Math.atan2(p[1] - q[1], p[0] - q[0]), s = R() < .5 ? -1 : 1; drawLeaf(c, p[0], p[1], a + s * (.9 + R() * .5), 22 + R() * 22, 8 + R() * 6, JUN[(R() * JUN.length) | 0], .95); }
  const tip = pts[pts.length - 1]; return tip;
}
function fern(c, x, y, ang, len, R, col) {
  const p1 = [x + Math.cos(ang) * len * .5, y + Math.sin(ang) * len * .5 - len * .35], p2 = [x + Math.cos(ang) * len, y + Math.sin(ang) * len * .6 + len * .15], pts = bezPts([x, y], p1, p1, p2, 24);
  c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
  for (let i = 2; i < pts.length - 1; i++) { const p = pts[i], q = pts[i - 1], a = Math.atan2(p[1] - q[1], p[0] - q[0]), s = (1 - i / pts.length) * .8 + .25, l = len * .22 * s; for (const sg of [-1, 1]) { c.fillStyle = col; c.save(); c.translate(p[0], p[1]); c.rotate(a + sg * 1.15); c.beginPath(); c.ellipse(l / 2, 0, l / 2, l * .22, 0, 0, TAU); c.fill(); c.restore(); } }
}

