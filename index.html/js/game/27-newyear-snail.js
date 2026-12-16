'use strict';
/* ===================== Новогодняя улитка: «Хо-хо-хо», подарки, зажигает ёлку ===================== */
(() => {
  const GIFT_MS = 25 * 60 * 1000;
  const isNY = () => { try { const p = P(); return !!(p && p.sp === 'newyear') } catch (e) { return false } };
  let lastTap = 0;
  const bells = () => { try { if (A.on) { [[1319, 0], [1760, .11], [2093, .22], [1568, .36]].forEach(b => A.tone(b[0], b[1], .5, 'sine', .05)); A.tone(660, 0, .5, 'triangle', .03) } } catch (e) { } };
  const burst = (n, em) => { const t = document.getElementById('terr'), sb = document.getElementById('snailbox'); if (!t || !sb) return; const tr = t.getBoundingClientRect(), r = sb.getBoundingClientRect(), x = r.left - tr.left + r.width / 2, y = r.top - tr.top + r.height * .35;
    for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = 'nyfx'; e.textContent = em[i % em.length]; const a = Math.random() * 6.28, d = 40 + Math.random() * 90; e.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 40}px;font-size:${12 + Math.random() * 14}px;animation-delay:${Math.random() * .15}s`; t.appendChild(e); setTimeout(() => e.remove(), 1500) } };
  const hoho = () => { bells(); try { say(pick(['Хо-хо-хо! 🎅', 'С Новым годом! 🎄', 'Динь-динь! 🔔', 'Держи снежок! ❄️', 'Загадывай желание! ✨']), 2200) } catch (e) { } burst(16, ['❄️', '✨', '🎁', '⭐']) };
  document.addEventListener('click', e => { try { if (!e.target.closest || !e.target.closest('#snailbox') || !isNY() || P().sleep) return; const n = Date.now(); if (n - lastTap < 1800) return; lastTap = n; hoho() } catch (_) { } });

  /* подарок от улитки раз в ~25 минут */
  const giftBtn = () => document.getElementById('nyGift');
  function placeGift(b) { const t = document.getElementById('terr'), sb = document.getElementById('snailbox'); if (!t || !sb) return; const tr = t.getBoundingClientRect(), r = sb.getBoundingClientRect(); b.style.left = Math.max(8, Math.min(tr.width - 52, r.left - tr.left + r.width * (document.getElementById('snailbox').classList.contains('left') ? .78 : -.05))) + 'px'; b.style.top = Math.max(8, r.top - tr.top + r.height * .55) + 'px' }
  function tick() {
    try {
      if (!S || !S.pets) return; const p = P(), b = giftBtn();
      if (!isNY() || p.sleep) { if (b) b.remove(); return }
      if (!p.nyg) { p.nyg = Date.now() + 2 * 60 * 1000; save() }
      if (Date.now() >= p.nyg) { if (!b) { const t = document.getElementById('terr'); if (!t) return; const x = document.createElement('button'); x.id = 'nyGift'; x.className = 'nygift'; x.setAttribute('aria-label', 'Подарок от улитки'); x.textContent = '🎁'; x.onclick = ev => { ev.stopPropagation(); claim() }; t.appendChild(x); placeGift(x); say('У меня для тебя подарок! 🎁', 2600) } else placeGift(b) }
    } catch (e) { }
  }
  function claim() {
    const p = P(), b = giftBtn(); if (b) b.remove(); p.nyg = Date.now() + GIFT_MS; const r = Math.random(); let msg;
    if (r < .5) { const c = 30 + Math.floor(Math.random() * 41); gain(c, false); msg = '+' + c + ' 🪙' }
    else if (r < .82 && NY.active()) { const f = 3 + Math.floor(Math.random() * 4); NY.add(f, true); msg = '+' + f + ' ❄️' }
    else { gain(60, false); addXP(10); msg = '+60 🪙 и опыт' }
    toast('Подарок от улитки: ' + msg, 'gold'); bells(); burst(18, ['🎁', '✨', '❄️']); try { A.sfx('coin') } catch (e) { } save(); render();
  }
  setInterval(tick, 5000);
})();
