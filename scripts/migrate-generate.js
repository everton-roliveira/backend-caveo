#!/usr/bin/env node
// Script helper para gerar migrations com TypeORM usando o build em dist

const { spawnSync } = require("child_process");
const path = require("path");

function run(command, args, opts = {}) {
  const res = spawnSync(command, args, { stdio: "inherit", ...opts });
  if (res.status !== 0) {
    process.exit(res.status);
  }
}

// Nome da migration vem do primeiro argumento
const migrationName = process.argv[2];
if (!migrationName) {
  console.error("Uso: migrate-generate <MigrationName>");
  process.exit(1);
}

// 1) Build project to dist
console.log("Compilando o projeto para dist/...");
run("npx", ["tsc", "-p", "tsconfig.build.json"]);

// 2) Execute o CLI do TypeORM utilizando o data-source compilado localizado em dist
const cliPath = path.join("node_modules", "typeorm", "cli.js");
console.log("Executando o TypeORM CLI para gerar migration:", migrationName);
run("node", [
  cliPath,
  "migration:generate",
  "-d",
  "dist/adapter/config/data-source.js",
  `src/adapter/persistence/migration/${migrationName}`,
]);

console.log("Geração da migration finalizada.");
