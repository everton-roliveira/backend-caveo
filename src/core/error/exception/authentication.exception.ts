import { BaseDomainException } from './base-domain.exception';

export class AuthenticationException extends BaseDomainException {
  constructor(errorCode: string, message: string) {
    super(errorCode, message);
  }
}
