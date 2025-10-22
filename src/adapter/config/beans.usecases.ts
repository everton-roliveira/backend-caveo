import AuthSignInOrRegisterUseCase from '../../core/application/usecases/auth-sign-in-or-register.usecase';
import GetAllUsersUseCase from '../../core/application/usecases/get-all-users.usecase';
import GetUserByEmailUseCase from '../../core/application/usecases/get-user-by-email.usecase';
import UpdateUserAccountUseCase from '../../core/application/usecases/update-user-account.usecase';
import UserCreateOrGetUseCase from '../../core/application/usecases/user-create-or-get.usecase';
import { consoleLogger } from '../logger/console-logger.adapter';
import { cognitoAdapter } from './beans.adapters';
import { userRepositoryAdapter } from './beans.repositories';

const userCreateOrGetUseCase = new UserCreateOrGetUseCase(userRepositoryAdapter, consoleLogger);
const getUserByEmailUseCase = new GetUserByEmailUseCase(userRepositoryAdapter, consoleLogger);
const updateUserAccountUseCase = new UpdateUserAccountUseCase(userRepositoryAdapter, cognitoAdapter, consoleLogger);
const getAllUsersUseCase = new GetAllUsersUseCase(userRepositoryAdapter, consoleLogger);
const authSignInOrRegisterUseCase = new AuthSignInOrRegisterUseCase(cognitoAdapter, userCreateOrGetUseCase, consoleLogger);

export { authSignInOrRegisterUseCase, getAllUsersUseCase, getUserByEmailUseCase, updateUserAccountUseCase, userCreateOrGetUseCase };

export default {
  userCreateOrGetUseCase,
  getUserByEmailUseCase,
  updateUserAccountUseCase,
  getAllUsersUseCase,
  authSignInOrRegisterUseCase,
};
