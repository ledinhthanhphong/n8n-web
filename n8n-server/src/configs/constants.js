import { config as loadEnv } from "dotenv";

const { env } = process;
const NODE_ENV = env.NODE_ENV || "development";

loadEnv({ path: `.env.${NODE_ENV}`, quiet: true });

const DEFAULT_ORIGINS = "http://127.0.0.1:3000,http://localhost:3000";

// The only place that reads environment variables.
export const CONSTANTS = {
  /* COMMON */
  NODE_ENV,
  IS_PRODUCTION: NODE_ENV === "production",
  PORT: env.PORT || 5000,
  LOG_LEVEL: env.LOG_LEVEL || "info",
  MAX_REQUEST_SIZE: "10mb",
  ALLOWED_ORIGINS: (env.ALLOWED_ORIGINS || DEFAULT_ORIGINS).split(",").map((origin) => origin.trim()),
  /* DATABASE */
  MONGO_URI: env.MONGO_URI || env.MONGODB_URI,
  /* JWT */
  JWT_SECRET_KEY: env.JWT_SECRET_KEY,
  JWT_EXPIRES_SIGNIN: "30d",
  /* DEFAULT ADMIN */
  ADMIN_EMAIL: env.ADMIN_EMAIL || "admin@example.com",
  // Production has no default, because this file is public to anyone with the source.
  ADMIN_PASSWORD:
    env.ADMIN_PASSWORD || (NODE_ENV === "production" ? undefined : "admin@example.com"),
  /* OPENAI */
  OPENAI_API_KEY: env.OPENAI_API_KEY,
  OPENAI_MODEL: "gpt-4.1-mini",
  /* CLOUDINARY */
  CLOUD_NAME: env.CLOUD_NAME,
  CLOUD_API_KEY: env.CLOUD_API_KEY,
  CLOUD_API_SECRET: env.CLOUD_API_SECRET,
  /* EMAIL */
  EMAIL_USER: env.EMAIL_USER,
  EMAIL_PASS: env.EMAIL_PASS,
  EMAIL_RECEIVER: env.EMAIL_RECEIVER,
  /* PAYMENT */
  USD_TO_VND: 26000,
  BANK: {
    bankName: "BIDV",
    accountName: "Lê Đình Thanh Phong",
    // SePay detects transfers to a personal BIDV account only through its virtual account.
    accountNumber: env.BANK_ACCOUNT_NUMBER || "1320566390",
  },
  SEPAY_WEBHOOK_SECRET: env.SEPAY_WEBHOOK_SECRET,
};
