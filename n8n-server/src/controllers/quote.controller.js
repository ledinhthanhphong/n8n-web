import { QUOTE_MESSAGES } from "../configs/messages.js";
import { ApiResponse } from "../configs/response.js";
import { quoteService } from "../service/quote.service.js";

export const quoteController = {
  async create(req, res) {
    const data = await quoteService.create(req.validatedBody);

    return ApiResponse.OK(res, { success: true, message: QUOTE_MESSAGES.CREATE_SUCCESS, data });
  },
};
