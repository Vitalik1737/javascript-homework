import os
from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

doc = Document()
section = doc.sections[0]
section.top_margin = Inches(0.65)
section.bottom_margin = Inches(0.65)
section.left_margin = Inches(0.75)
section.right_margin = Inches(0.75)

styles = doc.styles
styles['Normal'].font.name = 'Arial'
styles['Normal'].font.size = Pt(10)
styles['Title'].font.name = 'Arial'
styles['Heading 1'].font.name = 'Arial'
styles['Heading 2'].font.name = 'Arial'

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run('ОТЧЁТ\\nпо практической работе')
r.bold = True
r.font.size = Pt(20)

p = doc.add_paragraph('«Стилизация компонента карточки товара с помощью Tailwind CSS»')
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.runs[0].bold = True

p = doc.add_paragraph('Выполнил: Быстров Виталий Романович\\nГруппа: 07-23')
p.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_heading('Цель работы', level=1)
doc.add_paragraph('Закрепить навыки настройки Tailwind CSS в Next.js, создания переиспользуемого компонента карточки товара и построения адаптивной сетки.')

doc.add_heading('Выполнение работы', level=1)
items = [
('1. Подготовка проекта', "Создан проект Next.js с TypeScript, App Router и Tailwind CSS v4. Утилиты Tailwind подключены в app/globals.css строкой @import 'tailwindcss';. Конфигурация PostCSS подключает @tailwindcss/postcss."),
('2. Данные товаров', 'В файле data/products.ts объявлен интерфейс Product и массив из четырёх товаров: глубокая тарелка (2500 ₽), кружка (2000 ₽), ваза (4000 ₽), объёмная тарелка (3500 ₽).'),
('3. Компонент ProductCard', 'Создан переиспользуемый компонент components/ProductCard.tsx. Данные поступают через props. Для изображений используется next/image с width, height, sizes и object-contain. Карточка оформлена белым фоном, скруглением, подложкой изображения и кнопкой.'),
('4. Адаптивная сетка', 'В app/page.tsx товары выводятся через products.map() с уникальным key={product.id}. Используются классы grid-cols-1 sm:grid-cols-2 lg:grid-cols-4, gap-5, max-w-7xl, mx-auto и горизонтальные отступы.'),
('5. Кнопка коллекции', 'Под сеткой добавлена кнопка «Смотреть всю коллекцию» с тёмно-синим фоном, белым текстом, rounded-full, hover:bg и transition-colors duration-200.'),
('6. Изображения', 'В public/images размещены четыре локальные SVG-иллюстрации предметов керамики, чтобы проект запускался без внешних ссылок на изображения.')
]
for heading, body in items:
    doc.add_heading(heading, level=2)
    doc.add_paragraph(body)

doc.add_heading('Проверка адаптивности', level=1)
doc.add_paragraph('Адаптивность проверена в настоящем браузере Chromium на production-сборке Next.js. На ширине 375 px отображается одна колонка, на 768 px — две колонки, на 1280 px — четыре колонки. Ниже приведены реальные скриншоты браузера.')

screens = [
('iPhone SE — 375 px (одна колонка)', 'screenshots/products-375px.png', 3.0),
('iPad Mini — 768 px (две колонки)', 'screenshots/products-768px.png', 5.0),
('Laptop — 1280 px (четыре колонки)', 'screenshots/products-1280px.png', 6.2),
]
for caption, path, width in screens:
    doc.add_heading(caption, level=2)
    if os.path.exists(path):
        para = doc.add_paragraph()
        para.alignment = WD_ALIGN_PARAGRAPH.CENTER
        para.add_run().add_picture(path, width=Inches(width))
    else:
        doc.add_paragraph('Скриншот не найден: ' + path)
    doc.add_page_break()

doc.add_heading('Ответы на вопросы для самопроверки', level=1)
qa = [
('1. Почему карточка должна быть отдельным компонентом?', 'Чтобы повторно использовать её для разных товаров, передавать данные через props и не дублировать разметку.'),
('2. Какие классы задают сетку 1 → 2 → 4?', 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4.'),
('3. Чем отличаются object-contain и object-cover?', 'object-contain показывает изображение целиком, сохраняя пропорции; object-cover заполняет блок и может обрезать края. Для предмета на подложке подходит object-contain.'),
('4. Как задать произвольное скругление?', 'Через arbitrary value, например rounded-[20px] или rounded-[28px].'),
('5. Зачем нужен key?', 'React использует стабильный ключ, чтобы сопоставлять элементы списка при обновлении.'),
('6. Как проверить адаптивность без просмотра кода?', 'Открыть инструменты разработчика, включить режим устройства и проверить ширины 375, 768 и 1280 px.'),
("7. Что будет без @import 'tailwindcss'?", 'Tailwind CSS не подключится и его утилитарные классы не будут сгенерированы.')
]
for q,a in qa:
    p=doc.add_paragraph()
    p.add_run(q).bold=True
    doc.add_paragraph(a)

doc.add_heading('Краткий вывод', level=1)
doc.add_paragraph('Наиболее полезными оказались классы grid-cols-1, sm:grid-cols-2 и lg:grid-cols-4, потому что они позволяют быстро построить адаптивную сетку. Класс gap-5 задаёт одинаковые промежутки между карточками. Классы rounded-[28px] и rounded-[20px] помогают точно настроить скругления под макет. object-contain сохраняет изображение товара целиком и не обрезает его. Классы hover:bg и transition-colors добавляют плавную реакцию кнопки при наведении. Благодаря props один компонент ProductCard отображает разные товары без дублирования кода.')

doc.add_heading('Ссылки и проверка', level=1)
doc.add_paragraph('GitHub: https://github.com/Vitalik1737/javascript-homework/tree/main/product-cards')
doc.add_paragraph('GitHub Actions: https://github.com/Vitalik1737/javascript-homework/actions')
doc.add_paragraph('Production-сборка Next.js выполнена успешно; Chromium открыл приложение и сделал скриншоты для трёх контрольных ширин.')

doc.save('Отчет_Практическая_Tailwind_ProductCards.docx')
