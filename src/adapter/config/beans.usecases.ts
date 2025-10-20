import GetAllUsersUseCase from '../../core/application/usecases/get-all-users.usecase';
import GetUserByIdUseCase from '../../core/application/usecases/get-user-by-id.usecase';
import UpdateUserAccountUseCase from '../../core/application/usecases/update-user-account.usecase';
import UserCreateOrGetUseCase from '../../core/application/usecases/user-create-or-get.usecase';
import AuthSignInOrRegisterUseCase from '../../core/application/usecases/auth-sign-in-or-register.usecase';
import { consoleLogger } from '../logger/console-logger.adapter';
import { userRepositoryAdapter } from './beans.repositories';
import { cognitoAdapter } from './beans.adapters';

const userCreateOrGetUseCase = new UserCreateOrGetUseCase(userRepositoryAdapter, consoleLogger);
const getUserByIdUseCase = new GetUserByIdUseCase(userRepositoryAdapter, consoleLogger);
const updateUserAccountUseCase = new UpdateUserAccountUseCase(userRepositoryAdapter, consoleLogger);
const getAllUsersUseCase = new GetAllUsersUseCase(userRepositoryAdapter, consoleLogger);
const authSignInOrRegisterUseCase = new AuthSignInOrRegisterUseCase(cognitoAdapter, userCreateOrGetUseCase, consoleLogger);

export { getAllUsersUseCase, getUserByIdUseCase, updateUserAccountUseCase, userCreateOrGetUseCase, authSignInOrRegisterUseCase };

export default {
  userCreateOrGetUseCase,
  getUserByIdUseCase,
  updateUserAccountUseCase,
  getAllUsersUseCase,
  authSignInOrRegisterUseCase,
};
