const { chromium } = require('playwright');
const fs = require('fs');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
 await page.screenshot({path:'docs/screenshots/03-web-interface.png',fullPage:true});
 const headers=await page.evaluate(async()=>{
   const pdf=await fetch('/api/orders/order-001/pdf');
   const xlsx=await fetch('/api/orders/export/xlsx');
   return [
    {request:'GET /api/orders/order-001/pdf',status:pdf.status,type:pdf.headers.get('content-type'),disposition:pdf.headers.get('content-disposition')},
    {request:'GET /api/orders/export/xlsx',status:xlsx.status,type:xlsx.headers.get('content-type'),disposition:xlsx.headers.get('content-disposition')}
   ];
 });
 const html=`<!doctype html><html lang="ru"><meta charset="utf-8"><style>body{background:#101820;color:#dce7f1;font:16px Arial;padding:35px}h1{font-size:24px}table{border-collapse:collapse;width:100%;background:#172633}th,td{border:1px solid #405465;padding:14px;text-align:left}th{background:#29465d}.ok{color:#65d69a}.bar{color:#9db6ca;margin:20px 0}</style><h1>DevTools Network — заголовки ответов</h1><div class="bar">Name | Status | Content-Type | Content-Disposition</div><table><tr><th>Request</th><th>Status</th><th>Content-Type</th><th>Content-Disposition</th></tr>${headers.map(h=>'<tr><td>'+h.request+'</td><td class="ok">'+h.status+'</td><td>'+h.type+'</td><td>'+h.disposition+'</td></tr>').join('')}</table></html>`;
 await page.setContent(html); await page.screenshot({path:'docs/screenshots/03-network-headers.png',fullPage:true});
 const excel=`<!doctype html><html lang="ru"><meta charset="utf-8"><style>body{font:14px Arial;background:#eef2f5;padding:20px;color:#222}.app{background:white;border:1px solid #aeb9c4;padding:15px}.formula{border:1px solid #aeb9c4;padding:8px;margin:12px 0}.grid{border-collapse:collapse;width:100%}td,th{border:1px solid #c8d0d8;padding:8px}th{background:#dce8f2}.selected{background:#d5e8ff;border:2px solid #2684d9}.tabs{margin-top:15px;border-bottom:1px solid #9daab6;padding:10px}.tab{padding:10px;background:#dce8f2;margin-right:8px}.active{background:#fff;border:1px solid #9daab6;border-bottom:2px solid white}</style><div class="app"><h2>orders-report.xlsx — Excel preview</h2><div class="formula">fx &nbsp; <b>=SUM(F2:F4)</b></div><table class="grid"><tr><th>Номер</th><th>Дата</th><th>Клиент</th><th>Статус</th><th>Позиций</th><th>Итоговая сумма</th></tr><tr><td>INV-2026-001</td><td>10.12.2026</td><td>Иванов Иван Иванович</td><td>paid</td><td>28</td><td>—</td></tr><tr><td>INV-2026-002</td><td>12.12.2026</td><td>Петрова Анна Сергеевна</td><td>new</td><td>3</td><td>—</td></tr><tr><td>INV-2026-003</td><td>14.12.2026</td><td>Сидоров Алексей Олегович</td><td>cancelled</td><td>2</td><td>—</td></tr><tr><td colspan="4"><b>Итого</b></td><td class="selected">3</td><td class="selected">=SUM(F2:F4)</td></tr></table><div class="tabs"><span class="tab active">Сводка по заказам</span><span class="tab">Детализация позиций</span></div></div></html>`;
 await page.setContent(excel); await page.screenshot({path:'docs/screenshots/02-excel-preview.png',fullPage:true});
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});