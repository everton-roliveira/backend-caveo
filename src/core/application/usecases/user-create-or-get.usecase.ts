import { UserCreateOrGetUseCasePort } from '../../ports/inbound/usecase/user-create-or-get.usecase.port';
import type UserRepositoryPort from '../../ports/outbound/repository/user.repository.port';
import type { LoggerPort } from '../../ports/outbound/logger/logger.port';
import { User } from '../../domain/user.model';

export class UserCreateOrGetUseCase implements UserCreateOrGetUseCasePort {

  constructor(
    private repo: UserRepositoryPort,
    private logger: LoggerPort
  ) {
    this.logger.setContext(UserCreateOrGetUseCase.name);
  }

  async execute(name: string, email: string): Promise<User> {
    this.logger.log(`execute chamado com email=${email}`);

    let user = await this.repo.findByEmail(email);
    if (user) {
      this.logger.debug(`User encontrado: ${JSON.stringify(user)}`);
      return user;
    }

    const newUser = User.create(name, email);
    const created = await this.repo.create(newUser);

    created.isCreatedNow = true;
    this.logger.log(`User criado: ${created.email}`);
    this.logger.debug(`User criado: ${JSON.stringify(created)}`);

    return created;
  }
}

export default UserCreateOrGetUseCase;
