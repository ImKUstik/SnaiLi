/* Загрузчик игры: проверяет вход → подтягивает сохранение из облака → грузит файлы игры по порядку. */
(function () {
  var boot = document.getElementById('boot'), msg = document.getElementById('bootMsg');
  var say = function (t) { if (msg) msg.textContent = t; };
  var fail = function (html) { boot.querySelector('.boot-in').innerHTML = '<div class="boot-snail">🐌</div><div class="bootbox">' + html + '</div>'; };
  var go = function (u) { location.replace(u); };
  var opt = window.SNL_OPTIONS || {};

  function loadOne(src) { return new Promise(function (ok, bad) { var s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = function () { bad(new Error(src)); }; document.body.appendChild(s); }); }
  function loadAll(list) { return Promise.all(list.map(loadOne)); }   // async=false → выполняются строго по порядку

  function ask(html, yes, no) {
    return new Promise(function (res) {
      fail(html + '<br><button id="bY">' + yes + '</button><button class="g" id="bN">' + no + '</button>');
      document.getElementById('bY').onclick = function () { say(''); res(true); };
      document.getElementById('bN').onclick = function () { res(false); };
    });
  }

  async function main() {
    if (!SNL_FB.ready) return fail('<b>Firebase не настроен</b>Открой <code>js/core/firebase-config.js</code> и вставь свои ключи (инструкция — в README.md).');
    say('Проверяю вход…');
    var user = await SNL_FB.whenUser;
    if (!user) return go('auth.html?next=game.html');
    try { await user.reload(); user = SNL_FB.auth.currentUser || user; } catch (e) { /* офлайн — ок */ }
    if (opt.requireVerifiedEmail && !user.emailVerified) return go('auth.html?verify=1');
    SNL.user = user;
    SNL.localKey = 'snail-tamagotchi-v1:' + user.uid;

    /* админ = существует документ admins/<uid> (создаётся вручную в консоли Firebase) */
    say('Открываю профиль…');
    try { SNL.isAdmin = (await SNL_FB.db.collection('admins').doc(user.uid).get()).exists; } catch (e) { SNL.isAdmin = false; SNL.adminErr = e && (e.code || e.message) || 'error'; }

    /* сохранение: облако ↔ это устройство */
    say('Ищу твою улитку…');
    var key = SNL.localKey, local = null, localTs = 0, cloud = null, cloudOk = true;
    try { local = localStorage.getItem(key); localTs = +localStorage.getItem('snl_ts:' + user.uid) || 0; } catch (e) { }
    try { var d = await SNL_FB.db.collection('users').doc(user.uid).get(); if (d.exists) cloud = d.data(); } catch (e) { cloudOk = false; console.warn(e); }
    if (cloud && typeof cloud.save === 'string') {
      if (!local || (+cloud.ts || 0) >= localTs) { try { localStorage.setItem(key, cloud.save); localStorage.setItem('snl_ts:' + user.uid, String(+cloud.ts || Date.now())); } catch (e) { } }
      else { SNL.queuePush(local); }                   // на устройстве новее — отправим в облако
    } else if (local) {
      if (cloudOk) SNL.queuePush(local);                // сохранение было только здесь — загрузим в облако
    } else {
      var old = SNL.legacyRaw();                         // «старая» улитка из версии без аккаунтов
      if (old) {
        var o = SNL.parseSave(old), p = o && o.pets[o.active];
        var yes = await ask('<b>Нашла твою улитку на этом устройстве</b>' + (p ? SNL.esc(p.name) + ' · ур. ' + (o.lvl || 1) + ' · 🪙 ' + (o.coins || 0) + '<br>' : '') + 'Привязать её к этому аккаунту?', 'Да, привязать', 'Начать заново');
        if (yes) { try { localStorage.setItem(key, old); } catch (e) { } SNL.queuePush(old); }
      }
    }

    say('Запускаю игру…');
    await loadAll(window.SNL_GAME_FILES);
    boot.classList.add('off'); setTimeout(function () { boot.remove(); }, 500);
    SNL.flush();
  }
  main().catch(function (e) { console.error(e); fail('<b>Не получилось запустить игру</b>' + SNL.esc(e && e.message || e) + '<br><button onclick="location.reload()">Ещё раз</button>'); });
})();
