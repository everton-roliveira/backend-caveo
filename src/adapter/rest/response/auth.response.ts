export class AuthResponse {
  idToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;

  constructor(
    idToken: string,
    refreshToken: string,
    expiresIn: number,
    tokenType: string,
  ) {
    this.idToken = idToken;
    this.refreshToken = refreshToken;
    this.expiresIn = expiresIn;
    this.tokenType = tokenType;
  }

  static create(
    idToken: string,
    refreshToken: string,
    expiresIn: number,
    tokenType: string,
  ): AuthResponse {
    return new AuthResponse(
      idToken,
      refreshToken,
      expiresIn,
      tokenType,
    );
  }
}
