import cors from "cors";
import express from "express";
import helmet from "helmet";

import { CONSTANTS } from "./src/configs/constants.js";
import { logger } from "./src/configs/logger.js";
import { messageGeneral } from "./src/configs/messages.js";
import { ApiResponse } from "./src/configs/response.js";
import { errorHandler, notFoundHandler } from "./src/middlewares/error.middleware.js";
import router from "./src/routes/index.js";
import { AppError } from "./src/utils/app-error.js";

const app = express();

// Nginx sits in front of the API in production.
if (CONSTANTS.IS_PRODUCTION) app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    // Requests without an origin come from tools and servers, not browsers.
    origin(origin, callback) {
      if (!origin || CONSTANTS.ALLOWED_ORIGINS.includes(origin)) return callback(null, true);

      logger.warn(`CORS blocked origin: ${origin}`);
      callback(AppError.forbidden(messageGeneral.ORIGIN_NOT_ALLOWED));
    },
    credentials: true,
  }),
);
app.use(
  express.json({
    limit: CONSTANTS.MAX_REQUEST_SIZE,
    // Webhook signatures cover the exact bytes that were sent.
    verify: (req, _res, buffer) => {
      req.rawBody = buffer;
    },
  }),
);
app.use(express.urlencoded({ extended: true, limit: CONSTANTS.MAX_REQUEST_SIZE }));

app.get("/api/v1/health", (_req, res) =>
  ApiResponse.OK(res, {
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  }),
);
app.use("/api/v1", router);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
