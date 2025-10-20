import type { Context } from 'koa';
import { User } from '../../../core/domain/user.model';
import type { AuthSignInOrRegisterUseCasePort } from '../../../core/ports/inbound/usecase/auth-sign-in-or-register.usecase.port';

export class AuthController {
    private usecases: AuthSignInOrRegisterUseCasePort;

    // Requer injeção via bean do controllers.
    constructor(usecases: AuthSignInOrRegisterUseCasePort) {
        this.usecases = usecases;
    }

    // Loga ou cria usuario (POST /auth)
    async signIn(ctx: Context) {
        const dto = (ctx.state as any).dto || (ctx.request as any).body;
        const { email, name } = dto || {};

        const { user, auth } = await this.usecases.execute(name, email);
        this.setInformationCreatedNow(ctx, user);

        ctx.body = { auth };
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
