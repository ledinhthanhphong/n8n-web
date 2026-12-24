import multer from "multer";

import { messageInvalid } from "../configs/messages.js";
import { AppError } from "../utils/app-error.js";

const IMAGE_MIME_TYPES = ["image/png", "image/jpeg", "image/webp"];

const options = {
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
};

const upload = multer(options);

const imageUpload = multer({
  ...options,
  fileFilter: (_req, file, callback) => {
    if (IMAGE_MIME_TYPES.includes(file.mimetype)) return callback(null, true);
    callback(AppError.badRequest(messageInvalid("Image type")));
  },
});

// Requests that are not multipart/form-data pass through untouched.
export const uploadSingleImage = (field) => imageUpload.single(field);

export const uploadArticleFiles = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "workflow", maxCount: 1 },
]);
