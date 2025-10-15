import AuthController from '../rest/controllers/auth.controller';
import UserController from '../rest/controllers/user.controller';
import { getAllUsersUseCase, getUserByIdUseCase, updateUserAccountUseCase, userCreateOrGetUseCase } from './beans.usecases';

const authController = new AuthController(userCreateOrGetUseCase);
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
