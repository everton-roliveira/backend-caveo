import CognitoConfig from '../../core/ports/outbound/auth/cognito-config.model';
import CognitoAdapter from '../auth/cognito.adapter';
import { consoleLogger } from '../logger/console-logger.adapter';

// Centraliza leitura das variáveis de ambiente
const region = process.env.COGNITO_REGION ?? 'us-east-1';
const userPoolId = process.env.COGNITO_USER_POOL_ID ?? '';
const clientId = process.env.COGNITO_CLIENT_ID ?? '';
const clientSecret = process.env.COGNITO_CLIENT_SECRET ?? '';
const defaultPassword = process.env.COGNITO_DEFAULT_PASSWORD ?? '';

const cognitoConfig: CognitoConfig = {
  region,
  userPoolId,
  clientId,
  clientSecret,
  defaultPassword,
};

const cognitoAdapter = new CognitoAdapter(cognitoConfig, consoleLogger);

export { cognitoAdapter };

export default {
  cognitoAdapter,
};