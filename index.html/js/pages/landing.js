/* Главная: если человек уже вошёл — кнопки ведут сразу в игру. */
(function () {
  if (!window.SNL_FB || !SNL_FB.ready) return;
  SNL_FB.whenUser.then(function (u) {
    if (!u) return;
    var p = document.getElementById('playBtn'), l = document.getElementById('loginBtn'), t = document.getElementById('topBtn');
    p.href = 'game.html'; p.textContent = '🐌 Продолжить игру';
    l.hidden = true; t.href = 'game.html'; t.textContent = 'В игру';
  });
})();
