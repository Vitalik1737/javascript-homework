const ExcelJS = require('exceljs');
const moneyFmt = '#,##0.00 "₽"';
function autoFitColumns(sheet) {
  sheet.columns.forEach(column => {
    let max = String(column.header || '').length;
    column.eachCell?.({ includeEmpty: false }, cell => {
      const value = cell.value;
      const text = value && typeof value === 'object' && value.formula ? value.formula : String(value ?? '');
      max = Math.max(max, text.length);
    });
    column.width = Math.min(50, Math.max(12, max + 3));
  });
}
function styleSheet(sheet) {
  sheet.views = [{ state: 'frozen', ySplit: 1 }];
  sheet.autoFilter = { from: 'A1', to: { row: 1, column: sheet.columnCount } };
  const border = { top:{style:'thin',color:{argb:'FFD5DDE5'}},left:{style:'thin',color:{argb:'FFD5DDE5'}},bottom:{style:'thin',color:{argb:'FFD5DDE5'}},right:{style:'thin',color:{argb:'FFD5DDE5'}} };
  sheet.eachRow(row => row.eachCell(cell => { cell.border = border; }));
  const header = sheet.getRow(1);
  header.height = 24;
  header.eachCell(cell => { cell.font={bold:true,color:{argb:'FFFFFFFF'}}; cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF243447'}}; cell.alignment={vertical:'middle',wrapText:true}; });
}
async function streamOrdersExcel(orders, res) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Hexlet College - PM.02';
  wb.created = new Date();
  const summary = wb.addWorksheet('Сводка по заказам', { views:[{state:'frozen',ySplit:1}] });
  summary.columns = [
    {header:'Номер',key:'number',width:18},{header:'Дата',key:'date',width:14},{header:'Клиент',key:'customer',width:28},
    {header:'Статус',key:'status',width:14},{header:'Позиций',key:'count',width:12},{header:'Итоговая сумма',key:'total',width:20}
  ];
  orders.forEach((o,i) => {
    const r=summary.addRow({number:o.number,date:o.date,customer:o.customer.name,status:o.status,count:o.items.length,total:{formula:`SUM('Детализация позиций'!G:G)`}});
    r.getCell(6).value={formula:`SUMIF('Детализация позиций'!A:A,A${r.number},'Детализация позиций'!G:G)`};
  });
  const sumRow=summary.addRow({number:'Итого',count:{formula:`COUNTA(A2:A${orders.length+1})`},total:{formula:`SUM(F2:F${orders.length+1})`}});
  sumRow.font={bold:true};
  summary.getColumn(6).numFmt=moneyFmt;
  summary.autoFilter='A1:F1';

  const detail=wb.addWorksheet('Детализация позиций',{views:[{state:'frozen',ySplit:1}]});
  detail.columns=[
    {header:'№ заказа',key:'number',width:18},{header:'Дата',key:'date',width:14},{header:'Клиент',key:'customer',width:26},
    {header:'Наименование',key:'title',width:48},{header:'Кол-во',key:'qty',width:10},{header:'Цена',key:'price',width:16},{header:'Сумма',key:'total',width:18}
  ];
  orders.forEach(o=>o.items.forEach(item=>{
    const row=detail.addRow({number:o.number,date:o.date,customer:o.customer.name,title:item.title,qty:Number(item.qty),price:Number(item.price)});
    row.getCell(7).value={formula:`E${row.number}*F${row.number}`};
  }));
  const last=detail.rowCount+1;
  detail.addRow({title:'Итого',total:{formula:`SUM(G2:G${last-1})`}});
  detail.getColumn(6).numFmt=moneyFmt; detail.getColumn(7).numFmt=moneyFmt;
  detail.autoFilter=`A1:G1`;
  [summary,detail].forEach(s=>{styleSheet(s);autoFitColumns(s);});
  res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition','attachment; filename="orders-report.xlsx"');
  await wb.xlsx.write(res); res.end();
}
module.exports={streamOrdersExcel,autoFitColumns};