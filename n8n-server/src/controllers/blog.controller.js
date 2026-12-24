import { BLOG_STATUS, USER_ROLE } from "../configs/enum.js";
import { BLOG_MESSAGES } from "../configs/messages.js";
import { ApiResponse } from "../configs/response.js";
import { blogService } from "../service/blog.service.js";

// Express 5 forwards rejected promises to the global error handler.
export const blogController = {
  async create(req, res) {
    const data = await blogService.create(req.validatedBody, req.file);

    return ApiResponse.Created(res, { message: BLOG_MESSAGES.CREATE_SUCCESS, data });
  },

  async getAll(req, res) {
    const query = req.validatedQuery;

    // Drafts and their counts are only visible to admins.
    const data =
      req.user?.role === USER_ROLE.ADMIN
        ? await blogService.getAllWithCounts(query)
        : await blogService.getAll({ ...query, status: BLOG_STATUS.PUBLISHED });

    return ApiResponse.OK(res, { message: BLOG_MESSAGES.GET_ALL_SUCCESS, data });
  },

  async getById(req, res) {
    const data = await blogService.getById(req.params.id);

    return ApiResponse.OK(res, { message: BLOG_MESSAGES.GET_SUCCESS, data });
  },

  async getBySlug(req, res) {
    const data = await blogService.viewPublishedBySlug(req.params.slug);

    return ApiResponse.OK(res, { message: BLOG_MESSAGES.GET_SUCCESS, data });
  },

  async update(req, res) {
    const data = await blogService.update(req.params.id, req.validatedBody, req.file);

    return ApiResponse.OK(res, { message: BLOG_MESSAGES.UPDATE_SUCCESS, data });
  },

  async remove(req, res) {
    const data = await blogService.remove(req.params.id);

    return ApiResponse.OK(res, { message: BLOG_MESSAGES.DELETE_SUCCESS, data });
  },
};
