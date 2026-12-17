/* SNL — «мост» между аккаунтом (Firebase) и игрой: облачное сохранение,
   админ-пункт в настройках, выход, перенос старого сохранения. */
(function () {
  var LEGACY = 'snail-tamagotchi-v1';
  var opt = window.SNL_OPTIONS || {};
  var SNL = window.SNL = { user: null, isAdmin: false, localKey: null, lastSync: 0, syncErr: false };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var docRef = function () { return SNL_FB.db.collection('users').doc(SNL.user.uid); };
  var $ = function (s) { return document.querySelector(s); };

  /* ---- облачное сохранение ---- */
  var timer = null, pending = null, inflight = null;
  SNL.queuePush = function (str) {
    if (!SNL.user || !SNL_FB.db) return;
    pending = str; try { localStorage.setItem('snl_ts:' + SNL.user.uid, String(Date.now())); } catch (e) { }
    if (timer) return;
    timer = setTimeout(function () { timer = null; SNL.flush(); }, (opt.syncDelaySec || 20) * 1000);
  };
  SNL.flush = function () {
    if (!SNL.user || !SNL_FB.db || pending == null) return Promise.resolve();
    var s = pending; pending = null; if (timer) { clearTimeout(timer); timer = null; }
    inflight = docRef().set({ save: s, ts: Date.now(), v: 1, email: SNL.user.email || '', nick: SNL.user.displayName || '' })
      .then(function () { SNL.lastSync = Date.now(); SNL.syncErr = false; paintSync(); })
      .catch(function (e) { SNL.syncErr = true; pending = pending == null ? s : pending; console.warn('sync', e); paintSync(); });
    return inflight;
  };
  SNL.wipeCloud = function () {
    pending = null; if (timer) { clearTimeout(timer); timer = null; }
    if (!SNL.user || !SNL_FB.db) return Promise.resolve();
    return docRef().delete().catch(function () { });
  };
  document.addEventListener('visibilitychange', function () { if (document.hidden) SNL.flush(); });
  window.addEventListener('pagehide', function () { SNL.flush(); });

  function paintSync() {
    var e = $('#snlSync'); if (!e) return;
    e.textContent = SNL.syncErr ? '⚠️ Нет связи с облаком — сохраню позже' : SNL.lastSync ? '☁️ В облаке · ' + new Date(SNL.lastSync).toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' }) : '☁️ Сохраняется автоматически';
  }

  /* ---- что умеет настройки-панель ---- */
  var legacyRaw = function () { try { var s = localStorage.getItem(LEGACY); var o = JSON.parse(s); return o && o.v === 1 && o.pets ? s : null; } catch (e) { return null; } };
  SNL.parseSave = function (txt) {
    txt = String(txt || '').trim(); var o = null;
    try { o = JSON.parse(txt); } catch (e) { try { o = JSON.parse(decodeURIComponent(escape(atob(txt)))); } catch (e2) { } }
    return o && o.v === 1 && o.pets && o.pets[o.active] ? o : null;
  };
  SNL.settingsHtml = function () {
    if (!SNL.user) return '';
    var u = SNL.user, h = '<div class="li"><div style="flex:1;min-width:0"><b>Аккаунт</b><div class="sub" style="margin:0;word-break:break-all">' + esc(u.displayName || 'Игрок') + ' · ' + esc(u.email) + '</div><div class="sub" id="snlSync" style="margin:0"></div><div class="sub" style="margin:4px 0 0;font-size:11px;word-break:break-all">ID: ' + esc(u.uid) + '<br>Админ: ' + (SNL.isAdmin ? 'да ✅' : 'нет' + (SNL.adminErr ? ' (' + esc(SNL.adminErr) + ')' : '')) + '</div></div><button class="btn ghost sm" id="snlOut">Выйти</button></div>';
    h += '<div class="li" style="flex-wrap:wrap"><div style="flex:1;min-width:160px"><b>Перенос сохранения</b><div class="sub" style="margin:0">Копия улитки текстом — для другого сайта или устройства.</div></div><div class="row"><button class="btn ghost sm" id="snlExp">📤 Копировать</button><button class="btn ghost sm" id="snlImp">📥 Вставить</button></div><textarea id="snlTxt" hidden rows="3" style="width:100%;margin-top:6px" placeholder="Вставь сюда сохранение"></textarea><button class="btn sm" id="snlImpOk" hidden>Загрузить это сохранение</button></div>';
    h += '<div class="li"><div style="flex:1"><b>Управление аккаунтом</b><div class="sub" style="margin:0">Ник, пароль, удаление аккаунта</div></div><button class="btn sm ghost" id="snlAcc">Открыть</button></div>';
    if (legacyRaw() && SNL.localKey !== LEGACY) h += '<div class="li"><div style="flex:1"><b>Старая улитка на этом устройстве</b><div class="sub" style="margin:0">Найдено сохранение из версии без аккаунтов.</div></div><button class="btn ghost sm" id="snlLeg">Взять её</button></div>';
    if (SNL.isAdmin) h += '<div class="li"><div style="flex:1"><b>🛡️ Админ</b><div class="sub" style="margin:0">Панель управления игрой</div></div><button class="btn sm" id="snlAdm">Открыть</button></div>';
    return h;
  };
  var applySave = function (o) { S = o; save(); return SNL.flush().then(function () { location.reload(); }); };
  SNL.bindSettings = function () {
    paintSync();
    var b = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
    b('#snlOut', function () { SNL.flush().then(function () { return SNL_FB.auth.signOut(); }).then(function () { location.replace('index.html'); }); });
    b('#snlExp', function () {
      try { save(); } catch (e) { }
      var t = JSON.stringify(S), ta = $('#snlTxt');
      var done = function () { toast('Сохранение скопировано 📋'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { ta.hidden = false; ta.value = t; ta.select(); });
      else { ta.hidden = false; ta.value = t; ta.select(); }
    });
    b('#snlImp', function () { var ta = $('#snlTxt'); ta.hidden = false; ta.value = ''; ta.focus(); $('#snlImpOk').hidden = false; });
    b('#snlImpOk', function () {
      var o = SNL.parseSave($('#snlTxt').value);
      if (!o) return toast('Не получилось прочитать сохранение', 'bad');
      var btn = $('#snlImpOk');
      if (!btn.dataset.s) { btn.dataset.s = 1; btn.textContent = 'Точно? Текущая улитка будет заменена'; return; }
      applySave(o);
    });
    b('#snlLeg', function () {
      var o = SNL.parseSave(legacyRaw()), btn = $('#snlLeg');
      if (!o) return toast('Не получилось прочитать сохранение', 'bad');
      if (!btn.dataset.s) { btn.dataset.s = 1; btn.textContent = 'Точно? Заменит текущую'; return; }
      applySave(o);
    });
    b('#snlAdm', function () { SNL.openAdmin(); });
    b('#snlAcc', function () { SNL.accountPanel(); });
  };


  /* ---- управление аккаунтом: ник, пароль, удаление ---- */
  var errTxt = function (e) {
    var c = e && e.code || '';
    if (/wrong-password|invalid-credential|invalid-login/.test(c)) return 'Неверный текущий пароль';
    if (/weak-password/.test(c)) return 'Слишком простой пароль (минимум 8 символов)';
    if (/too-many/.test(c)) return 'Слишком много попыток. Подожди немного';
    if (/network/.test(c)) return 'Нет связи с интернетом';
    if (/requires-recent-login/.test(c)) return 'Нужно войти заново (выйди и войди снова)';
    return 'Не получилось: ' + (c || (e && e.message) || 'ошибка');
  };
  var reauth = function (pw) {
    var u = SNL_FB.auth.currentUser; if (!u || !u.email) return Promise.reject({ code: 'no-user' });
    return u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, pw));
  };
  SNL.accountPanel = function () {
    if (!SNL.user) return;
    var u = SNL_FB.auth.currentUser || SNL.user;
    var inp = 'style="width:100%;padding:11px 12px;border:2px solid var(--line);border-radius:12px;font:inherit;margin:4px 0"';
    modal('<h2>👤 Аккаунт</h2><p class="sub" style="word-break:break-all">' + esc(u.email) + '</p>' +
      '<div class="hd">Ник</div><input id="acNick" ' + inp + ' maxlength="24" value="' + esc(u.displayName || '') + '" placeholder="Как тебя зовут"><button class="btn sm" id="acNickOk">Сохранить ник</button>' +
      '<div class="hd">Сменить пароль</div><input id="acPw0" type="password" autocomplete="current-password" ' + inp + ' placeholder="Текущий пароль"><input id="acPw1" type="password" autocomplete="new-password" ' + inp + ' placeholder="Новый пароль (от 8 символов)"><input id="acPw2" type="password" autocomplete="new-password" ' + inp + ' placeholder="Повтори новый пароль"><button class="btn sm" id="acPwOk">Сменить пароль</button>' +
      '<div class="hd" style="color:#c4465e">Удаление аккаунта</div><p class="sub">Аккаунт и вся облачная копия улитки будут удалены. Это нельзя отменить.</p><input id="acDel" type="password" autocomplete="current-password" ' + inp + ' placeholder="Пароль для подтверждения"><button class="btn sm rose" id="acDelOk">Удалить аккаунт навсегда</button><p class="sub" id="acMsg" style="min-height:20px"></p>');
    var msg = function (t, bad) { var m = $('#acMsg'); if (m) { m.textContent = t; m.style.color = bad ? '#c4465e' : 'var(--leaf-d)'; } };
    var busy = function (id, on) { var e = $(id); if (e) e.disabled = on; };
    $('#acNickOk').onclick = function () {
      var n = $('#acNick').value.trim().slice(0, 24); if (n.length < 2) return msg('Ник — минимум 2 символа', true);
      busy('#acNickOk', true);
      (SNL_FB.auth.currentUser).updateProfile({ displayName: n }).then(function () {
        SNL.user = SNL_FB.auth.currentUser; try { save(); } catch (e) { } SNL.queuePush(JSON.stringify(S)); SNL.flush(); msg('Ник сохранён ✓');
      }).catch(function (e) { msg(errTxt(e), true); }).then(function () { busy('#acNickOk', false); });
    };
    $('#acPwOk').onclick = function () {
      var a = $('#acPw0').value, b = $('#acPw1').value, c = $('#acPw2').value;
      if (!a) return msg('Введи текущий пароль', true); if (b.length < 8) return msg('Новый пароль — минимум 8 символов', true); if (b !== c) return msg('Новые пароли не совпадают', true); if (b === a) return msg('Новый пароль совпадает со старым', true);
      busy('#acPwOk', true);
      reauth(a).then(function () { return SNL_FB.auth.currentUser.updatePassword(b); })
        .then(function () { msg('Пароль изменён ✓'); ['#acPw0', '#acPw1', '#acPw2'].forEach(function (i) { $(i).value = ''; }); })
        .catch(function (e) { msg(errTxt(e), true); }).then(function () { busy('#acPwOk', false); });
    };
    $('#acDelOk').onclick = function () {
      var pw = $('#acDel').value, btn = $('#acDelOk'); if (!pw) return msg('Введи пароль для подтверждения', true);
      if (!btn.dataset.s) { btn.dataset.s = 1; btn.textContent = 'Точно удалить? Нажми ещё раз'; return; }
      busy('#acDelOk', true); var uid = SNL.user.uid;
      reauth(pw).then(function () { window.__reset = 1; return SNL.wipeCloud(); })
        .then(function () { return SNL_FB.auth.currentUser.delete(); })
        .then(function () {
          try { window.__reset = 1; localStorage.removeItem('snl_ts:' + uid); localStorage.removeItem(SNL.localKey || ('snail-tamagotchi-v1:' + uid)); } catch (e) { }
          location.replace('index.html');
        })
        .catch(function (e) { window.__reset = 0; msg(errTxt(e), true); busy('#acDelOk', false); btn.dataset.s = ''; btn.textContent = 'Удалить аккаунт навсегда'; });
    };
  };

  /* ---- админ ---- */
  var loadScript = function (src) { return new Promise(function (ok, bad) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); }); };
  SNL.openAdmin = function () {
    if (!SNL.isAdmin) return;           // для обычного игрока кнопки нет, а файл панели не подгружается
    var go = function () { admPanel(); };
    if (typeof admPanel === 'function') return go();
    loadScript(window.SNL_ADMIN_FILE).then(go, function () { toast('Не удалось загрузить админ-панель', 'bad'); });
  };
  SNL.esc = esc; SNL.legacyRaw = legacyRaw; SNL.LEGACY = LEGACY;
})();
