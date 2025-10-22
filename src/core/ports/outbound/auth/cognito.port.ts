import { Auth } from "../../../domain/auth.model";
import { UserRoleEnum } from "../../../domain/enums/user-role.enum";

export interface CognitoPort {
  signInOrRegister(email: string, name: string): Promise<Auth>;
  updateUserProfile(email: string, params: { name?: string; role?: UserRoleEnum }): Promise<void>;
}

export default CognitoPort