/* Порядок загрузки файлов игры. Порядок важен: файлы делят общие переменные,
   как будто это один большой скрипт. */
window.SNL_GAME_FILES = [
  'js/assets/turbo-video.js',
  'js/game/01-species-and-body-render.js',
  'js/game/02-realistic-snail.js',
  'js/game/03-terrarium-scenery.js',
  'js/game/04-sprayer.js',
  'js/game/05-minigames-core.js',
  'js/game/06-minigames-more.js',
  'js/game/07-minigames-new.js',
  'js/game/08-codes-daily-visitors.js',
  'js/game/09-stunt-livery.js',
  'js/game/10-stunt-egg.js',
  'js/game/11-news.js',
  'js/game/12-wall-climbing.js',
  'js/game/20-food-species.js',
  'js/game/21-state-and-save.js',
  'js/game/22-achievements.js',
  'js/game/23-terrarium-scene.js',
  'js/game/24-snail-behavior.js',
  'js/game/25-vet.js',
  'js/game/26-quests-diary.js',
  'js/game/27-newyear-scene.js',
  'js/game/27-newyear-event.js',
  'js/game/27-newyear-snail.js', 'js/game/27-newyear-items.js', 'js/game/27-newyear-extra.js',
  'js/game/28-games-ui-and-boot.js'
];
/* Админ-панель подгружается отдельно и только админу */
window.SNL_ADMIN_FILE = 'js/admin/admin-panel.js';
