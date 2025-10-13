import type { UserCreateOrGetUseCasePort } from '../../core/ports/inbound/usecase/user-create-or-get.usecase.port';
import { userCreateOrGetUseCase } from './beans.usecases';
import AuthController from '../rest/controllers/auth.controller';

// Ensure userUseCases implements the port (structural typing will allow this),
// but we annotate explicitly to make the intent clear.
const userCreateOrGetUseCasePort: UserCreateOrGetUseCasePort = userCreateOrGetUseCase as unknown as UserCreateOrGetUseCasePort;

const authController = new AuthController(userCreateOrGetUseCasePort as any);

export { authController };

export default {
  authController,
};
