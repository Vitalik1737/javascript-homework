const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, 'public');

app.use(express.static(publicDir, { extensions: ['html'] }));

app.get('/api/news', (_req, res) => {
  res.json({
    serverTime: new Date().toISOString(),
    items: [
      { id: 1, title: 'Как устроен жизненный цикл Service Worker', category: 'PWA', summary: 'Разбираем install, activate и fetch.' },
      { id: 2, title: 'Cache Storage на практике', category: 'Кэширование', summary: 'Сохраняем ответы и управляем версиями кэша.' },
      { id: 3, title: 'Что такое App Shell', category: 'Архитектура', summary: 'Минимальный интерфейс для быстрого запуска.' },
      { id: 4, title: 'Работа веб-приложения без сети', category: 'Offline', summary: 'Резервные страницы и локальные данные.' },
      { id: 5, title: 'Установка PWA на устройство', category: 'Установка', summary: 'Манифест, иконки и standalone-режим.' },
      { id: 6, title: 'Диагностика PWA в DevTools', category: 'Инструменты', summary: 'Проверяем Manifest, Service Workers и Cache Storage.' },
      { id: 7, title: 'Три стратегии кэширования', category: 'Кэширование', summary: 'Cache-First, Network-First и Stale-While-Revalidate.' }
    ]
  });
});

app.get('/api/tips', (_req, res) => {
  setTimeout(() => {
    res.json({
      updatedAt: new Date().toISOString(),
      items: [
        { id: 1, title: 'Клонируйте Response', text: 'Перед cache.put() используйте response.clone().' },
        { id: 2, title: 'Проверяйте response.ok', text: 'Не сохраняйте ответы с HTTP-ошибками.' },
        { id: 3, title: 'Следите за версиями', text: 'Удаляйте устаревшие кэши в событии activate.' },
        { id: 4, title: 'Ограничивайте fetch', text: 'Обрабатывайте только GET-запросы своего origin.' },
        { id: 5, title: 'Проверяйте Offline', text: 'Используйте Network → Offline и Cache Storage.' }
      ]
    });
  }, 700);
});

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'API route not found' });
  res.sendFile(path.join(publicDir, 'index.html'), (err) => { if (err) next(err); });
});

app.listen(PORT, () => console.log(`DevPulse PWA запущено: http://localhost:${PORT}`));