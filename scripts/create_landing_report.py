from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parents[1] / "landing-mini"
OUT = ROOT / "Отчет_Контрольная_точка_2_Мини_лендинг.docx"

doc = Document()
section = doc.sections[0]
section.top_margin = Inches(0.65)
section.bottom_margin = Inches(0.65)
section.left_margin = Inches(0.8)
section.right_margin = Inches(0.8)

styles = doc.styles
styles["Normal"].font.name = "Arial"
styles["Normal"].font.size = Pt(10)
styles["Normal"].font.color.rgb = RGBColor(35, 36, 32)
for name in ("Title", "Heading 1", "Heading 2"):
    styles[name].font.name = "Arial"

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("КОНТРОЛЬНАЯ ТОЧКА № 2")
r.bold = True
r.font.size = Pt(13)
r.font.color.rgb = RGBColor(110, 132, 42)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("Мини-проект «Статический лендинг»")
r.bold = True
r.font.size = Pt(23)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.add_run("Выполнил: Быстров Виталий Романович\nГруппа: 07-23").font.size = Pt(11)

doc.add_paragraph("")
doc.add_heading("1. Цель работы", level=1)
doc.add_paragraph("Закрепить навыки создания статических страниц на Next.js App Router, компонентной архитектуры, CSS-модулей и адаптивной вёрстки.")

doc.add_heading("2. Выбор референса и планирование", level=1)
doc.add_paragraph("В качестве визуального ориентира выбран проект «Web page design for SARA studio» на Behance. В нём используются минималистичная композиция, сеточная структура, свободное пространство и современная типографика. На основе этих принципов разработан самостоятельный макет лендинга креативной студии NOVA.")
p = doc.add_paragraph("Ссылка на референс: https://www.behance.net/gallery/222654045/Web-page-design-for-SARA-studio")
p.paragraph_format.space_after = Pt(6)
ref_img = ROOT / "docs" / "reference-behance.png"
if ref_img.exists():
    doc.add_picture(str(ref_img), width=Inches(6.2))
    doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
    doc.add_paragraph("Рисунок 1 — страница выбранного референса Behance.")

doc.add_heading("3. Секции лендинга", level=1)
for item in [
    "Header — логотип NOVA, навигация и контактная ссылка.",
    "Hero — главный заголовок, описание, CTA-кнопка и декоративная геометрическая композиция.",
    "Features — три направления работы: стратегия, айдентика и цифровой опыт; карточки расположены с помощью CSS Grid.",
    "Footer — контактный адрес, копирайт и ссылка для перехода наверх."
]:
    doc.add_paragraph(item, style="List Bullet")

doc.add_heading("4. Цветовая палитра и типографика", level=1)
for item in [
    "Основной фон: #F3F1E9 — тёплый светлый оттенок.",
    "Основной текст: #171815 — графитовый.",
    "Акцент: #D7F36A — лаймовый.",
    "Фон секции Features: #E8E7DD.",
    "Основной шрифт: Arial / Helvetica; акцентная антиква: Georgia."
]:
    doc.add_paragraph(item, style="List Bullet")

doc.add_heading("5. Структура и реализация проекта", level=1)
doc.add_paragraph("Проект создан на Next.js 15 с TypeScript и App Router. Главная страница собирается из переиспользуемых компонентов:")
for item in [
    "app/layout.tsx — корневой layout, подключение глобальных стилей и metadata.",
    "app/page.tsx — последовательное подключение Header, Hero, Features и Footer.",
    "app/globals.css — сброс отступов, базовая типографика и CSS-переменные.",
    "components/Header.tsx, Hero.tsx, Features.tsx, Footer.tsx — секции лендинга.",
    "Файлы *.module.css — локальные стили компонентов."
]:
    doc.add_paragraph(item, style="List Bullet")
doc.add_paragraph("Для мобильной версии предусмотрено раскрывающееся меню. Сетка карточек перестраивается с трёх колонок в одну, размеры заголовков и отступы адаптируются через медиазапросы.")

doc.add_heading("6. Проверка адаптивности", level=1)
doc.add_paragraph("Скриншоты получены автоматически в Chromium после запуска production-сборки проекта. Проверены ширины 375 px, 768 px и 1440 px.")
for filename, caption, width in [
    ("landing-375.png", "Рисунок 2 — мобильная версия, ширина 375 px.", 2.1),
    ("landing-768.png", "Рисунок 3 — планшетная версия, ширина 768 px.", 3.4),
    ("landing-1440.png", "Рисунок 4 — десктопная версия, ширина 1440 px.", 6.2),
]:
    img = ROOT / "screenshots" / filename
    if img.exists():
        doc.add_page_break()
        doc.add_paragraph(caption)
        doc.add_picture(str(img), width=Inches(width))
        doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_heading("7. Проверка качества", level=1)
doc.add_paragraph("В GitHub Actions успешно выполнены установка зависимостей, проверка ESLint, production-сборка Next.js, запуск production-сервера и создание трёх скриншотов в Chromium. Результат workflow: success.")
doc.add_paragraph("Репозиторий проекта: https://github.com/Vitalik1737/javascript-homework/tree/main/landing-mini")
doc.add_paragraph("Workflow проверки: https://github.com/Vitalik1737/javascript-homework/actions")

doc.add_heading("8. Вывод", level=1)
doc.add_paragraph("В ходе работы создан адаптивный статический лендинг на Next.js App Router. Страница разделена на независимые компоненты, стили изолированы с помощью CSS-модулей, глобальные параметры вынесены в globals.css. Проект собран и проверен, скриншоты для трёх контрольных разрешений подготовлены.")

doc.save(OUT)
print(f"Report created: {OUT}")
