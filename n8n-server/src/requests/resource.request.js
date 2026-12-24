import { z } from "zod";

import { RESOURCE_SORTS, RESOURCE_STATUS, RESOURCE_TYPES } from "../configs/enum.js";
import { messageInvalid } from "../configs/messages.js";
import { optionalUrl, parseJson, requiredText, SLUG_PATTERN } from "./base.request.js";

const MAX_TAGS = 10;
const MAX_PAGE_SIZE = 100;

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
