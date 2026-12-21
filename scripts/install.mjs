import fs from "node:fs";import {spawnSync} from "node:child_process";
// npm ci quando existe package-lock.json (compilações reprodutíveis); caso contrário npm install.
const args = fs.existsSync("package-lock.json") ? ["ci"] : ["install"];
const r = spawnSync("npm", args, { stdio: "inherit", shell: true });
process.exit(r.status ?? 1);
