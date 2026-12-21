import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const WEB=path.join(ROOT,'www');
const PORT=Number(process.env.PORT||8080);
const rooms=new Map();
const scoresFile=path.join(ROOT,'data','scores.json');
fs.mkdirSync(path.dirname(scoresFile),{recursive:true});
let scores=[];try{scores=JSON.parse(fs.readFileSync(scoresFile,'utf8'))}catch{}
const send=(res,status,data)=>{res.writeHead(status,{'content-type':'application/json; charset=utf-8','access-control-allow-origin':'*','access-control-allow-headers':'content-type','access-control-allow-methods':'GET,POST,OPTIONS','cache-control':'no-store'});res.end(JSON.stringify(data))};
const body=req=>new Promise((resolve,reject)=>{let s='';req.on('data',c=>{s+=c;if(s.length>1e6)reject(Error('Pedido demasiado grande'))});req.on('end',()=>{try{resolve(s?JSON.parse(s):{})}catch{reject(Error('JSON inválido'))}})});
const code=()=>crypto.randomBytes(3).toString('hex').toUpperCase();
const cleanName=x=>String(x||'Jogador').trim().replace(/[<>\u0000-\u001f]/g,'').slice(0,22)||'Jogador';
function publicRoom(r){const p=r.players.map(x=>({id:x.id,name:x.name,alive:x.alive,answered:x.answer!==null,host:x.id===r.host}));return {code:r.code,phase:r.phase,round:r.round,deadline:r.deadline,players:p,question:r.phase==='round'?{text:r.questions[r.round].text,options:r.questions[r.round].options}:null,lastResult:r.lastResult,winner:r.winner,roundCount:r.questions.length}}
function advance(r){if(r.phase!=='round'||Date.now()<r.deadline)return;const q=r.questions[r.round];const out=[];for(const p of r.players){if(!p.alive)continue;const ok=p.answer===q.correct;p.alive=ok;out.push({id:p.id,name:p.name,correct:ok,timeout:p.answer===null});p.answer=null}
 r.lastResult=out;const alive=r.players.filter(p=>p.alive);if(alive.length<=1){r.phase='finished';r.winner=alive[0]?.name||null;for(const p of r.players){if(p.best>0){scores.push({name:p.name,score:p.best,at:new Date().toISOString()})}}scores=scores.sort((a,b)=>b.score-a.score).slice(0,100);try{fs.writeFileSync(scoresFile,JSON.stringify(scores,null,2))}catch{};return}
 r.round++;if(r.round>=r.questions.length){r.phase='finished';r.winner=alive.sort((a,b)=>b.best-a.best)[0]?.name||null;return}
 r.phase='round';r.deadline=Date.now()+10000;
}
const server=http.createServer(async(req,res)=>{
 if(req.method==='OPTIONS'){res.writeHead(204,{'access-control-allow-origin':'*','access-control-allow-headers':'content-type','access-control-allow-methods':'GET,POST,OPTIONS'});return res.end()}
 const url=new URL(req.url,'http://localhost');const p=url.pathname;
 try{
  if(p.startsWith('/api/')){
   if(p==='/api/health')return send(res,200,{ok:true,service:'Sabes ou Não Sabes multiplayer'});
   if(p==='/api/ranking'&&req.method==='GET')return send(res,200,{ranking:scores.slice(0,20)});
   const b=await body(req);
   if(p==='/api/rooms'&&req.method==='POST'){
    const qs=Array.isArray(b.questions)?b.questions.slice(0,20):[];if(qs.length<2||qs.some(q=>!q.text||!Array.isArray(q.options)||q.options.length!==4||!Number.isInteger(q.correct)||q.correct<0||q.correct>3))return send(res,400,{error:'Pacote de perguntas inválido.'});
    let c=code();while(rooms.has(c))c=code();const id=crypto.randomUUID();const player={id,name:cleanName(b.name),alive:true,answer:null,best:0,used:{}};const r={code:c,host:id,players:[player],questions:qs,round:0,phase:'lobby',deadline:null,lastResult:null,winner:null};rooms.set(c,r);return send(res,201,{code:c,playerId:id,room:publicRoom(r)})
   }
   if(p==='/api/rooms/join'){
    const r=rooms.get(String(b.code||'').toUpperCase());if(!r)return send(res,404,{error:'Sala não encontrada.'});if(r.phase!=='lobby')return send(res,409,{error:'A partida já começou.'});if(r.players.length>=12)return send(res,409,{error:'Sala cheia (máximo 12 jogadores).'});const pl={id:crypto.randomUUID(),name:cleanName(b.name),alive:true,answer:null,best:0,used:{}};r.players.push(pl);return send(res,200,{code:r.code,playerId:pl.id,room:publicRoom(r)})
   }
   const m=p.match(/^\/api\/rooms\/([A-Z0-9]+)\/(start|state|answer|help|leave)$/);if(!m)return send(res,404,{error:'Rota não encontrada.'});const r=rooms.get(m[1]);if(!r)return send(res,404,{error:'Sala não encontrada.'});const action=m[2],pl=r.players.find(x=>x.id===b.playerId);
   if(action!=='state'&&!pl)return send(res,403,{error:'Jogador inválido.'});
   if(action==='start'){if(pl.id!==r.host)return send(res,403,{error:'Só o anfitrião pode iniciar.'});if(r.players.length<2)return send(res,409,{error:'São necessários pelo menos 2 jogadores.'});r.phase='round';r.round=0;r.deadline=Date.now()+10000;r.lastResult=null;return send(res,200,{room:publicRoom(r)})}
   if(action==='help'){advance(r);if(r.phase!=='round'||!pl.alive)return send(res,409,{error:'Ajuda indisponível nesta rodada.'});const type=String(b.type||'');if(!['a','p','k'].includes(type))return send(res,400,{error:'Ajuda inválida.'});if(pl.used[type])return send(res,409,{error:'Esta ajuda já foi utilizada.'});pl.used[type]=true;const q=r.questions[r.round],wrong=[0,1,2,3].filter(i=>i!==q.correct);let result={type};if(type==='a'){result.hidden=wrong.sort(()=>Math.random()-.5).slice(0,2)}else if(type==='p'){const top=Math.max(38,92-r.round*4)-Math.floor(Math.random()*8);let rest=100-top;const vals=[0,0,0,0];vals[q.correct]=top;const others=wrong.slice();others.forEach((i,n)=>{const v=n===others.length-1?rest:Math.floor(Math.random()*rest*.7);vals[i]=v;rest-=v});result.percentages=vals}else{const correct=Math.random()<Math.max(.55,.96-r.round*.03),guess=correct?q.correct:wrong[Math.floor(Math.random()*wrong.length)];result.message=r.round<5?`Kamba, isso é canja! É a ${'ABCD'[guess]}, tenho a certeza.`:correct?`Hmm… eu acho que é a ${'ABCD'[guess]}. Estou confiante, mas a decisão é tua.`:`Pá, deixa ver… acho que é a ${'ABCD'[guess]}, mas não garanto nada.`}return send(res,200,{help:result})}
   if(action==='answer'){advance(r);if(r.phase!=='round')return send(res,409,{error:'A rodada terminou.'});if(!pl.alive)return send(res,403,{error:'Estás eliminado.'});if(Date.now()>=r.deadline)return send(res,409,{error:'O tempo terminou.'});if(pl.answer!==null)return send(res,409,{error:'Já respondeste.'});const q=r.questions[r.round];const ok=Number(b.choice)===q.correct;pl.answer=Number(b.choice);if(ok)pl.best=r.round+1;const active=r.players.filter(x=>x.alive);if(active.every(x=>x.answer!==null)){r.deadline=Date.now();advance(r)}return send(res,200,{accepted:true,correct:ok,room:publicRoom(r)})}
   if(action==='leave'){pl.alive=false;pl.answer=-1;if(r.players.filter(x=>x.alive).length<=1){r.phase='finished';r.winner=r.players.find(x=>x.alive)?.name||null}return send(res,200,{ok:true})}
   advance(r);return send(res,200,{room:publicRoom(r),you:{id:pl?.id,name:pl?.name,alive:pl?.alive,answered:pl?.answer!==null,host:pl?.id===r.host}})
  }
  const file=path.join(WEB,p==='/'?'index.html':decodeURIComponent(p).replace(/^\/+/,''));if(!file.startsWith(WEB))return send(res,403,{error:'Forbidden'});fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);return res.end('Not found')}const ext=path.extname(file);const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};res.writeHead(200,{'content-type':types[ext]||'application/octet-stream','cache-control':ext==='.html'||ext==='.js'?'no-cache':'public, max-age=86400'});res.end(data)})
 }catch(e){send(res,500,{error:e.message||'Erro interno'})}
});server.listen(PORT,'0.0.0.0',()=>console.log(`Sabes ou Não Sabes online em :${PORT}`));
