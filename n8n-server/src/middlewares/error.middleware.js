import { CONSTANTS } from "../configs/constants.js";
import { logger } from "../configs/logger.js";
import { messageGeneral } from "../configs/messages.js";
import { ApiResponse } from "../configs/response.js";
import { AppError } from "../utils/app-error.js";

const DUPLICATE_KEY_CODE = 11000;

// Turns known library errors into client errors; anything else is unexpected.
const toClientError = (error) => {
  if (error instanceof AppError) return error;
  if (error.code === DUPLICATE_KEY_CODE) return AppError.conflict(messageGeneral.DUPLICATE_VALUE);

  switch (error.name) {
    case "CastError":
      return AppError.badRequest(messageGeneral.INVALID_ID);
    case "ValidationError":
    case "MulterError":
      return AppError.badRequest(error.message);
    default:
      // Body parser errors, such as malformed JSON or a body that is too large.
      return error.expose ? new AppError(error.statusCode, error.message) : null;
  }
};

export const notFoundHandler = (_req, _res, next) => {
  next(AppError.notFound(messageGeneral.ROUTE_NOT_FOUND));
};

// Express recognises an error handler by its four parameters.
export const errorHandler = (error, req, res, _next) => {
  const clientError = toClientError(error);
  if (clientError) return ApiResponse.Error(res, clientError.statusCode, clientError.message);

  logger.error(error.message, {
    stack: error.stack,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
  });

  return ApiResponse.Error(res, 500, CONSTANTS.IS_PRODUCTION ? undefined : error.message);
};
