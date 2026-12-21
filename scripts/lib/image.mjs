import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";
import {decodePng} from "./png.mjs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
let LOGO;
export const logo = () => LOGO || (LOGO = decodePng(fs.readFileSync(path.join(root, "assets/logo.png"))));
export const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
// Pesos de reamostragem: média de área ao reduzir, interpolação linear ao ampliar.
function axis(S, D) {
  const k = S / D, out = [];
  for (let d = 0; d < D; d++) {
    const e = [];
    if (k < 1) { const c = (d + 0.5) * k - 0.5, i = Math.floor(c), t = c - i; e.push([Math.max(0, Math.min(S - 1, i)), 1 - t], [Math.max(0, Math.min(S - 1, i + 1)), t]); }
    else { const a = d * k, b = (d + 1) * k; for (let i = Math.floor(a); i < Math.min(S, Math.ceil(b)); i++) { const o = Math.min(b, i + 1) - Math.max(a, i); if (o > 0) e.push([i, o]); } const s = e.reduce((q, v) => q + v[1], 0); e.forEach((v) => (v[1] /= s)); }
    out.push(e);
  }
  return out;
}
export function resize(img, W, H) {
  const { w, h, data } = img, ax = axis(w, W), ay = axis(h, H), tmp = new Float32Array(h * W * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (const [i, wt] of ax[x]) { const p = (y * w + i) * 4; r += data[p] * wt; g += data[p + 1] * wt; b += data[p + 2] * wt; a += data[p + 3] * wt; }
    const q = (y * W + x) * 4; tmp[q] = r; tmp[q + 1] = g; tmp[q + 2] = b; tmp[q + 3] = a;
  }
  const out = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (const [j, wt] of ay[y]) { const q = (j * W + x) * 4; r += tmp[q] * wt; g += tmp[q + 1] * wt; b += tmp[q + 2] * wt; a += tmp[q + 3] * wt; }
    const p = (y * W + x) * 4; out[p] = Math.round(r); out[p + 1] = Math.round(g); out[p + 2] = Math.round(b); out[p + 3] = Math.round(a);
  }
  return { w: W, h: H, data: out };
}
const feather = (x, y, w, h, f) => { const t = Math.max(0, Math.min(1, Math.min(x + 0.5, y + 0.5, w - x - 0.5, h - y - 0.5) / (f * Math.min(w, h)))); return t * t * (3 - 2 * t); };
// Centra o logótipo (com bordas esbatidas) numa tela w×h. Sem `bg` a tela é transparente.
export function place(w, h, size, bg, f) {
  const L = resize(logo(), size, size), out = Buffer.alloc(w * h * 4), ox = Math.round((w - size) / 2), oy = Math.round((h - size) / 2);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = (y * w + x) * 4, lx = x - ox, ly = y - oy; let r = bg ? bg[0] : 0, g = bg ? bg[1] : 0, b = bg ? bg[2] : 0, a = bg ? 255 : 0;
    if (lx >= 0 && ly >= 0 && lx < size && ly < size) {
      const t = feather(lx, ly, size, size, f), q = (ly * size + lx) * 4;
      if (bg) { r += (L.data[q] - r) * t; g += (L.data[q + 1] - g) * t; b += (L.data[q + 2] - b) * t; }
      else { r = L.data[q]; g = L.data[q + 1]; b = L.data[q + 2]; a = Math.round(255 * t); }
    }
    out[p] = Math.round(r); out[p + 1] = Math.round(g); out[p + 2] = Math.round(b); out[p + 3] = a;
  }
  return { w, h, data: out };
}
