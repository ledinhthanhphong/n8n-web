import express from "express";

import { blogController } from "../controllers/blog.controller.js";
import { adminTokenRequired, optionalAuth } from "../middlewares/auth.middleware.js";
import { uploadSingleImage } from "../middlewares/upload.middleware.js";
import { validateQuery, validateRequest } from "../middlewares/validate.middleware.js";
import { createBlogRequest, listBlogRequest, updateBlogRequest } from "../requests/blog.request.js";

const router = express.Router();

/* Public */
router.get("/", optionalAuth, validateQuery(listBlogRequest), blogController.getAll);
router.get("/slug/:slug", blogController.getBySlug);

/* Admin */
router.use(adminTokenRequired);

router.get("/:id", blogController.getById);
router.post("/", uploadSingleImage("thumbnail"), validateRequest(createBlogRequest), blogController.create);
router.put("/:id", uploadSingleImage("thumbnail"), validateRequest(updateBlogRequest), blogController.update);
router.delete("/:id", blogController.remove);

export default router;
