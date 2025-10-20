import 'dotenv/config';
import "reflect-metadata";
import app from "./adapter/config/app";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  // Permitir console aqui (é o bootstrap da aplicação)
  // eslint-disable-next-line no-console
  console.log("🚀 Rodando CAVEO")
  console.log(`🧪 Rodando no modo: ${process.env.NODE_ENV || 'development'}`);
  console.log("🧩 Entry Point: src/main.ts");
  console.log(`📦 Servidor rodando em http://localhost:${PORT}`);
  console.log("🚀 Servidor iniciado com sucesso!");
});
