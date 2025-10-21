import { JwtClaims } from "./jwt-claims.model";

export interface AuthContext {
  sub: string;
  email: string | undefined;
  groups: string[];
  role: string;
  tokenUse: 'access' | 'id';
  scopes: string[];
  raw: JwtClaims;
}