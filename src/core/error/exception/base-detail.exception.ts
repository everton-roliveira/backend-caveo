import { ErrorDetail } from "../model/error-detail.model";
import { BaseDomainException } from "./base-domain.exception";


export abstract class BaseDetailedException extends BaseDomainException {
  constructor(
    errorCode: string,
    message: string,
    public readonly details: ErrorDetail[] = []
  ) {
    super(errorCode, message);
  }
}
