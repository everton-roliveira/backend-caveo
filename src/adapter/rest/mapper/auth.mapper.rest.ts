import { Auth } from '../../../core/domain/auth.model';
import { AuthResponse } from '../response/auth.response';

export class AuthMapperRest {
  static toResponse(auth: Auth): AuthResponse {
    return AuthResponse.create(
      auth.idToken,
      auth.refreshToken,
      auth.expiresIn,
      auth.tokenType,
    )
  }
}

export default AuthMapperRest;
