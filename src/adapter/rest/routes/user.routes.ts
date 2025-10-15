import Router from 'koa-router';
import type { UserController } from '../controllers/user.controller';
import { AuthMapperRest } from '../mapper/auth.mapper.rest';
import ValidateRequestMiddleware from '../middlewares/validate-request.middleware';
import IdParamRequest from '../request/id.param.request';
import EditAccountRequest from '../request/edit-account.request';
import type { RouteModule } from './route.module';
import { User } from '../../../core/domain/user.model';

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

    // PATCH /users/edit-account/:id
    this.router.patch('/edit-account/:id', new ValidateRequestMiddleware().params(IdParamRequest), new ValidateRequestMiddleware().body(EditAccountRequest), async (ctx) => {
      await this.controller.editAccount(ctx);
      if (ctx.body && (ctx.body as any).user) {
        (ctx.body as any).user = AuthMapperRest.toUserResponse((ctx.body as any).user);
      }
    });

    // GET /users
    this.router.get('/', async (ctx) => {
      await this.controller.getAllUsers(ctx);
      if (ctx.body && Array.isArray(ctx.body)) {
        ctx.body = ctx.body.map((user: User) => AuthMapperRest.toUserResponse(user));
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

