// Todas as imagens derivam de assets/logo.png (logótipo definitivo). bg = cor da marca em [r,g,b].
import {logo, resize, place} from "./image.mjs";
export const art = {
  // Ícone completo (iOS, Android antigo, web, Electron). Opaco, sem esbatido.
  icon: (w, h) => resize(logo(), w, h),
  // Ícone redondo do Android antigo.
  round: (w, h) => { const im = resize(logo(), w, h), n = Math.min(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x + 0.5 - w / 2, y + 0.5 - h / 2), c = Math.max(0, Math.min(1, n / 2 - d + 0.5)); im.data[(y * w + x) * 4 + 3] = Math.round(255 * c); } return im; },
  // Primeiro plano do ícone adaptativo do Android: logótipo dentro da zona segura (62%), fundo transparente.
  fg: (w, h) => place(w, h, Math.round(Math.min(w, h) * 0.62), null, 0.1),
  // Ícone "maskable" da PWA: logótipo a 80% sobre a cor da marca.
  maskable: (w, h, bg) => place(w, h, Math.round(Math.min(w, h) * 0.8), bg, 0.08),
  // Splash: logótipo centrado sobre a cor da marca. Em telas quadradas (iOS) fica mais pequeno porque o iOS corta as laterais.
  splash: (w, h, bg) => place(w, h, Math.round(Math.min(w, h) * (w === h ? 0.3 : 0.5)), bg, 0.07)
};
