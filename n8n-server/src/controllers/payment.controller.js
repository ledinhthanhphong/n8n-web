import { ApiResponse } from "../configs/response.js";
import { orderService } from "../service/order.service.js";

export const paymentController = {
  async sepayWebhook(req, res) {
    await orderService.payByTransfer(req.validatedBody);

    // SePay counts a delivery as successful only with this exact body.
    return ApiResponse.OK(res, { success: true });
  },
};
