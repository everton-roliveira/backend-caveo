import type { Context } from 'koa';
import GetAllUsersUseCasePort from '../../../core/ports/inbound/usecase/get-all-users.usecase.port';
import GetUserByEmailUseCasePort from '../../../core/ports/inbound/usecase/get-user-by-email.usecase.port';
import type UpdateUserAccountUseCasePort from '../../../core/ports/inbound/usecase/update-user-account.usecase.port';

export class UserController {
    constructor(
        private getUserByEmailUseCase: GetUserByEmailUseCasePort,
        private updateUserAccountUseCase: UpdateUserAccountUseCasePort,
        private getAllUsersUseCase: GetAllUsersUseCasePort
    ) { }

    // obter id via token JWT (GET /users/me)
    async me(ctx: Context) {
        const authContext = ctx.state.auth;
        const email = authContext?.email;

        const user = await this.getUserByEmailUseCase.execute(email);
        ctx.status = 200;
        ctx.body = { user };
    }

    // edita usuario (PATCH /users/edit-account/:id)
    async editAccount(ctx: Context) {
        const { id } = (ctx.params as any) || {};
        const dto = (ctx.request as any).body || {};
        const authContext = ctx.state.auth;
        const role = authContext?.role;
        const email = authContext?.email;

        const updated = await this.updateUserAccountUseCase.execute(id, email, dto, role);

        ctx.status = 200;
        ctx.body = { user: updated };
    }

    async getAllUsers(ctx: Context) {
        const authContext = ctx.state.auth;
        const role = authContext?.role;
        
        const users = await this.getAllUsersUseCase.execute(role);
        ctx.status = 200;
        ctx.body = users;
    }
}

export default UserController;
