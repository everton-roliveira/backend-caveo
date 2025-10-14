import type Koa from 'koa';
import { plainToInstance } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { validationExceptionFactory } from '../../../core/error/factory/validation-exception.factory';

export function validateParams(ParamClass: any) {
  return async (ctx: Koa.Context, next: Koa.Next) => {
    const instance = plainToInstance(ParamClass, ctx.params || {}, { enableImplicitConversion: true });
    const errors: ValidationError[] = await validate(instance as object, { whitelist: true, forbidNonWhitelisted: false });

    if (errors.length > 0) {
      throw validationExceptionFactory(errors);
    }

    // sobrescreve os params com os valores sanitizados
    Object.assign(ctx.params, instance as any);
    await next();
  };
}
