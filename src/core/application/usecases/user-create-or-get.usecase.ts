import { UserRoleEnum } from '../../../adapter/persistence/entity/enum/user-role.enum';
import type { UserModel } from '../../domain/user.model';
import { UserCreateOrGetUseCasePort } from '../../ports/inbound/usecase/user-create-or-get.usecase.port';
import type UserRepositoryPort from '../../ports/outbound/repository/user.repository.port';
import type { LoggerPort } from '../../ports/outbound/logger/logger.port';

export class UserCreateOrGetUseCase implements UserCreateOrGetUseCasePort {

  // Requer injeção via bean do usecases.
  constructor(
    private repo: UserRepositoryPort,
    private logger: LoggerPort
  ) {
    this.repo = repo;
    this.logger = logger;
    this.logger.setContext(UserCreateOrGetUseCase.name);
  }

  async execute(name: string, email: string): Promise<UserModel> {
    this.logger.log(`execute chamado com email=${email}`);
    let user = await this.repo.findByEmail(email);
    if (user) {
      this.logger.log(`User encontrado: ${user.email}`);
      this.logger.debug(`User encontrado: ${JSON.stringify(user)}`);
      return user;
    }
    const created = await this.repo.create({ email, name, role: UserRoleEnum.USER });
    this.logger.log(`User criado: ${created.email}`);
    this.logger.debug(`User criado: ${JSON.stringify(created)}`);
    created.isCreatedNow = true;
    return created;
  }
}

export default UserCreateOrGetUseCase;
