import type { Context } from 'koa';
import type GetUserByIdUseCasePort from '../../../core/ports/inbound/usecase/get-user-by-id.usecase.port';

export class UserController {
    constructor(
        private getUserByIdUseCase: GetUserByIdUseCasePort
    ) { }

    async me(ctx: Context) {
        // obter id via params (GET /users/me/:id)
        const { id } = (ctx.params as any) || {};
        const user = await this.getUserByIdUseCase.execute(id);
        ctx.status = 200;
        ctx.body = { user };
    }
}

export default UserController;
