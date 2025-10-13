import { ValidationError } from 'class-validator';
import 'reflect-metadata';
import { ErrorCodes } from '../enum/error-code.enum';
import { UnprocessableEntityException } from '../exception/unprocessable-entity.exception';
import { ErrorDetail } from '../model/error-detail.model';

function collectDetails(errors: ValidationError[], parentPath = ''): ErrorDetail[] {
  return errors.flatMap(error => {
    const path = parentPath ? `${parentPath}.${error.property}` : error.property;
    const constraints = error.constraints || {};

    const fromConstraints: ErrorDetail[] = Object.keys(constraints).map(constraintKey => {
      // tenta ler metadados personalizados definidos pelo decorator ValidationTips
      let tip = constraintKey;
      try {
        const target = error.target as any;
        if (target && target.constructor) {
          const meta = Reflect.getMetadata('validation:tips', target.constructor, error.property) as Record<string, string> | undefined;
          if (meta && meta[constraintKey]) {
            tip = meta[constraintKey];
          }
        }
      } catch (e) {
        // ignore
      }

      return new ErrorDetail(path, error.value, constraints[constraintKey] ?? '', tip);
    });

    const fromChildren: ErrorDetail[] = (error.children && error.children.length)
      ? collectDetails(error.children, path)
      : [];

    // Se houver mensagens de constraint, preferi-las; caso contrário, retornar os detalhes dos filhos
    return fromConstraints.length ? fromConstraints : fromChildren;
  });
}

export function validationExceptionFactory(errors: ValidationError | ValidationError[]): UnprocessableEntityException {
  const arr = Array.isArray(errors) ? errors : [errors];
  const details: ErrorDetail[] = collectDetails(arr, '');

  return new UnprocessableEntityException(
    ErrorCodes.INVALID_INPUT.code,
    ErrorCodes.INVALID_INPUT.message,
    details,
  );
}