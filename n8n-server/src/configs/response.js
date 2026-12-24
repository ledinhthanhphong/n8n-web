import { messageGeneral } from "./messages.js";

// Failures are thrown as AppError and answered by the error middleware.
export class ApiResponse {
  static OK(res, data) {
    return res.status(200).json(data);
  }

  static Created(res, data) {
    return res.status(201).json(data);
  }

  static Error(res, statusCode, message = messageGeneral.SOMETHING_WRONG) {
    return res.status(statusCode).json({ success: false, message });
  }
}
