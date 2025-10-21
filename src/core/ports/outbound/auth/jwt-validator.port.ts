import { AuthContext } from "../../../domain/auth/auth-context.model";

export interface JwtValidatorPort {
  validateToken(token: string): Promise<AuthContext>;
}

export default JwtValidatorPort;