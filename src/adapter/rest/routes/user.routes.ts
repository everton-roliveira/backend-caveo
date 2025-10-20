import Router from 'koa-router';
import { User } from '../../../core/domain/user.model';
import type { UserController } from '../controllers/user.controller';
import { UserMapperRest } from '../mapper/user.mapper.rest';
import ValidateRequestMiddleware from '../middlewares/validate-request.middleware';
import EditAccountRequest from '../request/edit-account.request';
import IdParamRequest from '../request/id.param.request';
import { SuccessResponse } from '../response/success.response';
import UserResponse from '../response/user.response';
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
        (ctx.body as any).user = SuccessResponse.create<UserResponse>(
          UserMapperRest.toResponse((ctx.body as any).user),
          "Get user successfully",
        );
      }
    });

    // PATCH /users/edit-account/:id
    this.router.patch('/edit-account/:id', new ValidateRequestMiddleware().params(IdParamRequest), new ValidateRequestMiddleware().body(EditAccountRequest), async (ctx) => {
      await this.controller.editAccount(ctx);
      if (ctx.body && (ctx.body as any).user) {
        (ctx.body as any).user = SuccessResponse.create<UserResponse>(
          UserMapperRest.toResponse((ctx.body as any).user),
          "Edit account successfully",
        );
      }
    });

    // GET /users
    this.router.get('/', async (ctx) => {
      await this.controller.getAllUsers(ctx);
      if (ctx.body && Array.isArray(ctx.body)) {
        const usersResponse: UserResponse[] = ctx.body.map((user: User) => 
          UserMapperRest.toResponse(user)
        );
        ctx.body = SuccessResponse.create<UserResponse[]>(
          usersResponse,
          "Get all users successfully",
        );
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

