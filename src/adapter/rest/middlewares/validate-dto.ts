import type Koa from 'koa';
import { plainToInstance } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { validationExceptionFactory } from '../../../core/error/factory/validation-exception.factory';

export function validateDto(DTOClass: any) {
  return async (ctx: Koa.Context, next: Koa.Next) => {
    const instance = plainToInstance(DTOClass, ctx.request.body, { enableImplicitConversion: true });
    const errors: ValidationError[] = await validate(instance as object, { whitelist: true, forbidNonWhitelisted: false });

    if (errors.length > 0) {
      // Lança uma exceção UnprocessableEntityException produzida pela factory
      throw validationExceptionFactory(errors);
    }

    ctx.state.dto = instance;
    await next();
  };
}
