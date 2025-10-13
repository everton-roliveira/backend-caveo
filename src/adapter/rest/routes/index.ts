import type Koa from "koa";
import type Router from "koa-router";

// Registra múltiplos routers no app Koa. Recebe um array de routers (cada um
// expõe a função `routes()`). Mantém a função pequena para desacoplar o
// loader da lista de routers.
export function registerRoutes(app: Koa, routers: Router[]) {
  routers.forEach((r) => {
    app.use(r.routes());
  });
}
