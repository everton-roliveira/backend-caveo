import GetAllUsersUseCase from '../../core/application/usecases/get-all-users.usecase';
import GetUserByIdUseCase from '../../core/application/usecases/get-user-by-id.usecase';
import UpdateUserAccountUseCase from '../../core/application/usecases/update-user-account.usecase';
import UserCreateOrGetUseCase from '../../core/application/usecases/user-create-or-get.usecase';
import { consoleLogger } from '../logger/console-logger.adapter';
import { userRepositoryAdapter } from './beans.repositories';

const userCreateOrGetUseCase = new UserCreateOrGetUseCase(userRepositoryAdapter, consoleLogger);
const getUserByIdUseCase = new GetUserByIdUseCase(userRepositoryAdapter, consoleLogger);
const updateUserAccountUseCase = new UpdateUserAccountUseCase(userRepositoryAdapter, consoleLogger);
const getAllUsersUseCase = new GetAllUsersUseCase(userRepositoryAdapter, consoleLogger);

export { getAllUsersUseCase, getUserByIdUseCase, updateUserAccountUseCase, userCreateOrGetUseCase };

export default {
  userCreateOrGetUseCase,
  getUserByIdUseCase,
  updateUserAccountUseCase,
  getAllUsersUseCase,
};
