import fs from "node:fs";import {spawnSync} from "node:child_process";
const sh = (c) => { const r = spawnSync(c, { stdio: "inherit", shell: true }); if (r.status !== 0) process.exit(r.status || 1); };
const t = process.argv[2];
if (!["win", "mac", "linux", "run"].includes(t)) { console.error("uso: node scripts/dist.mjs win|mac|linux|run"); process.exit(2); }
if (t === "linux") {
  const c = JSON.parse(fs.readFileSync("app.config.json", "utf8"));
  if (!c.authorName || !c.authorEmail) { console.error("ERRO: o pacote DEB exige nome e e-mail do mantenedor. Preenche authorName e authorEmail em app.config.json."); process.exit(3); }
}
sh("node scripts/build.mjs");
sh(t === "run" ? "npx electron ." : `npx electron-builder --config electron-builder.config.cjs --${t} --publish never`);
