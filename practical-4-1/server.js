const path=require('node:path'),fs=require('node:fs'),express=require('express');const {listMedia,streamMedia}=require('./services/media');const {safeFilePath}=require('./services/paths');const {prepareArchive,sendArchive}=require('./services/archive');
const app=express(),root=__dirname,media=path.join(root,'media'),files=path.join(root,'files'),port=process.env.PORT||3000;for(const d of [media,files])fs.mkdirSync(d,{recursive:true});app.use(express.static(path.join(root,'public')));
app.get('/api/media',async(req,res,next)=>{try{res.json(await listMedia(media))}catch(e){next(e)}});
app.get('/api/stream/:filename',(req,res)=>streamMedia(req,res,media,req.params.filename));
app.get('/api/files',async(req,res,next)=>{try{const entries=await fs.promises.readdir(files,{withFileTypes:true}),out=[];for(const e of entries)if(e.isFile()){const s=await fs.promises.stat(safeFilePath(files,e.name));out.push({name:e.name,size:s.size})}res.json(out)}catch(e){next(e)}});
app.get('/api/archive',async(req,res)=>{try{const selected=await prepareArchive(files,req.query.files);sendArchive(res,selected)}catch(e){if(!res.headersSent)res.status(e.status||500).json({error:e.message});else res.destroy(e)}});
app.use((e,req,res,next)=>{console.error(e);if(res.headersSent)return next(e);res.status(e.status||500).json({error:e.message||'Server error'})});
app.listen(port,()=>console.log('Gateway: http://localhost:'+port));
