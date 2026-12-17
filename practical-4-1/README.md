# Практическая работа №4.1 — Node.js Streams

Выполнил: Быстров Виталий Романович, группа 07-23.

## Запуск
```bash
npm install
npm run benchmark
npm test
npm start
```
Откройте http://localhost:3000.

## Реализовано
- benchmark.js: создание big.log 55 МБ с обработкой backpressure, сравнение gzipSync и pipeline.
- GET /api/stream/:filename: безопасный путь, MIME, 200/206/404/416, pipeline.
- GET /api/media, GET /api/files, GET /api/archive: потоковый ZIP с manifest.txt.
- public/index.html: медиаплеер с перемоткой и чекбоксы для ZIP.
- services/: отдельные модули безопасных путей, стриминга и архивации.
- docs/screenshots/: три фактических скриншота и отчёт.

Папки node_modules/ и tmp/ исключены из Git.
