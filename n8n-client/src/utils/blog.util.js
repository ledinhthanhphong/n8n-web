import { FileText } from "lucide-react";

import { BLOG_INITIAL_VALUES, BLOG_TYPES } from "../configs/constants";

const FALLBACK_TYPE = { label: "Article", icon: FileText, color: "#8b98ab" };
const WORDS_PER_MINUTE = 200;

export const getBlogType = (value) => BLOG_TYPES.find((type) => type.value === value) ?? FALLBACK_TYPE;

export const toBlogFormValues = (blog) =>
  Object.fromEntries(Object.entries(BLOG_INITIAL_VALUES).map(([key, fallback]) => [key, blog[key] ?? fallback]));

export const getBlogDate = (blog) => blog.published_at || blog.createdAt;

export const getReadingTime = (content) => {
  const words = content?.trim().split(/\s+/).length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

/** Tags of the given posts, without duplicates that only differ in case. */
export const getUniqueTags = (blogs, limit) => {
  const tags = new Map();
  blogs.flatMap((blog) => blog.tags ?? []).forEach((tag) => {
    const key = tag.toLowerCase();
    if (!tags.has(key)) tags.set(key, tag);
  });

  return [...tags.values()].slice(0, limit);
};
