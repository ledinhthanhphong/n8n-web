import express from "express";

import { resourceController } from "../controllers/resource.controller.js";
import { adminTokenRequired, optionalAuth } from "../middlewares/auth.middleware.js";
import { uploadSingleImage } from "../middlewares/upload.middleware.js";
import { validateQuery, validateRequest } from "../middlewares/validate.middleware.js";
import {
  createResourceRequest,
  listResourceRequest,
  updateResourceRequest,
} from "../requests/resource.request.js";

const router = express.Router();

/* Public */
router.get("/", optionalAuth, validateQuery(listResourceRequest), resourceController.getAll);
router.get("/stats", resourceController.getStats);
router.get("/slug/:slug", resourceController.getBySlug);

/* Admin */
router.use(adminTokenRequired);

router.get("/:id", resourceController.getById);
router.post(
  "/",
  uploadSingleImage("thumbnail"),
  validateRequest(createResourceRequest),
  resourceController.create,
);
router.put(
  "/:id",
  uploadSingleImage("thumbnail"),
  validateRequest(updateResourceRequest),
  resourceController.update,
);
router.delete("/:id", resourceController.remove);

export default router;
