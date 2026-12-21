// Prepara os projetos nativos do Capacitor (Android/iOS) de forma repetível:
// 1) cria a pasta nativa com `cap add` se ainda não existir; 2) aplica versão, assinatura, ícones e splash.
// É idempotente: pode correr-se várias vezes e depois de commitar android/ e ios/.
import fs from "node:fs";import path from "node:path";import {spawnSync} from "node:child_process";import {fileURLToPath} from "node:url";
import {toPng, pngSize} from "./lib/png.mjs";import {art} from "./lib/art.mjs";import {hex} from "./lib/image.mjs";
const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = process.env.NATIVE_ROOT || here;
const plat = process.argv[2];
if (!["android", "ios"].includes(plat)) { console.error("uso: node scripts/native-setup.mjs android|ios"); process.exit(2); }
const cfg = JSON.parse(fs.readFileSync(path.join(root, "app.config.json"), "utf8"));
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const bg = hex(cfg.brandColor), build = parseInt(process.env.BUILD_NUMBER || "1", 10) || 1;
const P = (...p) => path.join(root, ...p);
const walk = (d) => !fs.existsSync(d) ? [] : fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const warn = (m) => console.warn("aviso:", m);
// Regrava cada PNG existente com a mesma dimensão, para não depender da tabela de tamanhos do modelo do Capacitor.
function redo(files, make, alpha = true) {
  for (const f of files) { const { w, h } = pngSize(fs.readFileSync(f)); fs.writeFileSync(f, toPng(make(w, h), alpha)); }
  console.log(files.length + " imagem(ns) atualizada(s)");
}
if (!fs.existsSync(P(plat))) {
  console.log("a criar o projeto nativo " + plat + " com `cap add`");
  const r = spawnSync("npx", ["cap", "add", plat], { cwd: root, stdio: "inherit", shell: true });
  if (r.status !== 0) { console.error("`cap add " + plat + "` falhou (confirma `npm install` e, no iOS, CocoaPods/Xcode)."); process.exit(1); }
}
if (plat === "android") {
  const g = P("android/app/build.gradle");
  if (fs.existsSync(g)) {
    let s = fs.readFileSync(g, "utf8");
    s = s.replace(/versionCode\s*=?\s*\d+/, "versionCode " + build).replace(/versionName\s*=?\s*"[^"]*"/, 'versionName "' + pkg.version + '"');
    if (!s.includes("CM_KEYSTORE_PATH")) {
      // Variáveis que o Codemagic define com `android_signing`: CM_KEYSTORE_PATH, CM_KEYSTORE_PASSWORD, CM_KEY_ALIAS, CM_KEY_PASSWORD.
      s = s.replace(/(buildTypes\s*\{\s*release\s*\{)/, '$1\n            if (System.getenv("CM_KEYSTORE_PATH")) { signingConfig signingConfigs.release }');
      s = s.replace(/(\n\s*)buildTypes\s*\{/, '$1signingConfigs {\n        release {\n            def ks = System.getenv("CM_KEYSTORE_PATH")\n            if (ks) {\n                storeFile file(ks)\n                storePassword System.getenv("CM_KEYSTORE_PASSWORD")\n                keyAlias System.getenv("CM_KEY_ALIAS")\n                keyPassword System.getenv("CM_KEY_PASSWORD")\n            }\n        }\n    }\n$1buildTypes {');
    }
    fs.writeFileSync(g, s);
    console.log("build.gradle: versão " + pkg.version + " (" + build + ") e assinatura por variáveis de ambiente");
  } else warn("android/app/build.gradle não encontrado");
  const res = P("android/app/src/main/res");
  const all = walk(res).filter((f) => f.endsWith(".png"));
  const mip = (re) => all.filter((f) => /mipmap-/.test(f) && re.test(path.basename(f)));
  redo(mip(/^ic_launcher_foreground\.png$/), art.fg);
  redo(mip(/^ic_launcher_round\.png$/), art.round);
  redo(mip(/^ic_launcher\.png$/), art.icon);
  redo(all.filter((f) => path.basename(f) === "splash.png"), (w, h) => art.splash(w, h, bg));
  const bgx = path.join(res, "values/ic_launcher_background.xml");
  if (fs.existsSync(bgx)) fs.writeFileSync(bgx, '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">' + cfg.brandColor.toUpperCase() + '</color>\n</resources>\n');
} else {
  const pb = P("ios/App/App.xcodeproj/project.pbxproj");
  if (fs.existsSync(pb)) {
    let s = fs.readFileSync(pb, "utf8");
    s = s.replace(/MARKETING_VERSION = [^;]+;/g, "MARKETING_VERSION = " + pkg.version + ";").replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, "CURRENT_PROJECT_VERSION = " + build + ";");
    fs.writeFileSync(pb, s);
    console.log("project.pbxproj: versão " + pkg.version + " (" + build + ")");
  } else warn("project.pbxproj não encontrado");
  const ip = P("ios/App/App/Info.plist");
  if (fs.existsSync(ip)) {
    let s = fs.readFileSync(ip, "utf8");
    if (!s.includes("ITSAppUsesNonExemptEncryption")) s = s.replace(/<\/dict>\s*<\/plist>/, "\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>\n</dict>\n</plist>");
    fs.writeFileSync(ip, s);
  } else warn("Info.plist não encontrado");
  const assets = P("ios/App/App/Assets.xcassets");
  redo(walk(path.join(assets, "AppIcon.appiconset")).filter((f) => f.endsWith(".png")), art.icon, false); // o iOS não aceita ícone com canal alfa
  redo(walk(path.join(assets, "Splash.imageset")).filter((f) => f.endsWith(".png")), (w, h) => art.splash(w, h, bg), false);
}
console.log("projeto nativo " + plat + " preparado");
