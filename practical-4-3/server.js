const express=require('express');
const path=require('path');
const orders=require('./data/orders');
const {streamOrderPdf}=require('./services/pdfService');
const {streamOrdersExcel}=require('./services/excelService');
const app=express(); const PORT=process.env.PORT||3000;
app.use(express.static(path.join(__dirname,'public')));
const filterOrders=status=>status?orders.filter(o=>o.status===status):orders;
app.get('/api/orders/export/xlsx',async(req,res)=>{
  const list=filterOrders(req.query.status);
  if(!list.length)return res.status(404).json({error:'Заказы не найдены'});
  try{await streamOrdersExcel(list,res);}catch(e){console.error(e);if(!res.headersSent)res.status(500).json({error:'Не удалось сформировать Excel'});}
});
app.get('/api/orders',(req,res)=>res.json(filterOrders(req.query.status)));
app.get('/api/orders/:id/pdf',async(req,res)=>{
  const order=orders.find(o=>o.id===req.params.id);if(!order)return res.status(404).json({error:'Заказ не найден'});
  const filename=`order-${order.number}.pdf`;
  res.setHeader('Content-Type','application/pdf');
  res.setHeader('Content-Disposition',req.query.download==='1'? `attachment; filename="${filename}"` : `inline; filename="${filename}"`);
  try{await streamOrderPdf(order,`${req.protocol}://${req.get('host')}/api/orders/${order.id}`,res);}catch(e){console.error(e);if(!res.headersSent)res.status(500).json({error:'Не удалось сформировать PDF'});}
});
app.get('/api/orders/:id',(req,res)=>{const order=orders.find(o=>o.id===req.params.id);if(!order)return res.status(404).json({error:'Заказ не найден'});res.json(order);});
app.listen(PORT,()=>console.log(`Docs service listening on http://localhost:${PORT}`));