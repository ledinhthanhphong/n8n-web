import express from "express";

import { orderController } from "../controllers/order.controller.js";
import { adminTokenRequired, optionalAuth } from "../middlewares/auth.middleware.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { createOrderRequest } from "../requests/order.request.js";

const router = express.Router();

/* Public */
router.post("/", optionalAuth, validateRequest(createOrderRequest), orderController.create);
router.get("/:id", orderController.getById);

/* Admin */
router.patch("/:id/paid", adminTokenRequired, orderController.markPaid);

export default router;
