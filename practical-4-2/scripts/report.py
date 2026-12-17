from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from pathlib import Path

root = Path(__file__).resolve().parents[1]
shots = root / "docs" / "screenshots"
out = root / "docs" / "Отчет_Практическая_работа_4_2.docx"

doc = Document()
section = doc.sections[0]
section.top_margin = Inches(0.7)
section.bottom_margin = Inches(0.7)
title = doc.add_heading("ОТЧЁТ\nПрактическая работа №4.2", 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.add_run("Безопасная загрузка файлов, magic bytes и медиа-пайплайн (multer + sharp)").bold = True
doc.add_paragraph("Выполнил: Быстров Виталий Романович")
doc.add_paragraph("Группа: 07-23")
doc.add_paragraph("Цель работы", style="Heading 1")
doc.add_paragraph("Освоить безопасную загрузку файлов через Multer, проверку формата по сигнатуре байтов и серверную обработку изображений с помощью Sharp.")
doc.add_paragraph("Реализация", style="Heading 1")
for item in [
    "Настроен Multer с memoryStorage(), ограничением 5 МБ и одним файлом на запрос. Ошибка LIMIT_FILE_SIZE обрабатывается middleware и возвращает HTTP 413.",
    "Реализована проверка magic bytes для JPEG, PNG и WebP. Для WebP проверяются RIFF и WEBP; пустые и короткие буферы безопасно отклоняются.",
    "Изображения обрабатываются Sharp: .rotate() учитывает EXIF Orientation, создаётся WebP-превью 300×300 и основная версия шириной не более 1200 px.",
    "SVG-водяной знак экранируется и ограничивается размерами итогового изображения. Основная версия сохраняется в WebP.",
    "Имена файлов генерируются через crypto.randomUUID(). Реестр manifest.json сохраняет сведения об изображениях между перезапусками.",
    "Реализованы GET /api/images, POST /api/images и DELETE /api/images/:id. Интерфейс показывает ошибки без alert() и позволяет просматривать и удалять изображения."
]:
    doc.add_paragraph(item, style="List Bullet")
doc.add_paragraph("Результаты проверки", style="Heading 1")
doc.add_paragraph("Автоматический тест проверяет JPEG, PNG, WebP, пустые/короткие буферы и отклонение RIFF/WAVE. Браузерный сценарий отправляет fake.jpg с обычным текстом и проверяет фактический HTTP 400, затем загружает настоящее изображение, проверяет появление карточки галереи и открывает полную версию с водяным знаком.")
for filename, caption in [
    ("01-fake-upload-400.png", "Рисунок 1 — Отклонение поддельного файла fake.jpg. В интерфейсе показана ошибка и фактический HTTP 400."),
    ("02-gallery.png", "Рисунок 2 — Галерея обработанных изображений: превью, исходный формат, размер до/после и экономия."),
    ("03-full-watermarked.webp.png", "Рисунок 3 — Полная версия изображения WebP с наложенным водяным знаком.")
]:
    doc.add_paragraph(caption, style="Caption")
    image = shots / filename
    if image.exists():
        doc.add_picture(str(image), width=Inches(6.2))
doc.add_paragraph("Ответы на вопросы для самопроверки", style="Heading 1")
answers = [
    ("Почему нельзя сохранять под исходным именем?", "Исходное имя может содержать опасные пути и символы, вызвать перезапись файлов или конфликт имён. Используется UUID."),
    ("Разница mimetype и magic bytes?", "Mimetype и расширение контролируются клиентом и могут быть подделаны. Magic bytes проверяют фактическую сигнатуру содержимого Buffer."),
    ("Почему Sharp повышает безопасность?", "Sharp декодирует и заново кодирует изображение, поэтому повреждённые данные не проходят обработку, а посторонние вложенные данные не переносятся в новый файл."),
    ("Зачем rotate() без аргументов?", "Sharp применяет ориентацию из EXIF к пикселям перед удалением метаданных, чтобы фото не оказалось повёрнутым неправильно."),
    ("Риски EXIF?", "Метаданные могут раскрыть GPS-координаты, дату съёмки и сведения об устройстве пользователя."),
    ("Почему нельзя задавать Content-Type вручную для FormData?", "Браузер должен самостоятельно сформировать multipart boundary. Ручной заголовок без корректного boundary мешает Multer разобрать запрос.")
]
for q, a in answers:
    doc.add_paragraph(q, style="Heading 2")
    doc.add_paragraph(a)
doc.add_paragraph("Вывод", style="Heading 1")
doc.add_paragraph("В ходе работы создан модульный сервис безопасной загрузки и оптимизации изображений. Реализованы проверка сигнатур, лимиты загрузки, преобразование изображений в WebP, водяной знак, постоянный реестр и галерея.")
out.parent.mkdir(parents=True, exist_ok=True)
doc.save(out)
print(f"Report created: {out}")
