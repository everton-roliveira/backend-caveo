import { ErrorDetail } from "./error-detail.model";


export class DomainError {
  constructor(
    public readonly errorCode: string,
    public readonly message: string,
    public readonly details: ErrorDetail[] = [],
  ) {}
}