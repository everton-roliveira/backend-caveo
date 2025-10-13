import { BaseDomainException } from './base-domain.exception';

export class InternalServerErrorException extends BaseDomainException {
  constructor(errorCode: string, message: string) {
    super(errorCode, message);
  }
}
