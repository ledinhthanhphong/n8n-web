import { z } from "zod";

import { RESOURCE_SORTS, RESOURCE_STATUS, RESOURCE_TYPES } from "../configs/enum.js";
import { messageInvalid } from "../configs/messages.js";
import {
  booleanField,
  optionalUrl,
  paginationFields,
  requiredText,
  searchField,
  SLUG_PATTERN,
  tagsField,
} from "./base.request.js";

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
  tags: tagsField.optional(),
  is_featured: booleanField.optional(),
});

export const updateResourceRequest = createResourceRequest.partial();

export const listResourceRequest = z.object({
  ...paginationFields,
  sort: z.enum(Object.keys(RESOURCE_SORTS), messageInvalid("Sort")).default("newest"),
  keyword: searchField,
  type: type.optional(),
  status: status.optional(),
  is_featured: booleanField.optional(),
});
