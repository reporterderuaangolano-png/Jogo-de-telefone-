import {spawnSync} from "node:child_process";
let bad = 0;
for (const f of ["smoke.mjs", "config.mjs", "assets.mjs", "native-sim.mjs"]) {
  console.log("\n== " + f + " ==");
  const r = spawnSync(process.execPath, ["tests/" + f], { stdio: "inherit" });
  if (r.status !== 0) bad++;
}
console.log(bad ? "\n" + bad + " ficheiro(s) de teste com falhas" : "\ntodos os testes passaram");
process.exit(bad ? 1 : 0);
