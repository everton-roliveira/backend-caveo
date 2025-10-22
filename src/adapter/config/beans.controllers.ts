import AuthController from '../rest/controllers/auth.controller';
import UserController from '../rest/controllers/user.controller';
import { authSignInOrRegisterUseCase, getAllUsersUseCase, getUserByEmailUseCase, updateUserAccountUseCase } from './beans.usecases';

const authController = new AuthController(authSignInOrRegisterUseCase);
const userController = new UserController(
  getUserByEmailUseCase, 
  updateUserAccountUseCase,
  getAllUsersUseCase
);

export { authController, userController };

export default {
  authController,
  userController,
};
