# Контрольная точка №3 — Модели Sequelize

**Тема:** заметки / todo (вариант №39).  
**Студент:** Быстров Виталий Романович, группа 07-23.

## Реализовано
- Next.js App Router и JavaScript/TypeScript.
- Две модели Sequelize: `Tag` и `Note`.
- Связь 1:N: `Tag.hasMany(Note)`, `Note.belongsTo(Tag)`.
- SQLite для локальной базы данных.
- `sequelize.sync({ force: true })` создаёт таблицы.
- 4 категории и 5 заметок создаются через `bulkCreate()`.
- Пять запросов: `findAll()`, `findByPk()`, `findAll({ where })`, `findAll({ include })`, `create()`.

## Запуск
```bash
npm install
npm run seed
npm run queries
npm run dev
```
Откройте http://localhost:3000.

## Структура
- `models/index.js` — подключение SQLite, модели и ассоциация.
- `models/server.js` — экспорт моделей для Next.js.
- `scripts/seed.js` — синхронизация и тестовые данные.
- `scripts/queries.js` — демонстрация пяти запросов.
- `app/` — страница проекта и стили.

База `database.sqlite` создаётся автоматически после `npm run seed` и не загружается в Git.
