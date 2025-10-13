import type UserRepositoryPort from '../../core/ports/outbound/repository/user.repository.port';
import UserCreateOrGetUseCase from '../../core/application/usecases/user-create-or-get.usecase';
import { userRepositoryAdapter } from './beans.repositories';
import { consoleLogger } from '../logger/console-logger.adapter';

const userCreateOrGetUseCase = new UserCreateOrGetUseCase(userRepositoryAdapter as unknown as UserRepositoryPort, consoleLogger as any);

export { userCreateOrGetUseCase };

export default {
  userCreateOrGetUseCase,
};
