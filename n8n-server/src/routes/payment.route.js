import express from "express";

import { paymentController } from "../controllers/payment.controller.js";
import { sepaySignatureRequired } from "../middlewares/sepay.middleware.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { sepayWebhookRequest } from "../requests/payment.request.js";

const router = express.Router();

router.post(
  "/sepay",
  sepaySignatureRequired,
  validateRequest(sepayWebhookRequest),
  paymentController.sepayWebhook,
);

export default router;
