/* ============================================================
   НАСТРОЙКИ FIREBASE — единственный файл, который нужно заполнить.
   Где взять значения: Firebase Console → ⚙️ Project settings →
   «Your apps» → Web app (</>) → SDK setup and configuration → Config.
   Эти ключи НЕ секретные: они предназначены для браузера.
   Защита данных — в правилах Firestore (firebase/firestore.rules).
   ============================================================ */
window.SNL_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAV8qrNHrxyPmJvcWoGGbf53MPhedZpuU4",
  authDomain: "ttestik-4e4f4.firebaseapp.com",
  databaseURL: "https://ttestik-4e4f4-default-rtdb.firebaseio.com",
  projectId: "ttestik-4e4f4",
  storageBucket: "ttestik-4e4f4.firebasestorage.app",
  messagingSenderId: "336326582487",
  appId: "1:336326582487:web:0194e5b4647b65257dd092"
};

window.SNL_OPTIONS = {
  // true — пускать в игру только после подтверждения почты (письмо со ссылкой)
  requireVerifiedEmail: true,
  minPassword: 8,
  // сколько секунд ждать между отправками сохранения в облако
  syncDelaySec: 20
};
