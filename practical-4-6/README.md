# Практическая работа №4.6 — DevPulse PWA

**Выполнил:** Быстров Виталий Романович  
**Группа:** 07-23

## Запуск
1. Установить Node.js 18+.
2. В терминале открыть папку `practical-4-6`.
3. Выполнить `npm install`.
4. Выполнить `npm start`.
5. Открыть http://localhost:3000 (Service Worker работает на localhost).

## Реализовано
- Web App Manifest с standalone, scope, theme_color и иконками 192×192 и 512×512.
- Express API: `/api/news` и `/api/tips` (второй маршрут задерживает ответ на 700 мс).
- Регистрация Service Worker из корня сайта; App Shell precache, skipWaiting, clients.claim и очистка старых кэшей.
- Network-First для новостей, Stale-While-Revalidate для советов, Cache-First для статических ресурсов.
- Offline-страница и индикатор сети.
- Кнопка установки через beforeinstallprompt и appinstalled.

## Ответы на вопросы
1. Для установки PWA нужны HTTPS (или localhost для разработки), корректный Web App Manifest с именем, start_url, display и подходящими иконками; для офлайн-возможностей используется Service Worker. Конкретные критерии показа install prompt зависят от браузера.
2. Service Worker в корне сайта получает scope `/` и может контролировать страницы и API по всему сайту. Вложенный файл по умолчанию ограничен своей директорией.
3. Старые кэши удаляют, чтобы не расходовать место и не отдавать устаревшие файлы после обновления приложения.
4. Network-First ждёт сеть и отдаёт свежий ответ, а Stale-While-Revalidate сразу отдаёт кэш и обновляет его в фоне.
5. Response имеет одноразовый поток тела. clone() создаёт копию, чтобы одну вернуть странице, а вторую сохранить.
6. event.waitUntil() продлевает жизнь события fetch, пока фоновое обновление кэша не завершится.
7. App Shell — минимальный набор ресурсов интерфейса, необходимых для запуска приложения.

## Проверка
- DevTools → Application → Manifest: проверьте имя и обе иконки.
- Application → Service Workers: проверьте активный `/sw.js`.
- Application → Cache Storage: должны появиться `static-v1` и `runtime-v1`.
- Network → Offline: обновите страницу; проверьте статус «Вы офлайн» и ответы от ServiceWorker.
- Откройте `http://localhost:3000/unknown-page` в Offline — должна показаться `offline.html`.
- Для проверки обновления кэша поменяйте `CACHE_VERSION` на `v2`, сохраните файл и перезагрузите страницу.

## Скриншоты
Требуемые реальные снимки DevTools нужно сохранить в `docs/`:
1. `01-manifest.png` — Application → Manifest.
2. `02-service-worker-cache.png` — Service Workers и Cache Storage.
3. `03-offline.png` — Offline-режим с данными и вкладкой Network.
4. Дополнительно `04-offline-page.png` — offline.html на неизвестном URL.

Скриншоты не подменены макетами: папка docs содержит инструкцию, пока реальные снимки не сделаны.