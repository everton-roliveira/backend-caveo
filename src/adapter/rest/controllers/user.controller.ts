import type { Context } from 'koa';
import GetAllUsersUseCasePort from '../../../core/ports/inbound/usecase/get-all-users.usecase.port';
import type GetUserByIdUseCasePort from '../../../core/ports/inbound/usecase/get-user-by-id.usecase.port';
import type UpdateUserAccountUseCasePort from '../../../core/ports/inbound/usecase/update-user-account.usecase.port';

export class UserController {
    constructor(
        private getUserByIdUseCase: GetUserByIdUseCasePort,
        private updateUserAccountUseCase: UpdateUserAccountUseCasePort,
        private getAllUsersUseCase: GetAllUsersUseCasePort
    ) { }

    // obter id via params (GET /users/me/:id)
    async me(ctx: Context) {
        const { id } = (ctx.params as any) || {};
        const user = await this.getUserByIdUseCase.execute(id);
        ctx.status = 200;
        ctx.body = { user };
    }

    // edita usuario (PATCH /users/edit-account/:id)
    async editAccount(ctx: Context) {
        const { id } = (ctx.params as any) || {};
        const dto = (ctx.request as any).body || {};

        // TODO: até implementar o cognito
        const callerIsAdmin = false;

        if (!this.updateUserAccountUseCase) {
            ctx.status = 500;
            ctx.body = { error: 'UPDATE_USECASE_NOT_REGISTERED' };
            return;
        }

        const updated = await this.updateUserAccountUseCase.execute(id, dto, callerIsAdmin);
        ctx.status = 200;
        ctx.body = { user: updated };
    }

    async getAllUsers(ctx: Context) {
        const users = await this.getAllUsersUseCase.execute();
        ctx.status = 200;
        ctx.body = users;
    }
}

export default UserController;
