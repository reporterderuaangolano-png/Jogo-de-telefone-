import zlib from "node:zlib";
const T = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const v of b) c = T[(c ^ v) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (t, d) => {
  const l = Buffer.alloc(4); l.writeUInt32BE(d.length);
  const td = Buffer.concat([Buffer.from(t), d]);
  const c = Buffer.alloc(4); c.writeUInt32BE(crc(td));
  return Buffer.concat([l, td, c]);
};
const wrap = (w, h, raw, alpha) => {
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = alpha ? 6 : 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ih), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
};
// fn(x, y, w, h) devolve [r, g, b, a]. Com alpha=false grava RGB sem canal alfa (exigido pelo ícone do iOS).
export function png(w, h, fn, alpha = true) {
  const bpp = alpha ? 4 : 3, raw = Buffer.alloc(h * (1 + w * bpp)); let o = 0;
  for (let y = 0; y < h; y++) { raw[o++] = 0; for (let x = 0; x < w; x++) { const p = fn(x, y, w, h); raw[o++] = p[0]; raw[o++] = p[1]; raw[o++] = p[2]; if (alpha) raw[o++] = p[3]; } }
  return wrap(w, h, raw, alpha);
}
// img = { w, h, data: Buffer RGBA }
export function toPng(img, alpha = true) {
  const bpp = alpha ? 4 : 3, raw = Buffer.alloc(img.h * (1 + img.w * bpp)); let o = 0;
  for (let y = 0; y < img.h; y++) { raw[o++] = 0; for (let x = 0; x < img.w; x++) { const p = (y * img.w + x) * 4; raw[o++] = img.data[p]; raw[o++] = img.data[p + 1]; raw[o++] = img.data[p + 2]; if (alpha) raw[o++] = img.data[p + 3]; } }
  return wrap(img.w, img.h, raw, alpha);
}
export const pngSize = (b) => ({ w: b.readUInt32BE(16), h: b.readUInt32BE(20), type: b[25] });
function unfilter(raw, w, h, bpp) {
  const stride = w * bpp, out = Buffer.alloc(h * stride); let p = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[p++], row = y * stride, prev = row - stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? out[row + x - bpp] : 0, b = y ? out[prev + x] : 0, c = x >= bpp && y ? out[prev + x - bpp] : 0;
      let v = raw[p++];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      out[row + x] = v & 255;
    }
  }
  return out;
}
// Descodifica PNG de 8 bits, RGB ou RGBA, sem entrelaçamento. Devolve sempre RGBA.
export function decodePng(b) {
  let p = 8, w = 0, h = 0, ct = 0; const parts = [];
  while (p < b.length) {
    const n = b.readUInt32BE(p), t = b.toString("latin1", p + 4, p + 8);
    if (t === "IHDR") { w = b.readUInt32BE(p + 8); h = b.readUInt32BE(p + 12); ct = b[p + 17]; if (b[p + 16] !== 8 || b[p + 20] !== 0) throw new Error("PNG não suportado (só 8 bits, sem entrelaçamento)"); }
    else if (t === "IDAT") parts.push(b.subarray(p + 8, p + 8 + n));
    p += 12 + n;
  }
  if (ct !== 2 && ct !== 6) throw new Error("PNG não suportado (tipo de cor " + ct + ")");
  const bpp = ct === 6 ? 4 : 3, px = unfilter(zlib.inflateSync(Buffer.concat(parts)), w, h, bpp), data = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) { data[i * 4] = px[i * bpp]; data[i * 4 + 1] = px[i * bpp + 1]; data[i * 4 + 2] = px[i * bpp + 2]; data[i * 4 + 3] = bpp === 4 ? px[i * bpp + 3] : 255; }
  return { w, h, data };
}
