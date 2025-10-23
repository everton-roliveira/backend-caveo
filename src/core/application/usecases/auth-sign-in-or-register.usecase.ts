import { AuthSignInOrRegister } from '../../domain/auth-sign-in-or-egister.model';
import { Auth } from '../../domain/auth.model';
import { User } from '../../domain/user.model';
import type { AuthSignInOrRegisterUseCasePort } from '../../ports/inbound/usecase/auth-sign-in-or-register.usecase.port';
import type { UserCreateOrGetUseCasePort } from '../../ports/inbound/usecase/user-create-or-get.usecase.port';
import type CognitoPort from '../../ports/outbound/auth/cognito.port';
import type { LoggerPort } from '../../ports/outbound/logger/logger.port';

export default class AuthSignInOrRegisterUseCase implements AuthSignInOrRegisterUseCasePort {
  constructor(
    private cognito: CognitoPort,
    private userCreateUseCase: UserCreateOrGetUseCasePort,
    private logger: LoggerPort,
  ) {
    this.logger.setContext(AuthSignInOrRegisterUseCase.name);
  }

  async execute(name: string, email: string): Promise<AuthSignInOrRegister> {
    this.logger.log(`AuthSignInOrRegisterUseCase.execute chamado com email=${email}`);

    // Garante que o usuário exista no nosso domínio
    const user: User = await this.userCreateUseCase.execute(name, email);

    // Autentica (e cria no Cognito se ainda não existir)
    const auth: Auth = await this.cognito.signInOrRegister(email, name);

    this.logger.log(`Autenticação Cognito concluída para ${email}`);
    return { auth, user };
  }
}