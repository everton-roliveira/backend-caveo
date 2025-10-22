import { User } from '../../domain/user.model';
import { ErrorCodes } from '../../error/enum/error-code.enum';
import { NotFoundException } from '../../error/exception/not-found.exception';
import type UpdateUserAccountUseCasePort from '../../ports/inbound/usecase/update-user-account.usecase.port';
import type { LoggerPort } from '../../ports/outbound/logger/logger.port';
import type UserRepositoryPort from '../../ports/outbound/repository/user.repository.port';
import type CognitoPort from '../../ports/outbound/auth/cognito.port';

export default class UpdateUserAccountUseCase implements UpdateUserAccountUseCasePort {
  constructor(
    private readonly userRepository: UserRepositoryPort,
    private readonly cognito: CognitoPort,
    private readonly logger: LoggerPort,
  ) {
    this.userRepository = userRepository;
    this.cognito = cognito;
    this.logger = logger;
    this.logger.setContext(UpdateUserAccountUseCase.name);
  }

  async execute(id: string, email: string, patch: Partial<User>, role: string) {
    this.logger.debug(`Buscar usuario com id=${id}`);
    const existing = await this.userRepository.findById(id);
    if (!existing) {
      this.logger.warn(`Usuario com id=${id} não encontrado`);
      throw new NotFoundException(
        ErrorCodes.USER_NOT_FOUND.code,
        ErrorCodes.USER_NOT_FOUND.message,
        [{
          field: 'id',
          value: id,
          message: `User with id ${id} not found`,
        }],
      );
    }

    const user = new User(existing);
    const updatedUser = user.update(patch, email, role);

    // Sincroniza mudanças com Cognito (nome e role) antes de persistir
    const nameChanged = updatedUser.name !== existing.name;
    const roleChanged = updatedUser.role !== existing.role;

    if (nameChanged || roleChanged) {
      await this.cognito.updateUserProfile(existing.email, {
        name: nameChanged ? updatedUser.name : undefined,
        role: roleChanged ? updatedUser.role : undefined,
      } as any);
    }

    this.logger.log(`Updating user ${id}`);
    return await this.userRepository.update(id, updatedUser);
  }
}
