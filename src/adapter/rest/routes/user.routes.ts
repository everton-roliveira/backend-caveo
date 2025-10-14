import Router from 'koa-router';
import type { UserController } from '../controllers/user.controller';
import type { RouteModule } from './route.module';
import { AuthMapperRest } from '../mapper/auth.mapper.rest';
import ValidateParams from '../middlewares/validate-params';
import IdParamRequest from '../request/id.param.request';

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
    this.router.get('/me/:id', new ValidateParams(IdParamRequest).middleware(), async (ctx) => {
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

