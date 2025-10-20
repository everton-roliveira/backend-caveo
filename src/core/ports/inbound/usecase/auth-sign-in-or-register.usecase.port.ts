import { AuthSignInOrRegister } from "../../../domain/auth-sign-in-or-egister.model";

export interface AuthSignInOrRegisterUseCasePort {
  execute(name: string, email: string): Promise<AuthSignInOrRegister>;
}
