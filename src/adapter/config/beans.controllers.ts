import AuthController from '../rest/controllers/auth.controller';
import UserController from '../rest/controllers/user.controller';
import { getAllUsersUseCase, getUserByIdUseCase, updateUserAccountUseCase, authSignInOrRegisterUseCase } from './beans.usecases';

const authController = new AuthController(authSignInOrRegisterUseCase);
const userController = new UserController(
  getUserByIdUseCase, 
  updateUserAccountUseCase,
  getAllUsersUseCase
);

export { authController, userController };

export default {
  authController,
  userController,
};
