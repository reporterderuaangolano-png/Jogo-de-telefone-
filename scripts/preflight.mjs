import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(fs.readFileSync(path.join(root, "app.config.json"), "utf8"));
const store = process.argv.includes("--store"), errs = [];
if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(cfg.appId)) errs.push("appId inválido: " + cfg.appId);
if (!/^#[0-9a-fA-F]{6}$/.test(cfg.brandColor)) errs.push("brandColor deve ser #rrggbb");
if (store) {
  if (!cfg.appIdConfirmed) errs.push("appIdConfirmed é false em app.config.json.");
  if (!cfg.authorName) errs.push("authorName vazio em app.config.json (nome do programador ou da entidade).");
  if (!cfg.authorEmail) errs.push("authorEmail vazio em app.config.json (contacto de suporte).");
  if (!cfg.privacyPolicyUrl) errs.push("privacyPolicyUrl vazio: as lojas exigem uma política de privacidade publicada num endereço acessível.");
}
if (errs.length) { errs.forEach((e) => console.error("ERRO:", e)); process.exit(1); }
console.log("preflight ok" + (store ? " (lojas)" : ""));
