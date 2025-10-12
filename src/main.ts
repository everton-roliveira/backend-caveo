// Verifica e aplica polyfill mínimo para ReadableStream em runtime que não o
// exponha (útil em alguns ambientes de debug). Tipos são preservados sem usar
// `any` diretamente.
if (
  typeof (globalThis as unknown as { ReadableStream?: unknown })
    .ReadableStream === "undefined"
) {
  try {
    // Node fornece web streams em 'stream/web'

    const { ReadableStream } = require("stream/web");
    // atribuição segura: globalThis pode receber a propriedade
    (globalThis as any).ReadableStream = ReadableStream;
  } catch {
    // ambiente pode já expor ReadableStream ou não suportar o polyfill
  }
}

import "reflect-metadata";
import app from "./adapter/config/app";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  // Permitir console aqui (é o bootstrap da aplicação)
  // eslint-disable-next-line no-console
  console.log(`Servidor rodando na porta ${PORT}`);
});
