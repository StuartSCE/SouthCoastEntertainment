const express=require('express');
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');
const app=express();
const ROOT=path.resolve(__dirname,'..');
const DB=path.join(ROOT,'data','db.json');
const SEED=path.join(ROOT,'data','seed.json');
const PORT=Number(process.env.PORT||3000);
const ADMIN_PASSWORD=process.env.ADMIN_PASSWORD||'';
app.disable('x-powered-by');
app.use(express.json({limit:'5mb'}));
app.use((req,res,next)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','SAMEORIGIN');res.setHeader('Referrer-Policy','same-origin');next()});
function ensureDB(){if(!fs.existsSync(DB))fs.copyFileSync(SEED,DB)}
function readDB(){ensureDB();return JSON.parse(fs.readFileSync(DB,'utf8'))}
function writeDB(data){const tmp=DB+'.tmp';fs.writeFileSync(tmp,JSON.stringify(data,null,2));fs.renameSync(tmp,DB)}
function authorised(req){if(!ADMIN_PASSWORD)return true;const token=req.headers['x-admin-password'];return typeof token==='string'&&crypto.timingSafeEqual(Buffer.from(token),Buffer.from(ADMIN_PASSWORD))}
app.get('/api/health',(req,res)=>res.json({ok:true,service:'SCE HQ',time:new Date().toISOString()}));
app.get('/api/db',(req,res)=>{try{res.json(readDB())}catch(e){res.status(500).json({error:'Database read failed'})}});
app.put('/api/db',(req,res)=>{try{if(!authorised(req))return res.status(401).json({error:'Unauthorised'});const d=req.body;if(!d||!Array.isArray(d.clients)||!Array.isArray(d.events)||!d.settings)return res.status(400).json({error:'Invalid database payload'});writeDB(d);res.json({ok:true})}catch(e){res.status(500).json({error:'Database write failed'})}});
app.get('/api/backup',(req,res)=>{res.setHeader('Content-Disposition',`attachment; filename="sce-backup-${new Date().toISOString().slice(0,10)}.json"`);res.json(readDB())});
app.post('/api/reset',(req,res)=>{if(!authorised(req))return res.status(401).json({error:'Unauthorised'});fs.copyFileSync(SEED,DB);res.json({ok:true})});
app.use(express.static(ROOT,{extensions:['html']}));
app.get('*',(req,res)=>res.sendFile(path.join(ROOT,'index.html')));
app.listen(PORT,()=>console.log(`SCE HQ running at http://localhost:${PORT}`));
