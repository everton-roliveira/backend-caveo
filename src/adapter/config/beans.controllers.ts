import type { UserCreateOrGetUseCasePort } from '../../core/ports/inbound/usecase/user-create-or-get.usecase.port';
import { userCreateOrGetUseCase, getUserByIdUseCase, updateUserAccountUseCase } from './beans.usecases';
import AuthController from '../rest/controllers/auth.controller';
import UserController from '../rest/controllers/user.controller';

const userCreateOrGetUseCasePort: UserCreateOrGetUseCasePort = userCreateOrGetUseCase as unknown as UserCreateOrGetUseCasePort;
const getUserByIdUseCasePort = getUserByIdUseCase as unknown as any;

const authController = new AuthController(userCreateOrGetUseCasePort as any);
const userController = new UserController(getUserByIdUseCasePort as any, updateUserAccountUseCase as any);

export { authController, userController };

export default {
  authController,
  userController,
};
