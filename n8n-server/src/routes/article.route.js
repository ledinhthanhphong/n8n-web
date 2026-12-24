import express from "express";

import { articleController } from "../controllers/article.controller.js";
import { adminTokenRequired, optionalAuth } from "../middlewares/auth.middleware.js";
import { uploadArticleFiles } from "../middlewares/upload.middleware.js";
import { validateQuery, validateRequest } from "../middlewares/validate.middleware.js";
import {
  createArticleRequest,
  createCategoryRequest,
  generateSlugRequest,
  listArticleRequest,
  updateArticleRequest,
} from "../requests/article.request.js";

const router = express.Router();

/* Public */
router.get("/", optionalAuth, validateQuery(listArticleRequest), articleController.getAll);
router.get("/categories", articleController.getCategories);
router.get("/slug/:slug", articleController.getBySlug);

/* Admin */
router.use(adminTokenRequired);

router.post("/generate-slug", validateRequest(generateSlugRequest), articleController.generateSlug);
router.post("/categories", validateRequest(createCategoryRequest), articleController.createCategory);

router.get("/:id", articleController.getById);
router.post("/", uploadArticleFiles, validateRequest(createArticleRequest), articleController.create);
router.put("/:id", uploadArticleFiles, validateRequest(updateArticleRequest), articleController.update);
router.delete("/:id", articleController.remove);

export default router;
