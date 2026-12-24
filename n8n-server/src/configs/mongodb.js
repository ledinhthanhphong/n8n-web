import mongoose from "mongoose";

import { CONSTANTS } from "./constants.js";
import { logger } from "./logger.js";

const OPTIONS = {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  maxPoolSize: 10,
  minPoolSize: 5,
  maxIdleTimeMS: 30000,
  bufferCommands: false,
};

mongoose.set("strictQuery", true);

// The driver reconnects by itself once the first connection has succeeded.
mongoose.connection
  .on("connected", () => logger.info("MongoDB connected"))
  .on("disconnected", () => logger.warn("MongoDB disconnected"))
  .on("error", (error) => logger.error("MongoDB error:", error));

export const connectDatabase = async () => {
  if (!CONSTANTS.MONGO_URI) throw new Error("MONGO_URI is required");

  await mongoose.connect(CONSTANTS.MONGO_URI, OPTIONS);
};

export const disconnectDatabase = () => mongoose.disconnect();
