# Практическая работа №4.2 — Безопасная загрузка файлов

**Выполнил:** Быстров Виталий Романович  
**Группа:** 07-23

## Запуск
```bash
npm install
npm start
```
Откройте http://localhost:3000. Максимальный размер файла — 5 МБ.

## Реализовано
- Multer memoryStorage, лимит 5 МБ и обработка MulterError (413).
- Проверка JPEG/PNG/WebP по magic bytes.
- Sharp: EXIF orientation через rotate(), WebP thumbnail 300×300 и основная версия до 1200 px.
- SVG watermark с экранированием XML и ограничением размеров.
- UUID-имена, manifest.json, просмотр и удаление изображений.
- Интерфейс загрузки, галерея, обработка ошибок без alert().
- Скриншоты и отчёт формируются GitHub Actions.

Папки node_modules и uploads исключены через .gitignore.
