import { ApiResponse } from "../configs/response.js";
import { orderService } from "../service/order.service.js";

export const orderController = {
  async create(req, res) {
    const data = await orderService.create(req.validatedBody.articleId, req.user?.id);

    return ApiResponse.Created(res, { success: true, data });
  },

  async getById(req, res) {
    const data = await orderService.getById(req.params.id);

    return ApiResponse.OK(res, { success: true, data });
  },

  async markPaid(req, res) {
    const data = await orderService.markPaid(req.params.id);

    return ApiResponse.OK(res, { success: true, data });
  },
};
