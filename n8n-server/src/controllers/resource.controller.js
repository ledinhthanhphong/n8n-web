import { RESOURCE_STATUS, USER_ROLE } from "../configs/enum.js";
import { RESOURCE_MESSAGES } from "../configs/messages.js";
import { ApiResponse } from "../configs/response.js";
import { resourceService } from "../service/resource.service.js";

// Express 5 forwards rejected promises to the global error handler.
export const resourceController = {
  async create(req, res) {
    const data = await resourceService.create(req.validatedBody, req.file);

    return ApiResponse.Created(res, { message: RESOURCE_MESSAGES.CREATE_SUCCESS, data });
  },

  async getAll(req, res) {
    const query = req.validatedQuery;

    // Drafts and their counts are only visible to admins.
    const data =
      req.user?.role === USER_ROLE.ADMIN
        ? await resourceService.getAllWithCounts(query)
        : await resourceService.getAll({ ...query, status: RESOURCE_STATUS.PUBLISHED });

    return ApiResponse.OK(res, { message: RESOURCE_MESSAGES.GET_LIST_SUCCESS, data });
  },

  async getStats(_req, res) {
    const data = await resourceService.getPublishedStats();

    return ApiResponse.OK(res, { message: RESOURCE_MESSAGES.GET_STATS_SUCCESS, data });
  },

  async getById(req, res) {
    const data = await resourceService.getById(req.params.id);

    return ApiResponse.OK(res, { message: RESOURCE_MESSAGES.GET_SUCCESS, data });
  },

  async getBySlug(req, res) {
    const data = await resourceService.viewPublishedBySlug(req.params.slug);

    return ApiResponse.OK(res, { message: RESOURCE_MESSAGES.GET_SUCCESS, data });
  },

  async update(req, res) {
    const data = await resourceService.update(req.params.id, req.validatedBody, req.file);

    return ApiResponse.OK(res, { message: RESOURCE_MESSAGES.UPDATE_SUCCESS, data });
  },

  async remove(req, res) {
    const data = await resourceService.remove(req.params.id);

    return ApiResponse.OK(res, { message: RESOURCE_MESSAGES.DELETE_SUCCESS, data });
  },
};
