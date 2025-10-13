import type Router from "koa-router";

/**
 * Interface para modules de rota. Garante que um módulo exponha a instância do
 * Router (getRouter) e a função `routes()` usada pelo Koa.
 */
export interface RouteModule {

    // Retorna a função que o Koa usa: router.routes()
    routes(): any;

    // Retorna a instância de Router para registro centralizado/typo safety
    getRouter(): Router;
}

export default RouteModule;
