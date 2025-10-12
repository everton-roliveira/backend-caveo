import "reflect-metadata";
import * as path from "path";
import * as dotenv from "dotenv";
import { DataSource } from "typeorm";

// Carrega variáveis do .env na raiz do projeto
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const parseBool = (val: string | undefined, fallback = false) => {
  if (val === undefined) {
    return fallback;
  }
  return val.toLowerCase() === "true" || val === "1";
};

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: +(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || process.env.POSTGRES_USER || "postgres",
  password: process.env.DB_PASS || process.env.POSTGRES_PASSWORD || "postgres",
  database: process.env.DB_NAME || process.env.POSTGRES_DB || "backend_caveo",
  synchronize: parseBool(process.env.DB_SYNCHRONIZE, false),
  logging: parseBool(process.env.DB_LOGGING, false),
  // Ao executar o código compilado a partir de `dist`, o data-source deve apontar para arquivos JS.
  // Ao executar em desenvolvimento (ts-node), aponte para os arquivos fonte TS.
  entities: ((): string[] => {
    const fromDist = path.normalize(__dirname).split(path.sep).includes("dist");
    if (fromDist) {
      return [
        path.join(process.cwd(), "dist/adapter/persistence/entity/**/*.js"),
        path.join(process.cwd(), "dist/adapter/persistence/entity/*.js"),
      ];
    }
    return [
      path.join(process.cwd(), "src/adapter/persistence/entity/**/*.ts"),
      path.join(process.cwd(), "src/adapter/persistence/entity/*.ts"),
    ];
  })(),
  migrations: ((): string[] => {
    const fromDist = path.normalize(__dirname).split(path.sep).includes("dist");
    if (fromDist) {
      return [
        path.join(process.cwd(), "dist/adapter/persistence/migration/**/*.js"),
      ];
    }
    return [
      path.join(process.cwd(), "src/adapter/persistence/migration/**/*.ts"),
    ];
  })(),
  subscribers: [],
});

export async function initializeDataSource(): Promise<DataSource> {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  return AppDataSource;
}
