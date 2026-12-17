from docx import Document
from docx.shared import Inches
from pathlib import Path
root=Path(__file__).resolve().parents[1]
d=Document()
d.add_heading('Практическая работа №4.1',0)
d.add_paragraph('Потоки (Streams), HTTP Range-запросы и архивация на лету')
d.add_paragraph('Выполнил: Быстров Виталий Романович\nГруппа: 07-23')
d.add_heading('Цель работы',1)
d.add_paragraph('Изучить потоковую обработку файлов в Node.js, backpressure, pipeline(), HTTP Range и потоковую генерацию ZIP-архивов.')
d.add_heading('Выполненные задания',1)
for x in ['Создан benchmark.js: генерация файла более 50 МБ с обработкой события drain и сравнение буферного и потокового gzip-сжатия.','Реализован GET /api/stream/:filename с безопасной проверкой пути, MIME и статусами 200, 206, 404, 416.','Реализованы GET /api/media и GET /api/files.','Реализован GET /api/archive: предварительная проверка файлов, обработка одного/нескольких файлов, manifest.txt и отмена при обрыве соединения.','Создан интерфейс public/index.html с медиаплеером и формой ZIP. Логика вынесена в services/.']:
 d.add_paragraph(x,style='List Bullet')
d.add_heading('Результаты проверки',1)
d.add_paragraph('В папке docs/screenshots размещены реальные снимки интерфейса, HTTP Range 206 и содержимого ZIP-архива.')
for fn,caption in [('01-benchmark-terminal.png','Рисунок 1 — вывод benchmark.js в терминале.'),('02-interface.png','Веб-интерфейс медиа- и файлового шлюза.'),('02-range-206.png','Рисунок 2 — проверка перемотки и HTTP 206.'),('03-zip-selection.png','Рисунок 3 — форма выбора файлов для ZIP.')]:
 p=root/'docs'/'screenshots'/fn
 if p.exists():
  d.add_paragraph(caption);d.add_picture(str(p),width=Inches(6.2))
d.add_heading('Вывод',1)
d.add_paragraph('Реализованы потоковая обработка файлов, поддержка Range-запросов и формирование ZIP непосредственно в HTTP-ответе. Проверены безопасная обработка путей и архивация одного и нескольких файлов.')
d.save(root/'docs'/'Отчет_Практическая_работа_4_1.docx')
