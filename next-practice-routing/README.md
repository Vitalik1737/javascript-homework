# Практическая работа — Маршрутизация и навигация в Next.js

## Запуск
`npm install` затем `npm run dev`, открыть http://localhost:3000.

## Маршруты
- `/` — главная
- `/about` — статическая страница
- `/blog` — список постов
- `/blog/1` — динамический пост
- `/blog/1/comments/5` — вложенный динамический комментарий
- `/courses` — раздел курсов с вложенным layout
- `/courses/nextjs` и `/courses/react` — динамические страницы курсов

В проекте используются Link, usePathname, useRouter, layout.tsx и template.tsx.
