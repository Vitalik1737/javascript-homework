const $ = (id) => document.getElementById(id);
let deferredPrompt = null;
const formatTime = (value) => value ? new Date(value).toLocaleTimeString('ru-RU') : 'Время неизвестно';

function setNetworkStatus() {
  const online = navigator.onLine;
  $('network-status').textContent = online ? 'В сети' : 'Вы офлайн';
  $('network-dot').className = 'dot ' + (online ? 'online' : 'offline');
}
window.addEventListener('online', setNetworkStatus);
window.addEventListener('offline', setNetworkStatus);
setNetworkStatus();

function renderNews(data) {
  const items = data.items || [];
  $('news-list').innerHTML = items.length ? items.map(item => `<article class="news-card"><span class="category">${item.category}</span><h3>${item.title}</h3><p>${item.summary}</p></article>`).join('') : '<p class="muted">Новостей пока нет.</p>';
  $('news-time').textContent = 'Ответ сервера: ' + formatTime(data.serverTime);
}
function renderTips(data) {
  const items = data.items || [];
  $('tips-list').innerHTML = items.length ? items.map(item => `<article class="tip-card"><h3>${item.title}</h3><p>${item.text}</p></article>`).join('') : '<p class="muted">Советов пока нет.</p>';
  $('tips-time').textContent = 'Обновлено: ' + formatTime(data.updatedAt);
}
async function loadNews() {
  try {
    const response = await fetch('/api/news');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    renderNews(await response.json());
  } catch (error) {
    $('news-list').innerHTML = '<p class="muted">Новости пока недоступны.</p>';
  }
}
async function loadTips() {
  try {
    const response = await fetch('/api/tips');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    renderTips(await response.json());
  } catch (error) {
    $('tips-list').innerHTML = '<p class="muted">Советы пока недоступны.</p>';
  }
}
async function refreshData() {
  $('refresh-btn').disabled = true;
  await Promise.all([loadNews(), loadTips()]);
  $('last-updated').textContent = 'Последний запрос: ' + new Date().toLocaleTimeString('ru-RU');
  $('refresh-btn').disabled = false;
}
$('refresh-btn').addEventListener('click', refreshData);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      $('sw-status').textContent = 'Service Worker: активен · scope ' + registration.scope;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        $('sw-status').textContent = 'Service Worker: управляет страницей';
      });
    } catch (error) {
      $('sw-status').textContent = 'Service Worker: ошибка регистрации';
      console.error(error);
    }
  });
} else {
  $('sw-status').textContent = 'Service Worker не поддерживается этим браузером';
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  $('install-btn').hidden = false;
});
$('install-btn').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  $('install-btn').hidden = true;
});
window.addEventListener('appinstalled', () => {
  $('install-btn').hidden = true;
  deferredPrompt = null;
});
refreshData();