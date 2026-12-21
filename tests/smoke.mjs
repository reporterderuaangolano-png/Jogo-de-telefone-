import fs from "node:fs";import vm from "node:vm";import path from "node:path";import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");let fail=0;
const ok=(c,m)=>{if(c)console.log("ok   "+m);else{console.error("FALHOU "+m);fail++}};
const els={},store={};
const ctx={console,setTimeout:f=>{f();return 0},clearTimeout(){},document:{getElementById:id=>els[id]||(els[id]={innerHTML:""}),addEventListener(){}},localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=v}},location:{protocol:"file:"},navigator:{},addEventListener(){}};
vm.createContext(ctx);
const src=fs.readFileSync(path.join(root,"src/app.js"),"utf8");
vm.runInContext(src+"\n;globalThis.X={begin,pick,fin,nxt,quit,help,theme,nq,pk,THEMES,QC,S:()=>S};",ctx);
const x=ctx.X;
let bad=0;for(let k=0;k<6000;k++){const q=x.nq(k%20,k%20==19?x.pk(x.THEMES):null);if(!q||q[1].length!=4||new Set(q[1]).size!=4||q[1][q[2]]===undefined||!q[3])bad++}
ok(bad==0,"6000 perguntas sorteadas, todas válidas (4 opções distintas, 1 correta, explicação) · "+x.QC+" possíveis");
ok(/img\/logo\.jpg/.test(els.app.innerHTML),"ecrã inicial mostra o logótipo");
x.begin();ok(!/onclick=/.test(els.app.innerHTML)&&/data-a="pick"/.test(els.app.innerHTML),"interface sem handlers inline");
x.begin();for(let i=0;i<20;i++){let s=x.S();if(s.ph=="theme"){ok(true,"fase final: escolha do tema");x.theme("História");s=x.S()}x.pick(s.qs[s.i][2]);x.fin();x.nxt()}
ok(x.S().end&&x.S().end.t=="win"&&x.S().end.p==10000000,"partida completa ganha: 10.000.000 Kz");
x.begin();let s=x.S();x.pick((s.qs[0][2]+1)%4);x.fin();x.nxt();ok(x.S().end.t=="lose"&&x.S().end.p==0,"resposta errada: perde tudo");
x.begin();for(let i=0;i<3;i++){const t=x.S();x.pick(t.qs[t.i][2]);x.fin();x.nxt()}x.quit();ok(x.S().end.t=="quit"&&x.S().end.p==3000,"desistir após 3 acertos: 3.000 Kz");
x.begin();s=x.S();x.help("a");ok(s.hid.length==2&&!s.hid.includes(s.qs[0][2]),"ajuda 50:50");x.help("p");ok(s.pub&&s.pub.reduce((a,b)=>a+b,0)==100,"ajuda do público");x.help("k");ok(typeof s.kb=="string","ajuda do kamba");
const all=["index.html","styles.css","app.js","sw.js","manifest.webmanifest"].map(f=>fs.readFileSync(path.join(root,"src",f),"utf8")).join("\n");
ok(!/https?:\/\//.test(all.replace(/^<meta http-equiv.*$/m,"")),"sem URLs externas");ok(!/eval\(|new Function|window\.claude|api\.anthropic/.test(all),"sem eval nem dependências do Claude");
JSON.parse(fs.readFileSync(path.join(root,"src/manifest.webmanifest"),"utf8"));ok(true,"manifest válido");
console.log(fail?"\n"+fail+" falha(s)":"\ntudo ok");process.exit(fail?1:0);
