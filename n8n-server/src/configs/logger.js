import winston from "winston";

import { CONSTANTS } from "./constants.js";

const { colorize, combine, errors, json, printf, timestamp } = winston.format;

const MAX_LOG_FILES = { maxsize: 50 * 1024 * 1024, maxFiles: 5 };

const readableFormat = combine(
  colorize(),
  printf(({ level, message, stack }) => `${level}: ${stack ?? message}`),
);

export const logger = winston.createLogger({
  level: CONSTANTS.LOG_LEVEL,
  format: combine(timestamp(), errors({ stack: true }), json()),
  defaultMeta: { service: "api" },
  transports: [
    new winston.transports.File({ filename: "logs/error.log", level: "error", ...MAX_LOG_FILES }),
    new winston.transports.File({ filename: "logs/combined.log", ...MAX_LOG_FILES }),
    // Production keeps JSON on the console so that `docker logs` stays parseable.
    new winston.transports.Console(CONSTANTS.IS_PRODUCTION ? {} : { format: readableFormat }),
  ],
});
