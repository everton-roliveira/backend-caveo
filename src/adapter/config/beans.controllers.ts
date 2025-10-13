import type { UserCreateOrGetUseCasePort } from '../../core/ports/inbound/usecase/user-create-or-get.usecase.port';
import { userCreateOrGetUseCase } from './beans.usecases';
import AuthController from '../rest/controllers/auth.controller';

const userCreateOrGetUseCasePort: UserCreateOrGetUseCasePort = userCreateOrGetUseCase as unknown as UserCreateOrGetUseCasePort;

const authController = new AuthController(userCreateOrGetUseCasePort as any);

export { authController };

export default {
  authController,
};
