import Router from 'koa-router';
import type { UserController } from '../controllers/user.controller';
import { AuthMapperRest } from '../mapper/auth.mapper.rest';
import ValidateRequestMiddleware from '../middlewares/validate-request.middleware';
import IdParamRequest from '../request/id.param.request';
import type { RouteModule } from './route.module';

export class UserRoutes implements RouteModule {
  private router: Router;
  private controller: UserController;

  constructor(controller: UserController) {
    this.controller = controller;
    this.router = new Router({ prefix: '/users' });
    this.initializeRoutes();
  }

  private initializeRoutes() {
    // GET /users/me/:id
    this.router.get('/me/:id', new ValidateRequestMiddleware().params(IdParamRequest), async (ctx) => {
      await this.controller.me(ctx);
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

export default UserRoutes;

