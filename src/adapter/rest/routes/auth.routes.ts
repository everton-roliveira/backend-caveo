import Router from "koa-router";
import type { AuthController } from "../controllers/auth.controller";
import type { RouteModule } from "./route.module";
import { AuthMapperRest } from "../mapper/auth.mapper.rest";
import { validateDto } from '../middlewares/validate-dto';
import AuthSignInRequest from "../request/auth-signin.request";

export class AuthRoutes implements RouteModule {
  private router: Router;
  private controller: AuthController;

  constructor(controller: AuthController) {
    this.controller = controller;
    this.router = new Router({ prefix: "/auth" });
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post("/", validateDto(AuthSignInRequest), async (ctx) => {
      await this.controller.signIn(ctx);
      if (ctx.body && (ctx.body as any).user) {
        (ctx.body as any).user = AuthMapperRest.toUserResponse((ctx.body as any).user);
      }
    });
  }

  routes() {
    return this.router.routes();
  }

  getRouter() {
    return this.router;
  }
}
