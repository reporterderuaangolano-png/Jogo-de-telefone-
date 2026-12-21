import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";
import {toPng} from "./lib/png.mjs";import {art} from "./lib/art.mjs";import {hex} from "./lib/image.mjs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(fs.readFileSync(path.join(root, "app.config.json"), "utf8")), bg = hex(cfg.brandColor);
const out = (p, img) => { const q = path.join(root, p); fs.mkdirSync(path.dirname(q), { recursive: true }); fs.writeFileSync(q, toPng(img)); console.log("escrito", p); };
out("src/icons/icon-192.png", art.icon(192, 192));
out("src/icons/icon-512.png", art.icon(512, 512));
out("src/icons/apple-touch-icon.png", art.icon(180, 180));
out("src/icons/icon-maskable-512.png", art.maskable(512, 512, bg));
out("build/icon.png", art.icon(1024, 1024)); // origem dos ícones .ico, .icns e Linux do electron-builder
