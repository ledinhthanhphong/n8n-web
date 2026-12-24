import { ARTICLE_STATUS, USER_ROLE } from "../configs/enum.js";
import { ApiResponse } from "../configs/response.js";
import { articleService } from "../service/article.service.js";

// Express 5 forwards rejected promises to the global error handler.
export const articleController = {
  async create(req, res) {
    const article = await articleService.create(req.validatedBody, req.files, req.user.id);

    return ApiResponse.Created(res, article);
  },

  async getAll(req, res) {
    const query = req.validatedQuery;

    // Drafts and their counts are only visible to admins.
    const data =
      req.user?.role === USER_ROLE.ADMIN
        ? await articleService.getAllWithCounts(query)
        : await articleService.getAll({ ...query, status: ARTICLE_STATUS.PUBLISHED });

    return ApiResponse.OK(res, { success: true, ...data });
  },

  async getById(req, res) {
    const data = await articleService.getById(req.params.id);

    return ApiResponse.OK(res, { success: true, data });
  },

  async getBySlug(req, res) {
    const data = await articleService.getPublishedBySlug(req.params.slug);

    return ApiResponse.OK(res, { success: true, data });
  },

  async update(req, res) {
    const { params, validatedBody, files, user } = req;
    const article = await articleService.update(params.id, validatedBody, files, user.id);

    return ApiResponse.OK(res, article);
  },

  async remove(req, res) {
    await articleService.remove(req.params.id);

    return ApiResponse.OK(res, { success: true });
  },

  async generateSlug(req, res) {
    const slug = await articleService.generateSlug(req.validatedBody.title);

    return ApiResponse.OK(res, { slug });
  },

  async getCategories(_req, res) {
    const categories = await articleService.getCategories();

    return ApiResponse.OK(res, { success: true, categories });
  },

  async createCategory(req, res) {
    const category = await articleService.createCategory(req.validatedBody.name, req.user.id);

    return ApiResponse.Created(res, { success: true, category });
  },
};
