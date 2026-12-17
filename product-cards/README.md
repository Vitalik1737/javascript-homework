# Практическая работа: карточки товаров на Tailwind CSS

## Запуск
```bash
npm install
npm run dev
```
Откройте http://localhost:3000.

## Структура
- `data/products.ts` — тип Product и четыре товара.
- `components/ProductCard.tsx` — переиспользуемая карточка на `next/image`.
- `app/page.tsx` — адаптивная сетка `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`.
- `public/images/` — четыре локальные SVG-иллюстрации керамики.

Tailwind CSS v4 подключён через `@import 'tailwindcss';` и PostCSS.
