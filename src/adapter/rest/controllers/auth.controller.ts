import type { Context } from 'koa';
import type { UserCreateOrGetUseCasePort } from '../../../core/ports/inbound/usecase/user-create-or-get.usecase.port';

export class AuthController {
  private usecases: UserCreateOrGetUseCasePort;

  // Requer injeção via bean do controllers.
  constructor(usecases: UserCreateOrGetUseCasePort) {
    this.usecases = usecases;
  }

  async signIn(ctx: Context) {
  const body = (ctx.request as any).body;
  const { email, name } = body || {};
    if (!email || !name) {
      ctx.status = 400;
      ctx.body = { error: 'email and name are required' };
      return;
    }

    const user = await this.usecases.execute(name, email);
    // Em desenvolvimento retorno um token fictício (email como token)
    ctx.body = { user, token: email };
  }
}

export default AuthController;
