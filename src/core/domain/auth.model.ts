export class Auth {
  accessToken: string;
  refreshToken: string;
  idToken: string;
  expiresIn: number;
  tokenType: string;

  constructor(props: Partial<Auth>) {
    Object.assign(this, props);
  }
}