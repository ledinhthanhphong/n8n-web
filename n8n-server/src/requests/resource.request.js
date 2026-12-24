import { z } from "zod";

import { RESOURCE_SORTS, RESOURCE_STATUS, RESOURCE_TYPES } from "../configs/enum.js";
import { messageInvalid, messageRequired } from "../configs/messages.js";

const MAX_TAGS = 10;
const MAX_PAGE_SIZE = 100;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const isHttpUrl = (value) => /^https?:\/\//i.test(value) && URL.canParse(value);

const requiredText = (label) =>
  z.string({ error: messageRequired(label) }).trim().min(1, messageRequired(label));

const optionalUrl = (label) =>
  z
    .string()
    .trim()
    .refine((value) => !value || isHttpUrl(value), messageInvalid(label))
    .optional();

// multipart/form-data sends every field as a string.
const parseJson = (value) => {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

const type = z.enum(Object.values(RESOURCE_TYPES), messageInvalid("Resource type"));
const status = z.enum(Object.values(RESOURCE_STATUS), messageInvalid("Status"));

export const createResourceRequest = z.object({
  title: requiredText("Title"),
  slug: requiredText("Slug").regex(SLUG_PATTERN, messageInvalid("Slug")),
  description: z.string().trim().optional(),
  content: z.string().trim().optional(),
  type,
  status,
  thumbnail: optionalUrl("Thumbnail URL"),
  download_url: optionalUrl("Download URL"),
  external_url: optionalUrl("External URL"),
  tags: z
    .preprocess(
      parseJson,
      z.array(z.string().trim().min(1)).max(MAX_TAGS, `Maximum ${MAX_TAGS} tags allowed`),
    )
    .optional(),
  is_featured: z.preprocess(parseJson, z.boolean()).optional(),
});

export const updateResourceRequest = createResourceRequest.partial();

export const listResourceRequest = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(10),
  sort: z.enum(Object.keys(RESOURCE_SORTS), messageInvalid("Sort")).default("newest"),
  keyword: z.string().trim().max(100).optional(),
  type: type.optional(),
  status: status.optional(),
  is_featured: z.preprocess(parseJson, z.boolean()).optional(),
});
