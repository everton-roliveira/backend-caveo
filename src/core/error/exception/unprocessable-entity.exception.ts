import { ErrorDetail } from "../model/error-detail.model";
import { BaseDetailedException } from "./base-detail.exception";


export class UnprocessableEntityException extends BaseDetailedException {
  constructor(errorCode: string, message: string, details: ErrorDetail[] = []) {
    super(errorCode, message, details);
  }
}
