# Контрольная точка №2 — Мини-лендинг NOVA

Статический адаптивный лендинг креативной студии на Next.js App Router и TypeScript.

## Запуск
```bash
npm install
npm run dev
```
Откройте http://localhost:3000.

## Структура
- `app/layout.tsx` — корневой layout и metadata.
- `app/page.tsx` — сборка страницы.
- `app/globals.css` — глобальный сброс и переменные палитры.
- `components/Header.tsx` — шапка с адаптивным мобильным меню.
- `components/Hero.tsx` — главный экран и CTA.
- `components/Features.tsx` — сетка направлений студии.
- `components/Footer.tsx` — подвал и контакты.
- CSS Modules — локальные стили каждого компонента.
- `docs/` — описание референса, секций, палитры и проверок.

## Секции
Header → Hero → Features → Footer.

## Адаптивность
Проверочные ширины: 375 px, 768 px и 1440 px. Мобильное меню и сетка карточек перестраиваются на узких экранах.
