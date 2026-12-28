import { z } from "zod";

import { ARTICLE_BADGES, ARTICLE_STATUS } from "../configs/enum.js";
import { messageInvalid, messageRequired } from "../configs/messages.js";
import {
  booleanField,
  optionalUrl,
  paginationFields,
  requiredText,
  searchField,
  tagsField,
} from "./base.request.js";

// Descriptions are plain text; only real tags are removed, so "a < b" is kept.
const description = requiredText("Description")
  .transform((value) =>
    value
      .replace(/<\/?[a-z][^>]*>/gi, "")
      .replace(/&nbsp;/g, " ")
      .trim(),
  )
  .pipe(z.string().min(1, messageRequired("Description")));

const status = z.enum(Object.values(ARTICLE_STATUS), messageInvalid("Status"));

const amount = (label) =>
  z.coerce.number(messageInvalid(label)).min(0, `${label} must be greater than or equal to 0`);

// Defaults live in the model: a default here would overwrite saved values on update.
export const createArticleRequest = z.object({
  title: requiredText("Title"),
  slug: requiredText("Slug"),
  description,
  price: amount("Price"),
  discount: amount("Discount").max(100, "Discount must be less than or equal to 100").optional(),
  status: status.optional(),
  category: z.string().trim().optional(),
  badge: z.enum(ARTICLE_BADGES, messageInvalid("Badge")).optional(),
  featured: booleanField.optional(),
  sales_count: amount("Sales count").optional(),
  node_count: amount("Node count").optional(),
  integrations: tagsField.optional(),
  requirements: z.string().trim().max(2000, "Requirements must not exceed 2000 characters").optional(),
  image: optionalUrl("Image"),
  workflow: optionalUrl("Workflow"),
});

export const updateArticleRequest = createArticleRequest.partial();

export const listArticleRequest = z.object({
  ...paginationFields,
  search: searchField,
  status: status.optional(),
});

export const generateSlugRequest = z.object({ title: requiredText("Title") });

export const createCategoryRequest = z.object({ name: requiredText("Category name") });
