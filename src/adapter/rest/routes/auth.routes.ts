import Router from "koa-router";
import type { AuthController } from "../controllers/auth.controller";
import { AuthMapperRest } from "../mapper/auth.mapper.rest";

export class AuthRoutes {
  private router: Router;
  private controller: AuthController;

  constructor(controller: AuthController) {
    this.controller = controller;
    this.router = new Router({ prefix: "/auth" });
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post("/", async (ctx) => {
      await this.controller.signIn(ctx);
      if (ctx.body && (ctx.body as any).user) {
        (ctx.body as any).user = AuthMapperRest.toUserResponse((ctx.body as any).user);
      }
    });
  }

  routes() {
    return this.router.routes();
  }

  /**
   * Retorna a instância do Router (útil para registro centralizado e tipagem).
   */
  getRouter() {
    return this.router;
  }
}
