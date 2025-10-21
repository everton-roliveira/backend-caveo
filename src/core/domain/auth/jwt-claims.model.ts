export interface JwtClaims {
  sub: string;
  email?: string;
  token_use: 'access' | 'id';
  exp: number;
  iat: number;
  scope?: string;
  aud?: string;
  client_id?: string;
  'cognito:groups'?: string[];
}