import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";
import {png, decodePng, pngSize} from "../scripts/lib/png.mjs";import {resize, logo, hex} from "../scripts/lib/image.mjs";import {art} from "../scripts/lib/art.mjs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let fail = 0; const ok = (c, m) => { if (c) console.log("ok   " + m); else { console.error("FALHOU " + m); fail++; } };
const cfg = JSON.parse(fs.readFileSync(path.join(root, "app.config.json"), "utf8")), bg = hex(cfg.brandColor);
const d = decodePng(png(5, 4, (x, y) => [x * 40, y * 60, (x + y) * 20, x * y * 10 + 3]));
ok(d.w === 5 && d.h === 4 && d.data[(2 * 5 + 3) * 4 + 3] === 63 && d.data[(3 * 5 + 4) * 4] === 160, "descodificador PNG: ida e volta");
const r = resize({ w: 2, h: 2, data: Buffer.from([0, 0, 0, 255, 100, 0, 0, 255, 0, 100, 0, 255, 0, 0, 100, 255]) }, 1, 1);
ok(r.data[0] === 25 && r.data[1] === 25 && r.data[2] === 25, "redimensionamento por média de área");
const L = logo();
ok(L.w === L.h && L.w >= 1024, "logótipo mestre quadrado, " + L.w + "×" + L.h);
ok(fs.existsSync(path.join(root, "assets/logo-original.jpg")) && fs.existsSync(path.join(root, "src/img/logo.jpg")), "logótipo original e versão para o ecrã inicial");
for (const [f, n, t] of [["src/icons/icon-192.png", 192, 6], ["src/icons/icon-512.png", 512, 6], ["src/icons/icon-maskable-512.png", 512, 6], ["src/icons/apple-touch-icon.png", 180, 6], ["build/icon.png", 1024, 6]]) {
  const s = pngSize(fs.readFileSync(path.join(root, f))); ok(s.w === n && s.h === n, "ícone " + f + " " + n + "×" + n);
}
const px = (im, x, y) => [...im.data.subarray((y * im.w + x) * 4, (y * im.w + x) * 4 + 4)];
const fg = art.fg(432, 432), rd = art.round(192, 192), sp = art.splash(480, 800, bg), sq = art.splash(2732, 2732, bg), mk = art.maskable(512, 512, bg);
ok(px(fg, 0, 0)[3] === 0 && px(fg, 216, 216)[3] === 255, "ícone adaptativo: canto transparente, centro opaco");
ok(px(rd, 0, 0)[3] === 0 && px(rd, 96, 96)[3] === 255, "ícone redondo: canto transparente");
ok(px(sp, 0, 0).slice(0, 3).join() === bg.join() && px(sp, 240, 400).join() !== px(sp, 0, 0).join(), "splash: fundo na cor da marca e logótipo ao centro");
ok(px(sq, 5, 5).slice(0, 3).join() === bg.join() && sq.w === 2732, "splash quadrado do iOS");
ok(px(mk, 0, 0).slice(0, 3).join() === bg.join(), "ícone maskable sobre a cor da marca");
const sw = fs.readFileSync(path.join(root, "src/sw.js"), "utf8");
ok(sw.includes("img/logo.jpg"), "logótipo na cache offline");
console.log(fail ? "\n" + fail + " falha(s)" : "\ntudo ok"); process.exit(fail ? 1 : 0);
