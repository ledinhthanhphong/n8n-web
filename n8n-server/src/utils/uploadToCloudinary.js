import { randomUUID } from "node:crypto";
import { parse } from "node:path";

import slugify from "slugify";

import cloudinary from "../configs/cloudinary.js";

const upload = (file, options) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (error, result) => (error ? reject(error) : resolve(result.secure_url)))
      .end(file.buffer);
  });

export const uploadImage = (file, folder) => upload(file, { folder });

// Files that share a name must not overwrite each other. Raw files keep only the
// extension that is part of their public ID.
const uniqueFileName = (originalName) => {
  const { name, ext } = parse(originalName);
  const base = slugify(name, { lower: true, strict: true }) || "file";

  return `${base}-${randomUUID()}${ext.toLowerCase()}`;
};

export const uploadRawFile = (file, folder) =>
  upload(file, {
    folder,
    resource_type: "raw",
    public_id: uniqueFileName(file.originalname),
  });
