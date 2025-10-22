import jwt, { JwtHeader, VerifyOptions } from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';
import { AuthContext } from '../../core/domain/auth/auth-context.model';
import { JwtClaims } from '../../core/domain/auth/jwt-claims.model';
import { ErrorCodes } from '../../core/error/enum/error-code.enum';
import { AuthenticationException } from '../../core/error/exception/authentication.exception';
import { JwtValidatorPort } from '../../core/ports/outbound/auth/jwt-validator.port';
import { LoggerPort } from '../../core/ports/outbound/logger/logger.port';
import { CognitoJwtConfig } from './cognito-jwt-config.model';

export class CognitoJwtValidatorAdapter implements JwtValidatorPort {
  private readonly iss: string;
  private readonly jwksUri: string;
  private readonly client: ReturnType<typeof jwksClient>;
  private readonly tokenUse: 'access' | 'id';

  constructor(
    private readonly config: CognitoJwtConfig,
    private logger: LoggerPort
  ) {
    this.tokenUse = config.tokenUse ?? 'access';
    this.iss = `https://cognito-idp.${config.region}.amazonaws.com/${config.userPoolId}`;
    this.jwksUri = `${this.iss}/.well-known/jwks.json`;
    this.client = jwksClient({
      jwksUri: this.jwksUri,
      cache: true,
      rateLimit: true,
      jwksRequestsPerMinute: 10
    });
    this.logger.setContext(CognitoJwtValidatorAdapter.name);
  }

  async validateToken(token: string): Promise<AuthContext> {
    try {
      this.logger.log('Validando token...');
      this.logger.debug(`Token ${token}...`);
      const decoded = jwt.decode(token, { complete: true }) as { header: JwtHeader } | null;
      const kid = decoded?.header?.kid;
      this.logger.debug(`Kid ${kid}...`);
      if (!kid) {
        this.logger.warn('Invalid token header: kid not found');
        throw new AuthenticationException(ErrorCodes.UNAUTHORIZED.code, 'Invalid token header');
      }

      this.logger.log(`Buscando chave assinatura`);
      const signingKey = await this.getSigningKey(kid);

      this.logger.log('Chave assinatura encontrada...');
      this.logger.debug(`SigningKey ${signingKey}...`);
      const verifyOptions: VerifyOptions = {
        algorithms: ['RS256'],
        issuer: this.iss
      };

      if (this.tokenUse === 'id') {
        this.logger.debug(`Audience ${this.config.clientId}...`);
        verifyOptions.audience = this.config.clientId;
      }

      this.logger.log('Validando token...');
      const payload = jwt.verify(token, signingKey, verifyOptions) as JwtClaims;

      if (payload.token_use !== this.tokenUse) {
        this.logger.debug(`payload.token_use: ${payload.token_use}`);
        this.logger.debug(`Config.tokenUse: ${this.tokenUse}`);
        this.logger.warn(`payload.token_use !== config.tokenUse`);
        throw new AuthenticationException(ErrorCodes.UNAUTHORIZED.code, 'Invalid token_use');
      }

      if (this.tokenUse === 'access' && payload.client_id !== this.config.clientId) {
        this.logger.debug(`payload.client_id: ${payload.client_id}`);
        this.logger.debug(`Config.clientId: ${this.config.clientId}`);
        this.logger.warn(`payload.client_id !== config.clientId`);
        throw new AuthenticationException(ErrorCodes.UNAUTHORIZED.code, 'Invalid client_id');
      }

      this.logger.log('Token validado com sucesso...');
      this.logger.debug(`Payload: ${JSON.stringify(payload)}...`);
      return this.mapToAuthContext(payload);
    } catch (error) {
      this.logger.error(`JWT validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw new AuthenticationException(ErrorCodes.UNAUTHORIZED.code, `JWT validation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private mapToAuthContext(payload: JwtClaims): AuthContext {
    this.logger.log(`Mapping payload para AuthContext...`);
    const groups = payload['cognito:groups'] ?? [];
    const role = groups[0] ?? 'usuario';
    const scopes = (payload.scope ?? '').split(' ').filter(Boolean);

    this.logger.debug(`Groups: ${groups}`);
    this.logger.debug(`Role: ${role}`);
    this.logger.debug(`Scopes: ${scopes}`);
    return {
      sub: payload.sub,
      email: payload.email ?? undefined,
      groups,
      role,
      tokenUse: payload.token_use,
      scopes,
      raw: payload,
    };
  }

  private getSigningKey(kid: string): Promise<string> {
    return new Promise((resolve, reject) => {
      this.logger.debug(`Buscando chave assinatura para kid ${kid}...`);
      this.client.getSigningKey(kid, (err, key) => {
        if (err) {
          this.logger.error(`Erro ao buscar chave assinatura para kid: ${err?.name || ''} ${err?.message || ''}`);
          return reject(new AuthenticationException(ErrorCodes.UNAUTHORIZED.code, err.message));
        }
        const signingKey = key?.getPublicKey();
        if (!signingKey) {
          this.logger.warn(`Signing key not found para kid ${kid}`);
          return reject(new AuthenticationException(ErrorCodes.UNAUTHORIZED.code, 'Signing key not found'));
        }
        this.logger.debug(`Signing key encontrada para kid ${kid}...`);
        resolve(signingKey);
      });
    });
  }
}

export default CognitoJwtValidatorAdapter;