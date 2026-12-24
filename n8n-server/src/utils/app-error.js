// Expected failure whose status and message are safe to send to the client.
export class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
  }

  static notFound(message) {
    return new AppError(404, message);
  }

  static conflict(message) {
    return new AppError(409, message);
  }

  static badRequest(message) {
    return new AppError(400, message);
  }
}
