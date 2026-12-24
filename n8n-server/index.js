import { once } from "node:events";
import { createServer } from "node:http";

import app from "./app.js";
import { CONSTANTS } from "./src/configs/constants.js";
import { logger } from "./src/configs/logger.js";
import { connectDatabase, disconnectDatabase } from "./src/configs/mongodb.js";
import { userService } from "./src/service/user.service.js";

const REQUEST_TIMEOUT_MS = 30_000;
const SHUTDOWN_TIMEOUT_MS = 10_000;

const server = createServer(app);
server.timeout = REQUEST_TIMEOUT_MS;

const start = async () => {
  await connectDatabase();
  await userService.ensureAdminExists();

  server.listen(CONSTANTS.PORT, "0.0.0.0");
  await once(server, "listening");
  logger.info(`Server listening on port ${CONSTANTS.PORT} (${CONSTANTS.NODE_ENV})`);
};

let shuttingDown = false;

const shutdown = async (reason, exitCode = 0) => {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info(`Shutting down: ${reason}`);

  // Open requests must not keep the process alive forever.
  setTimeout(() => process.exit(1), SHUTDOWN_TIMEOUT_MS).unref();

  try {
    if (server.listening) await new Promise((resolve) => server.close(resolve));
    await disconnectDatabase();
  } catch (error) {
    logger.error("Shutdown failed:", error);
    exitCode = 1;
  }

  process.exit(exitCode);
};

const crash = (reason) => (error) => {
  logger.error(`${reason}:`, error);
  shutdown(reason, 1);
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("uncaughtException", crash("Uncaught exception"));
process.on("unhandledRejection", crash("Unhandled rejection"));

start().catch(crash("Startup failed"));
