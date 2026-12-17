# Практическая работа №1.2 — Создание Next.js приложения

**Студент:** Быстров Виталий Романович  
**Группа:** 07-23

## Запуск
```bash
npm install
npm run dev
```
Откройте http://localhost:3000.

## Реализовано
- Главная страница / со ссылками на статьи.
- /about — асинхронный Server Component.
- app/about/Counter.tsx — Client Component с 'use client' и useState.
- /blog/[slug] с generateStaticParams для двух статей.
- /api/hello возвращает JSON.
- Общий app/layout.tsx и глобальные стили.

## Проверка
```bash
npm run build
npm start
```
API: http://localhost:3000/api/hello
