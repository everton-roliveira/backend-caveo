import Router from "koa-router";
import type { AuthController } from "../controllers/auth.controller";
import AuthMapperRest from "../mapper/auth.mapper.rest";
import ValidateRequestMiddleware from "../middlewares/validate-request.middleware";
import AuthSignInRequest from "../request/auth-signin.request";
import { AuthResponse } from "../response/auth.response";
import { SuccessResponse } from "../response/success.response";
import type { RouteModule } from "./route.module";

export class AuthRoutes implements RouteModule {
  private router: Router;
  private controller: AuthController;

  constructor(controller: AuthController) {
    this.controller = controller;
    this.router = new Router({ prefix: "/auth" });
    this.initializeRoutes();
  }

  // POST /auth
  private initializeRoutes() {
    this.router.post("/", new ValidateRequestMiddleware().body(AuthSignInRequest), async (ctx) => {
      await this.controller.signIn(ctx);
      if (ctx.body && (ctx.body as any).auth) {
        const { auth } = ctx.body as any;
        ctx.body = SuccessResponse.create<AuthResponse>(
          AuthMapperRest.toResponse(auth),
          this.getMessage(ctx.status),
        );
      }
    });
  }

  private getMessage(status: number) {
    return status === 201 ? 'User created successfully' : 'User signed in successfully';
  }

  routes() {
    return this.router.routes();
  }

  getRouter() {
    return this.router;
  }
}
