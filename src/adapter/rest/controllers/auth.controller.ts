import type { Context } from 'koa';
import type { UserCreateOrGetUseCasePort } from '../../../core/ports/inbound/usecase/user-create-or-get.usecase.port';
import { User } from '../../../core/domain/user.model';

export class AuthController {
    private usecases: UserCreateOrGetUseCasePort;

    // Requer injeção via bean do controllers.
    constructor(usecases: UserCreateOrGetUseCasePort) {
        this.usecases = usecases;
    }

    // Loga ou cria usuario (POST /auth)
    async signIn(ctx: Context) {
        const dto = (ctx.state as any).dto || (ctx.request as any).body;
        const { email, name } = dto || {};
        const user = await this.usecases.execute(name, email);
        // Em desenvolvimento retorno um token fictício (email como token)
        this.setInformationCreatedNow(ctx, user);
        ctx.body = { user, token: email };
    }

    private setInformationCreatedNow(ctx: Context, user: User) {
        // Ajusta status: 201 se criado agora, caso contrário 200
        const created = !!(user && user.isCreatedNow);
        ctx.status = created ? 201 : 200;

        // adiciona Location ao header em caso de criado agora
        if (created && user && user.id) {
            ctx.set('Location', `/users/${encodeURIComponent(user.id)}`);
        }
    }
}

export default AuthController;
