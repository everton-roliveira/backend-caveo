#!/usr/bin/env node
// Helper para reverter a última migration usando o TypeORM CLI com ts-node/register

const { spawnSync } = require("child_process");
const path = require("path");

function run(command, args) {
  const res = spawnSync(command, args, { stdio: "inherit" });
  if (res.status !== 0) {
    process.exit(res.status);
  }
}

console.log("Executando TypeORM CLI para reverter a última migration...");
const cliPath = path.join("node_modules", "typeorm", "cli.js");
// Para evitar problemas de importação/compilação do arquivo .ts, primeiro compilo para dist
console.log("Compilando projeto para dist/ antes do revert...");
run("npx", ["tsc", "-p", "tsconfig.build.json"]);

// Em seguida executo o CLI contra o data-source compilado em dist
run("node", [
  cliPath,
  "migration:revert",
  "-d",
  "dist/adapter/config/data-source.js",
]);
console.log("Revert finalizado.");
