from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from PIL import Image
import os

os.makedirs('docs/screenshots', exist_ok=True)
pdf1='docs/screenshots/pdf-page-1.png'
pdf2='docs/screenshots/pdf-page-2.png'
if os.path.exists(pdf1) and os.path.exists(pdf2):
    a=Image.open(pdf1).convert('RGB'); b=Image.open(pdf2).convert('RGB')
    h=max(a.height,b.height); a=a.resize((int(a.width*h/a.height),h)); b=b.resize((int(b.width*h/b.height),h))
    canvas=Image.new('RGB',(a.width+b.width+24,h+20),'white')
    canvas.paste(a,(0,10)); canvas.paste(b,(a.width+24,10))
    canvas.save('docs/screenshots/01-multipage-pdf.png')
doc=Document()
sec=doc.sections[0]; sec.top_margin=Inches(.65); sec.bottom_margin=Inches(.65)
doc.add_heading('Практическая работа №4.3',0)
p=doc.add_paragraph('Генерация PDF, QR-кодов и Excel в Node.js')
p.alignment=WD_ALIGN_PARAGRAPH.CENTER
doc.add_paragraph('Выполнил: Быстров Виталий Романович')
doc.add_paragraph('Группа: 07-23')
doc.add_heading('Цель работы',level=1)
doc.add_paragraph('Освоить генерацию многостраничных PDF-документов с кириллицей и QR-кодом, создание форматированных книг XLSX с формулами и потоковую отдачу документов через Express.')
doc.add_heading('Реализованные компоненты',level=1)
for x in ['Массив тестовых заказов с тремя статусами и крупным заказом из 28 позиций.','PDFKit: встроенные шрифты с кириллицей, динамическая таблица с переносом длинных названий, повтор шапки, QR-код из Buffer и нумерация страниц.','ExcelJS: листы «Сводка по заказам» и «Детализация позиций», стили, фильтры, закреплённые строки, денежные форматы и формулы SUM, SUMIF, COUNTA.','Express API: список и просмотр заказов, inline/attachment PDF, экспорт XLSX и фильтрация по статусу.','Веб-панель для выбора статуса и экспорта документов.']:
    doc.add_paragraph(x,style='List Bullet')
doc.add_heading('Скриншоты',level=1)
shots=[
('01-multipage-pdf.png','Многостраничный PDF с кириллицей, QR-кодом, длинными позициями и нумерацией.'),
('02-excel-preview.png','Представление книги Excel: сводка, формула итога и вкладки двух листов.'),
('03-network-headers.png','Заголовки HTTP-ответов PDF и XLSX, полученные запросами к Express API.'),
('03-web-interface.png','Веб-интерфейс сервиса экспорта.')
]
for name,caption in shots:
    path='docs/screenshots/'+name
    if os.path.exists(path):
        doc.add_paragraph(caption)
        doc.add_picture(path,width=Inches(6.2))
doc.add_heading('Вывод',level=1)
doc.add_paragraph('В ходе работы создан серверный сервис экспорта документов. PDF формируется потоком с поддержкой кириллицы, QR-кодом и переносом таблицы между страницами. Excel-книга содержит два связанных листа, форматирование и вычисляемые формулы. Сервер поддерживает фильтрацию заказов и корректные режимы выдачи файлов.')
doc.save('docs/Отчет_Практическая_работа_4_3.docx')
print('Word report generated')
