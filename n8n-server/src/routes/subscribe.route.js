import express from "express";

import { subscribeController } from "../controllers/subscribe.controller.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { subscribeRequest } from "../requests/subscribe.request.js";

const router = express.Router();

router.post("/", validateRequest(subscribeRequest), subscribeController.create);

export default router;
