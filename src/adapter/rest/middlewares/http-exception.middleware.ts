import { Context, Next } from 'koa';
import { consoleLogger } from '../../logger/console-logger.adapter';
import { BaseDetailedException } from '../../../core/error/exception/base-detail.exception';
import { BaseDomainException } from '../../../core/error/exception/base-domain.exception';
import { NotFoundException } from '../../../core/error/exception/not-found.exception';
import { UnprocessableEntityException } from '../../../core/error/exception/unprocessable-entity.exception';
import { InternalServerErrorException } from '../../../core/error/exception/internal-server-error.exception';
import { ForbiddenException } from '../../../core/error/exception/forbidden.exception';
import { AuthenticationException } from '../../../core/error/exception/authentication.exception';

// Classe middleware Koa para capturar exceções e transformar em resposta HTTP padrão
export class HttpExceptionMiddleware {
  middleware(): (ctx: Context, next: Next) => Promise<void> {
    return async (ctx: Context, next: Next) => {
      try {
        await next();
      } catch (err: any) {
        const timestamp = new Date().toISOString();
        const path = ctx.request.url;

        // Erro do domínio com detalhes
        if (err instanceof BaseDetailedException) {
          consoleLogger.error(`Domain error: ${err.errorCode}`, err.stack);
          ctx.status = this.getStatus(err);
          ctx.body = {
            errorCode: err.errorCode,
            message: err.message,
            details: err.details,
            timestamp,
            path,
          };
          return;
        }

        // Erro do domínio sem detalhes
        if (err instanceof BaseDomainException) {
          consoleLogger.error(`Domain error: ${err.errorCode}`, err.stack);
          ctx.status = this.getStatus(err);
          ctx.body = {
            errorCode: err.errorCode,
            message: err.message,
            timestamp,
            path,
          };
          return;
        }

        // Erro inesperado
        consoleLogger.error('Unexpected error', err?.stack ?? String(err));
        ctx.status = 500;
        ctx.body = {
          errorCode: 'INTERNAL_ERROR',
          message: 'Unexpected internal server error',
          timestamp,
          path,
        };
      }
    };
  }

  private getStatus(error: BaseDomainException): number {
    if (error instanceof AuthenticationException) return 401;
    if (error instanceof ForbiddenException) return 403;
    if (error instanceof NotFoundException) return 404;
    if (error instanceof UnprocessableEntityException) return 422;
    if (error instanceof InternalServerErrorException) return 500;
    // adicionar outros mapeamentos de erro...
    return 400;
  }
}

export default HttpExceptionMiddleware;
