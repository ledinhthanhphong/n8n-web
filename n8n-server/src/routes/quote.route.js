import express from "express";

import { quoteController } from "../controllers/quote.controller.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { quoteRequest } from "../requests/quote.request.js";

const router = express.Router();

router.post("/", validateRequest(quoteRequest), quoteController.create);

export default router;
