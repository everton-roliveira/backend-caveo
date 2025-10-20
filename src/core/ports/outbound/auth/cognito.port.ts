import { Auth } from "../../../domain/auth.model";

export interface CognitoPort {
  signInOrRegister(email: string, name: string): Promise<Auth>;
}

export default CognitoPort