import type UserRepositoryPort from '../../core/ports/outbound/repository/user.repository.port';
import UserCreateOrGetUseCase from '../../core/application/usecases/user-create-or-get.usecase';
import { userRepositoryAdapter } from './beans.repositories';
import { consoleLogger } from '../logger/console-logger.adapter';
import GetUserByIdUseCase from '../../core/application/usecases/get-user-by-id.usecase';

const userCreateOrGetUseCase = new UserCreateOrGetUseCase(userRepositoryAdapter as unknown as UserRepositoryPort, consoleLogger as any);
const getUserByIdUseCase = new GetUserByIdUseCase(userRepositoryAdapter as unknown as UserRepositoryPort, consoleLogger as any);

export { userCreateOrGetUseCase, getUserByIdUseCase };

export default {
  userCreateOrGetUseCase,
};
