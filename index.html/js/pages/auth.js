/* Страница входа и регистрации (почта + пароль, сброс пароля, подтверждение почты). */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var q = new URLSearchParams(location.search), opt = window.SNL_OPTIONS || {}, MIN = opt.minPassword || 8;
  var next = ['game.html', 'index.html'].indexOf(q.get('next')) >= 0 ? q.get('next') : 'game.html';   // только свои страницы
  var mode = q.get('mode') === 'register' ? 'register' : 'login';
  var msg = $('#msg'), goBtn = $('#go');

  var ERR = {
    'auth/invalid-email': 'Проверь адрес почты — похоже, в нём опечатка.',
    'auth/missing-email': 'Введи почту.',
    'auth/user-not-found': 'Аккаунта с такой почтой нет.',
    'auth/wrong-password': 'Неверный пароль.',
    'auth/invalid-credential': 'Неверная почта или пароль.',
    'auth/invalid-login-credentials': 'Неверная почта или пароль.',
    'auth/email-already-in-use': 'Эта почта уже зарегистрирована — попробуй войти.',
    'auth/weak-password': 'Пароль слишком простой — минимум ' + MIN + ' символов.',
    'auth/too-many-requests': 'Слишком много попыток. Подожди пару минут и попробуй снова.',
    'auth/network-request-failed': 'Нет связи с интернетом.',
    'auth/user-disabled': 'Этот аккаунт отключён.',
    'auth/operation-not-allowed': 'Вход по почте не включён в Firebase (Authentication → Sign-in method → Email/Password).'
  };
  var say = function (t, ok) { msg.textContent = t || ''; msg.className = 'msg' + (ok ? ' ok' : ''); };
  var fail = function (e) { say(ERR[e && e.code] || ('Что-то пошло не так (' + (e && e.code || e) + ').')); };
  var busy = function (b) { goBtn.disabled = b || Date.now() < (window.__lock || 0); };
  var emailOk = function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s); };

  function setMode(m) {
    mode = m; say('');
    [].forEach.call(document.querySelectorAll('#tabs button'), function (b) { b.classList.toggle('on', b.dataset.m === m); });
    $('#tabs').hidden = m === 'reset';
    $('#rowNick').hidden = $('#rowPass2').hidden = $('#rowTerms').hidden = $('#strength').hidden = m !== 'register';
    $('#rowPass').hidden = m === 'reset';
    $('#welcome').textContent = m === 'login' ? 'С возвращением! Войди, чтобы продолжить с того места, где остановился(ась).' : m === 'register' ? 'Создай аккаунт — прогресс улитки будет храниться в облаке и не пропадёт, даже если сменишь телефон.' : 'Укажи почту — пришлём ссылку для нового пароля.';
    $('#rowRem').hidden = m === 'register'; $('#welcome').hidden = false;
    $('#forgot').hidden = m !== 'login'; $('#backLogin').hidden = m !== 'reset';
    $('#pass').autocomplete = m === 'register' ? 'new-password' : 'current-password';
    goBtn.textContent = m === 'login' ? 'Войти' : m === 'register' ? 'Создать аккаунт' : 'Отправить ссылку для сброса';
    document.title = (m === 'register' ? 'Регистрация' : m === 'reset' ? 'Сброс пароля' : 'Вход') + ' — Snail Tamagotchi';
  }
  function strength(p) {
    var s = 0; if (p.length >= MIN) s++; if (p.length >= 12) s++; if (/[a-zа-я]/.test(p) && /[A-ZА-Я]/.test(p)) s++; if (/\d/.test(p)) s++; if (/[^\wа-яА-Я]/.test(p)) s++;
    return Math.min(4, s);
  }

  if (!window.SNL_FB || !SNL_FB.ready) { $('#cfgWarn').hidden = false; }
  document.getElementById('tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  $('#forgot').onclick = function () { setMode('reset'); };
  $('#backLogin').onclick = function () { setMode('login'); };
  [].forEach.call(document.querySelectorAll('.eye'), function (b) { b.onclick = function () { var i = document.getElementById(b.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; }; });
  $('#pass').addEventListener('input', function () {
    if (mode !== 'register') return; var p = this.value, n = strength(p), bar = $('#strength i');
    bar.style.width = (p ? 25 * Math.max(1, n) : 0) + '%'; bar.style.background = ['#e8737f', '#e8737f', '#f0b45a', '#8fc96a', '#3f8f5a'][n];
    $('#strengthT').textContent = p ? ['Слабый', 'Слабый', 'Так себе', 'Хороший', 'Отличный'][n] + ' · минимум ' + MIN + ' символов' : '';
  });

  $('#f').addEventListener('submit', function (ev) {
    ev.preventDefault(); if (!SNL_FB.ready) return say('Сначала настрой Firebase (см. README).');
    var auth = SNL_FB.auth, email = $('#email').value.trim(), pass = $('#pass').value;
    if (!emailOk(email)) return say('Введи корректную почту.');
    if (mode === 'reset') {
      busy(true); auth.sendPasswordResetEmail(email).then(function () { say('Если такая почта зарегистрирована, мы отправили письмо со ссылкой для сброса.', true); }).catch(fail).then(function () { busy(false); });
      return;
    }
    if (mode === 'login') {
      if (!pass) return say('Введи пароль.');
      busy(true); auth.signInWithEmailAndPassword(email, pass).then(afterAuth).catch(function (e) { fail(e); busy(false); });
      return;
    }
    var nick = $('#nick').value.trim();
    if (nick.length < 2) return say('Имя — минимум 2 символа.');
    if (pass.length < MIN) return say('Пароль — минимум ' + MIN + ' символов.');
    if (pass !== $('#pass2').value) return say('Пароли не совпадают.');
    if (!$('#terms').checked) return say('Поставь галочку, чтобы продолжить.');
    busy(true);
    auth.createUserWithEmailAndPassword(email, pass).then(function (c) {
      return c.user.updateProfile({ displayName: nick }).catch(function () { }).then(function () { return c.user.sendEmailVerification().catch(function () { }); }).then(function () { return c; });
    }).then(afterAuth).catch(function (e) { fail(e); busy(false); });
  });

  function afterAuth() { var u = SNL_FB.auth.currentUser; if (opt.requireVerifiedEmail && u && !u.emailVerified) return showVerify(u); location.replace(next); }
  function showVerify(u) {
    $('#formView').hidden = true; $('#verifyView').hidden = false; $('#vMail').textContent = u.email;
    $('#vDone').onclick = function () { u.reload().then(function () { if (SNL_FB.auth.currentUser.emailVerified) location.replace(next); else $('#vMsg').textContent = 'Почта пока не подтверждена.'; }); };
    $('#vResend').onclick = function () { u.sendEmailVerification().then(function () { $('#vMsg').className = 'msg ok'; $('#vMsg').textContent = 'Письмо отправлено ещё раз.'; }).catch(function (e) { $('#vMsg').className = 'msg'; $('#vMsg').textContent = ERR[e.code] || 'Не получилось отправить.'; }); };
    $('#vOut').onclick = function () { SNL_FB.auth.signOut().then(function () { location.replace('auth.html'); }); };
  }

  /* --- удобства и мягкая защита на стороне страницы (настоящая защита — на сервере Firebase, см. README) --- */
  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } }, del: function (k) { try { localStorage.removeItem(k); } catch (e) { } } };
  var saved = LS.get('snl_email'); if (saved) { $('#email').value = saved; }
  var TYPO = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.con': 'gmail.com', 'gnail.com': 'gmail.com', 'yandex.ry': 'yandex.ru', 'yandx.ru': 'yandex.ru', 'mail.ry': 'mail.ru', 'mial.ru': 'mail.ru', 'bk.ry': 'bk.ru', 'outlok.com': 'outlook.com' };
  $('#email').addEventListener('blur', function () {
    var v = this.value.trim(), m = v.split('@'); if (m.length === 2 && TYPO[m[1].toLowerCase()]) { var fix = m[0] + '@' + TYPO[m[1].toLowerCase()]; say('Может быть, ты имел(а) в виду ' + fix + '? Нажми сюда, чтобы исправить.'); msg.style.cursor = 'pointer'; msg.onclick = function () { $('#email').value = fix; say(''); msg.onclick = null; msg.style.cursor = ''; }; }
  });
  var caps = function (e) { if (e.getModifierState) $('#caps').hidden = !e.getModifierState('CapsLock'); };
  $('#pass').addEventListener('keyup', caps); $('#pass').addEventListener('keydown', caps); $('#pass').addEventListener('blur', function () { $('#caps').hidden = true; });
  var rules = function (p) { var ok = { len: p.length >= MIN, mix: /[a-zа-я]/.test(p) && /[A-ZА-Я]/.test(p), num: /\d/.test(p), sym: /[^\wа-яА-Я]/.test(p) }; [].forEach.call(document.querySelectorAll('#rules li'), function (li) { li.classList.toggle('ok', !!ok[li.dataset.r]); }); };
  $('#pass').addEventListener('input', function () { rules(this.value); });
  $('#genPw').onclick = function () {
    var A = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!?#$%', out = '', a = new Uint32Array(16); (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < 16; i++) out += A[a[i] % A.length];
    $('#pass').value = $('#pass2').value = out; $('#pass').type = $('#pass2').type = 'text'; $('#pass').dispatchEvent(new Event('input')); say('Пароль придуман. Сохрани его в менеджере паролей или запиши!', true);
  };
  /* ограничение частоты попыток входа в браузере: 5 ошибок подряд → пауза 30 секунд (серверный лимит у Firebase тоже есть) */
  var fails = 0, lockUntil = 0, lockTimer = null;
  var tickLock = function () { var left = Math.ceil((lockUntil - Date.now()) / 1000); if (left > 0) { goBtn.disabled = true; goBtn.textContent = 'Подожди ' + left + ' с…'; lockTimer = setTimeout(tickLock, 500); } else { goBtn.disabled = false; setMode(mode); } };
  var onFail = function () { if (mode !== 'login') return; fails++; if (fails >= 5) { fails = 0; lockUntil = window.__lock = Date.now() + 30000; tickLock(); } };
  var _fail = fail; fail = function (e) { _fail(e); onFail(); };
  var _afterAuth = afterAuth; afterAuth = function () { if ($('#remember').checked) LS.set('snl_email', $('#email').value.trim()); else LS.del('snl_email'); return _afterAuth(); };

  setMode(mode);
  if (!saved) $('#email').focus(); else if (mode === 'login') $('#pass').focus();
  if (SNL_FB && SNL_FB.ready) SNL_FB.whenUser.then(function (u) { if (!u) return; if (opt.requireVerifiedEmail && !u.emailVerified) showVerify(u); else location.replace(next); });
})();
