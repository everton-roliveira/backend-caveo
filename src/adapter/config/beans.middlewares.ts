import { consoleLogger } from '../logger/console-logger.adapter';
import { CognitoJwtValidatorAdapter } from '../auth/cognito-jwt-validator.adapter';
import { CognitoJwtConfig } from '../auth/cognito-jwt-config.model';
import { AuthenticationMiddleware } from '../rest/middlewares/authentication.middleware';

// Centraliza criação de middlewares com dependências de infraestrutura
const region = process.env.COGNITO_REGION ?? 'us-east-1';
const userPoolId = process.env.COGNITO_USER_POOL_ID ?? '';
const clientId = process.env.COGNITO_CLIENT_ID ?? '';
const tokenUse: 'access' | 'id' = (process.env.COGNITO_TOKEN_USE as 'access' | 'id') ?? 'access';

const cognitoJwtConfig: CognitoJwtConfig = {
  region,
  userPoolId,
  clientId,
  tokenUse,
};

const jwtValidatorAdapter = new CognitoJwtValidatorAdapter(cognitoJwtConfig, consoleLogger);
const authenticationMiddleware = new AuthenticationMiddleware(jwtValidatorAdapter, consoleLogger);

export { jwtValidatorAdapter, authenticationMiddleware };

export default {
  jwtValidatorAdapter,
  authenticationMiddleware,
};