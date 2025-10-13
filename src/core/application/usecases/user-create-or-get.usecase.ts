import { UserRoleEnum } from '../../../adapter/persistence/entity/enum/user-role.enum';
import type { UserModel } from '../../domain/user.model';
import { UserCreateOrGetUseCasePort } from '../../ports/inbound/usecase/user-create-or-get.usecase.port';
import type UserRepositoryPort from '../../ports/outbound/repository/user.repository.port';

export class UserCreateOrGetUseCase implements UserCreateOrGetUseCasePort {

  // Requer injeção via bean do usecases.
  constructor(private repo: UserRepositoryPort) {
    this.repo = repo;
  }

  async execute(name: string, email: string): Promise<UserModel> {
    let user = await this.repo.findByEmail(email);
    if (user) return user;
    const created = await this.repo.create({ email, name, role: UserRoleEnum.USER });
    return created;
  }
}

export default UserCreateOrGetUseCase;
