/**
 * Inicializa e exporta a aplicação Koa.
 *
 * Este arquivo monta a aplicação usando a classe `KoaLoader` (que registra
 * middlewares, rotas e configurações específicas do adapter/rest). Exporta a
 * instância pronta do app como `default` para ser usada pelo processo de
 * bootstrap (`src/main.ts`).
 */
import KoaLoader from "./koa-loader";

const app = new KoaLoader().build();

export default app;
