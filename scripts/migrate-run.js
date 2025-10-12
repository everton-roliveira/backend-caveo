#!/usr/bin/env node
// Helper para rodar migrations programaticamente com ts-node

const { spawnSync } = require("child_process");

function run(command, args) {
  const res = spawnSync(command, args, { stdio: "inherit" });
  if (res.status !== 0) {
    process.exit(res.status);
  }
}

console.log("Executando runner de migrations (ts-node)...");
run("npx", ["ts-node", "src/tools/run-migrations.ts"]);
console.log("Runner finalizado.");
