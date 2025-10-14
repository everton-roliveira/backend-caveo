import type Koa from 'koa';
import { plainToInstance } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { validationExceptionFactory } from '../../../core/error/factory/validation-exception.factory';

export class ValidateRequestMiddleware {
  constructor(private options?: { enableImplicitConversion?: boolean }) {}

  body(DTOClass: any): Koa.Middleware {
    return async (ctx: Koa.Context, next: Koa.Next) => {
      const instance = plainToInstance(DTOClass, ctx.request.body || {}, { enableImplicitConversion: this.options?.enableImplicitConversion ?? true });
      const errors: ValidationError[] = await validate(instance as object, { whitelist: true, forbidNonWhitelisted: false });
      if (errors.length > 0) throw validationExceptionFactory(errors);
      ctx.state.dto = instance;
      await next();
    };
  }

  params(ParamClass: any): Koa.Middleware {
    return async (ctx: Koa.Context, next: Koa.Next) => {
      const instance = plainToInstance(ParamClass, ctx.params || {}, { enableImplicitConversion: this.options?.enableImplicitConversion ?? true });
      const errors: ValidationError[] = await validate(instance as object, { whitelist: true, forbidNonWhitelisted: false });
      if (errors.length > 0) throw validationExceptionFactory(errors);
      Object.assign(ctx.params, instance as any);
      await next();
    };
  }
}

export default ValidateRequestMiddleware;
