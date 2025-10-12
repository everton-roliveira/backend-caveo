import "reflect-metadata";
import { initializeDataSource } from "../adapter/config/data-source";

async function runMigrations() {
  try {
    const ds = await initializeDataSource();
    // Executa as migrations pendentes
    console.log("Executando migrations...");
    const res = await ds.runMigrations();
    // Exibe o resultado da execução das migrations
    console.log("Migrations concluídas:", res);
    await ds.destroy();
    process.exit(0);
  } catch (err) {
    // Erro ao executar migrations
    console.error("Erro ao executar migrations:", err);
    process.exit(1);
  }
}

runMigrations();
