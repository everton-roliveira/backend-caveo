export class SuccessResponse<T> {
  success: boolean;
  data: T;
  message: string;

  constructor(data: T, message: string = 'Operation completed successfully') {
    this.success = true;
    this.data = data;
    this.message = message;
  }

  static create<T>(data: T, message?: string): SuccessResponse<T> {
    return new SuccessResponse<T>(data, message);
  }
}