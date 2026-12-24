import { SUBSCRIBE_MESSAGES } from "../configs/messages.js";
import { ApiResponse } from "../configs/response.js";
import { mailService } from "../service/mail.service.js";

export const subscribeController = {
  async create(req, res) {
    await mailService.sendSubscriber(req.validatedBody.email);

    return ApiResponse.OK(res, { success: true, message: SUBSCRIBE_MESSAGES.SUBSCRIBE_SUCCESS });
  },
};
