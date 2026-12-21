import fs from "node:fs";import path from "node:path";import crypto from "node:crypto";import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");const out=path.join(root,"www");
fs.rmSync(out,{recursive:true,force:true});fs.cpSync(path.join(root,"src"),out,{recursive:true});
const files=[];const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>e.isDirectory()?walk(path.join(d,e.name)):files.push(path.join(d,e.name)));walk(out);
const h=crypto.createHash("sha256");files.sort().forEach(f=>{if(!f.endsWith("sw.js"))h.update(fs.readFileSync(f))});
const v=h.digest("hex").slice(0,10),sw=path.join(out,"sw.js");fs.writeFileSync(sw,fs.readFileSync(sw,"utf8").replace("__BUILD__",v));
console.log("www pronto · versão da cache "+v+" · "+files.length+" ficheiros");
