const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const path = require('path');

const FONT_DIR = path.join(__dirname, '..', 'fonts');
const REGULAR = path.join(FONT_DIR, 'regular.ttf');
const BOLD = path.join(FONT_DIR, 'bold.ttf');
const money = n => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' }).format(n);

async function streamOrderPdf(order, verifyUrl, res) {
  const qr = await QRCode.toBuffer(verifyUrl, { width: 110, margin: 1 });
  const doc = new PDFDocument({ size: 'A4', margins: { top: 42, bottom: 48, left: 42, right: 42 }, bufferPages: true });
  doc.registerFont('Regular', REGULAR);
  doc.registerFont('Bold', BOLD);
  doc.pipe(res);

  const pageW = doc.page.width;
  const left = 42;
  const tableX = left;
  const widths = [30, 250, 55, 75, 100];
  const headers = ['№', 'Наименование', 'Кол-во', 'Цена', 'Сумма'];
  const bottom = () => doc.page.height - 65;
  const total = order.items.reduce((s, x) => s + Number(x.qty) * Number(x.price), 0);
  const drawTableHeader = () => {
    let x = tableX; const y = doc.y;
    doc.rect(tableX, y, widths.reduce((a,b)=>a+b,0), 25).fill('#243447');
    headers.forEach((h,i) => { doc.fillColor('#FFFFFF').font('Bold').fontSize(8).text(h, x+4, y+7, { width: widths[i]-8, align: i>=2?'right':'left', lineBreak:false }); x += widths[i]; });
    doc.y = y + 29;
  };
  doc.font('Bold').fontSize(18).fillColor('#17212b').text('СЧЁТ / НАКЛАДНАЯ', left, 42);
  doc.image(qr, pageW-155, 40, { width: 90 });
  doc.font('Regular').fontSize(8).fillColor('#555').text('Проверить заказ', pageW-155, 133, { width: 90, align: 'center' });
  doc.font('Bold').fontSize(12).fillColor('#111').text(order.number, left, 78);
  doc.font('Regular').fontSize(10).fillColor('#222');
  doc.text('Дата: ' + order.date, left, 101);
  doc.text('Клиент: ' + order.customer.name, left, 117);
  doc.text('Email: ' + order.customer.email, left, 133);
  doc.text('Статус: ' + order.status, left, 149);
  doc.moveTo(left, 172).lineTo(pageW-left, 172).strokeColor('#ccd3da').stroke();
  doc.y = 188;
  drawTableHeader();

  order.items.forEach((item, index) => {
    const titleW = widths[1]-10;
    const titleH = doc.font('Regular').fontSize(8.5).heightOfString(item.title, { width: titleW });
    const rowH = Math.max(24, titleH + 10);
    if (doc.y + rowH > bottom()) { doc.addPage(); doc.y = 42; drawTableHeader(); }
    const y = doc.y;
    if (index % 2 === 0) doc.rect(tableX, y, widths.reduce((a,b)=>a+b,0), rowH).fill('#f1f5f8');
    doc.strokeColor('#d9e0e6').moveTo(tableX, y+rowH).lineTo(tableX+widths.reduce((a,b)=>a+b,0), y+rowH).stroke();
    let x = tableX;
    const cells = [String(index+1), item.title, String(item.qty), money(item.price), money(item.qty*item.price)];
    cells.forEach((value,i) => {
      doc.fillColor('#17212b').font(i===0?'Regular':'Regular').fontSize(8.5).text(value, x+5, y+5, { width: widths[i]-10, align: i>=2?'right':'left', height: rowH-8 });
      x += widths[i];
    });
    doc.y = y + rowH;
  });

  if (doc.y + 55 > bottom()) { doc.addPage(); doc.y = 55; }
  doc.moveDown(0.7);
  doc.roundedRect(pageW-245, doc.y, 203, 42, 5).fill('#e8f1f8');
  doc.fillColor('#17212b').font('Bold').fontSize(12).text('ИТОГО: ' + money(total), pageW-235, doc.y+13, { width: 185, align: 'right', lineBreak: false });
  const range = doc.bufferedPageRange();
  for (let i=range.start; i<range.start+range.count; i++) {
    doc.switchToPage(i);
    doc.font('Regular').fontSize(8).fillColor('#666').text(`Страница ${i+1} из ${range.count}`, 42, doc.page.height-30, { width: pageW-84, align: 'center', lineBreak: false });
  }
  doc.end();
}
module.exports = { streamOrderPdf };