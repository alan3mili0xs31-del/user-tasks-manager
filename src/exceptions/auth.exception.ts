import AppException from "./app.exception.js";

export default class UnauthorizedException extends AppException {
  constructor(
    message: string,
    statusCode: number
  ) {
    super(message, statusCode);
  }
}
