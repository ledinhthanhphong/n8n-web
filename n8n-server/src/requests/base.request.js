import { isValidObjectId } from "mongoose";
import { z } from "zod";

import { messageInvalid, messageRequired } from "../configs/messages.js";

const MAX_TAGS = 10;
const MAX_PAGE_SIZE = 100;

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const isHttpUrl = (value) => /^https?:\/\//i.test(value) && URL.canParse(value);

export const requiredText = (label) =>
  z.string({ error: messageRequired(label) }).trim().min(1, messageRequired(label));

export const optionalUrl = (label) =>
  z
    .string()
    .trim()
    .refine((value) => !value || isHttpUrl(value), messageInvalid(label))
    .optional();

export const emailField = requiredText("Email").pipe(z.email(messageInvalid("Email")));

export const objectIdField = (label) =>
  z.string({ error: messageRequired(label) }).refine(isValidObjectId, messageInvalid(label));

// multipart/form-data sends every field as a string.
const parseJson = (value) => {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

export const booleanField = z.preprocess(parseJson, z.boolean());

export const tagsField = z.preprocess(
  parseJson,
  z.array(z.string().trim().min(1)).max(MAX_TAGS, `Maximum ${MAX_TAGS} tags allowed`),
);

export const paginationFields = {
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(10),
};

export const searchField = z.string().trim().max(100).optional();
