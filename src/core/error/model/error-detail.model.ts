export class ErrorDetail {
  constructor(
    public readonly field: string,
    public readonly value: any,
    public readonly message: string,
    public readonly tip?: string,
  ) {}
}