/* Инициализация Firebase (SDK «compat» подключается тегами <script> на странице). */
(function () {
  var c = window.SNL_FIREBASE_CONFIG || {};
  var ok = c.apiKey && !/ВСТАВЬ|ВАШ-/.test(c.apiKey + c.projectId + c.appId) && window.firebase;
  window.SNL_FB = { ready: !!ok, auth: null, db: null };
  if (!ok) { console.warn('Firebase не настроен: заполни js/core/firebase-config.js'); return; }
  var app = firebase.apps.length ? firebase.app() : firebase.initializeApp(c);
  SNL_FB.auth = firebase.auth();
  try { SNL_FB.db = firebase.firestore(); } catch (e) { /* на страницах без Firestore SDK */ }
  /* вход запоминается на устройстве (до явного выхода) */
  try { SNL_FB.auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL); } catch (e) { }
  /* promise: первое известное состояние входа */
  SNL_FB.whenUser = new Promise(function (res) { var off = SNL_FB.auth.onAuthStateChanged(function (u) { off(); res(u); }); });
})();
