import type Koa from 'koa';
import { JwtValidatorPort } from '../../../core/ports/outbound/auth/jwt-validator.port';
import { AuthenticationException } from '../../../core/error/exception/authentication.exception';
import { ErrorCodes } from '../../../core/error/enum/error-code.enum';
import { LoggerPort } from '../../../core/ports/outbound/logger/logger.port';

export class AuthenticationMiddleware {
  constructor(
    private readonly jwtValidator: JwtValidatorPort,
    private logger: LoggerPort
  ) {
    this.logger.setContext(AuthenticationMiddleware.name);
  }

  middleware(): Koa.Middleware {
    return async (ctx: Koa.Context, next: Koa.Next) => {
      this.logger.log('Validando authentication token...');
      const authHeader = ctx.headers.authorization || '';
      this.logger.debug(`Authorization header: ${authHeader}`);

      const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
      this.logger.debug(`Token: ${token}`);

      if (!token) {
        this.logger.warn('Missing Bearer token');
        throw new AuthenticationException(ErrorCodes.UNAUTHORIZED.code, 'Missing Bearer token');
      }

      try {
        this.logger.log('Validando token...');
        const authContext = await this.jwtValidator.validateToken(token);
        this.logger.debug(`Auth context: ${JSON.stringify(authContext)}`);
        ctx.state.auth = authContext;
        await next();
      } catch (err) {
        this.logger.error(`Error validating token: ${err}`);
        throw new AuthenticationException(ErrorCodes.UNAUTHORIZED.code, 'Invalid or expired token');
      }
    };
  }
}

export default AuthenticationMiddleware;