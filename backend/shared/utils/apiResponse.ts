export class ApiResponse<T> {
  constructor(
    public success: boolean,
    public data?: T,
    public error?: string
  ) {}

  static sucess<T>(data: T) {
    return new ApiResponse<T>(true, data);
  }

  static error<T>(message: string) {
    return new ApiResponse<T>(false, undefined, message);
  }
}
  