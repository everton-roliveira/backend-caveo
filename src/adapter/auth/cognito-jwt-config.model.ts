export interface CognitoJwtConfig {
  region: string;
  userPoolId: string;
  clientId: string;
  tokenUse?: 'access' | 'id';
}

export default CognitoJwtConfig;