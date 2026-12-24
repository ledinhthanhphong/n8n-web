import { z } from "zod";

import { BLOG_STATUS, BLOG_TYPES } from "../configs/enum.js";
import { messageInvalid } from "../configs/messages.js";
import { isHttpUrl, parseJson, requiredText, SLUG_PATTERN } from "./base.request.js";

const MAX_TAGS = 10;
const MAX_PAGE_SIZE = 100;

// Older posts store the image itself as a data URL.
const EMBEDDED_IMAGE = /^data:image\/(png|jpg|jpeg|webp);base64,/;

const type = z.enum(Object.values(BLOG_TYPES), messageInvalid("Blog type"));
const status = z.enum(Object.values(BLOG_STATUS), messageInvalid("Status"));

export const createBlogRequest = z.object({
  title: requiredText("Title"),
  slug: requiredText("Slug").regex(SLUG_PATTERN, messageInvalid("Slug")),
  excerpt: z.string().trim().optional(),
  content: z.string().trim().optional(),
  type,
  status,
  thumbnail: z
    .string()
    .trim()
    .refine(
      (value) => !value || isHttpUrl(value) || EMBEDDED_IMAGE.test(value),
      messageInvalid("Thumbnail"),
    )
    .optional(),
  tags: z
    .preprocess(
      parseJson,
      z.array(z.string().trim().min(1)).max(MAX_TAGS, `Maximum ${MAX_TAGS} tags allowed`),
    )
    .optional(),
  seo_title: z.string().trim().optional(),
  seo_description: z.string().trim().optional(),
  is_featured: z.preprocess(parseJson, z.boolean()).optional(),
  published_at: z.string().optional(),
});

export const updateBlogRequest = createBlogRequest.partial();

export const listBlogRequest = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(10),
  keyword: z.string().trim().max(100).optional(),
  type: type.optional(),
  status: status.optional(),
  is_featured: z.preprocess(parseJson, z.boolean()).optional(),
});
