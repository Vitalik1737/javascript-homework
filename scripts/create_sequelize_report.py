from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from pathlib import Path

root = Path(__file__).resolve().parents[1] / "sequelize-models"
doc = Document()
section = doc.sections[0]
section.top_margin = Inches(0.65)
section.bottom_margin = Inches(0.65)

title = doc.add_heading("ОТЧЁТ", 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
p = doc.add_paragraph("по контрольной точке №3 «Модели Sequelize»")
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p = doc.add_paragraph("Выполнил: Быстров Виталий Романович\nГруппа: 07-23\nТема: заметки / todo (вариант №39)")
p.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_heading("1. Цель работы", level=1)
doc.add_paragraph("Закрепить навыки создания моделей Sequelize, настройки связи один-ко-многим, синхронизации таблиц, заполнения базы тестовыми данными и выполнения базовых запросов.")
doc.add_heading("2. Используемые технологии", level=1)
doc.add_paragraph("Next.js App Router, TypeScript, Sequelize 6, SQLite, Node.js.")
doc.add_heading("3. Модели и связь", level=1)
doc.add_paragraph("В проекте созданы две модели: Tag (категория) и Note (заметка). Одна категория может содержать несколько заметок. Связь задана методами Tag.hasMany(Note) и Note.belongsTo(Tag) через внешний ключ tagId.")
doc.add_paragraph("Типы полей: name — STRING(60), color — STRING(7), title — STRING(120), content — TEXT, isPinned — BOOLEAN. Для обеих моделей включены временные метки createdAt и updatedAt.")
doc.add_heading("4. Создание таблиц и тестовые данные", level=1)
doc.add_paragraph("В seed.js вызывается sequelize.sync({ force: true }). Затем через bulkCreate добавляются 4 категории и 5 заметок. Каждая заметка связана с категорией по tagId.")
doc.add_heading("5. Выполненные запросы", level=1)
for item in [
    "findAll() — получение всех заметок.",
    "findByPk(1) — получение заметки по первичному ключу.",
    "findAll({ where: { isPinned: true } }) — фильтрация закреплённых заметок.",
    "findAll({ include: [{ model: Tag }] }) — получение заметок вместе с категорией.",
    "create() — создание новой заметки."
]:
    doc.add_paragraph(item, style="List Bullet")
doc.add_heading("6. Скриншоты адаптивной версии", level=1)
for filename, caption in [
    ("notes-375.png", "Ширина экрана 375 px (мобильная версия)"),
    ("notes-768.png", "Ширина экрана 768 px (планшетная версия)"),
    ("notes-1440.png", "Ширина экрана 1440 px (настольная версия)")
]:
    path = root / "screenshots" / filename
    if path.exists():
        doc.add_paragraph(caption)
        doc.add_picture(str(path), width=Inches(6.2))
doc.add_heading("7. Запуск проекта", level=1)
doc.add_paragraph("npm install\nnpm run seed\nnpm run queries\nnpm run dev")
doc.add_heading("8. Вывод", level=1)
doc.add_paragraph("В ходе работы создан проект заметок на Next.js с базой SQLite и моделями Sequelize. Таблицы синхронизируются, тестовые записи добавляются, связь один-ко-многим используется в запросе include. Реализованы и продемонстрированы пять базовых операций Sequelize.")
doc.save(root / "Отчет_Контрольная_точка_3_Sequelize.docx")
print("Word report created")
