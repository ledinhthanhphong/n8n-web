import Article from "../models/article.model.js";
import Category from "../models/category.model.js";
import { applySearch } from "../utils/query.util.js";

export const isSlugTaken = async (slug) => {
  return Boolean(await Article.exists({ slug }));
};

export const createArticle = async (data, userId) => {
  return await Article.create({
    ...data,
    created_by: userId,
    updated_by: userId,
  });
};

export const updateArticle = async (id, data, userId) => {
  return await Article.findByIdAndUpdate(
    id,
    { ...data, updated_by: userId },
    { returnDocument: "after" },
  );
};

export const deleteArticle = async (id) => {
  return await Article.findByIdAndDelete(id);
};

export const getArticleById = async (id) => {
  return await Article.findById(id);
};

export const getArticleBySlug = async (slug) => {
  return await Article.findOne({ slug, status: "published" });
};

export const getArticles = async (query) => {
  const { page = 1, limit = 10, search = "", status } = query;

  const searchFilter = applySearch({}, String(search), ["title"]);
  const filter = status ? { ...searchFilter, status: String(status) } : searchFilter;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);

  const [posts, total, all, published] = await Promise.all([
    Article.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Article.countDocuments(filter),
    Article.countDocuments(searchFilter),
    Article.countDocuments({ ...searchFilter, status: "published" }),
  ]);

  return { posts, total, counts: { all, published, draft: all - published } };
};

export const getCategories = async () => {
  return await Article.distinct("category");
};

export const createCategory = async (name, userId) => {
  // ensure normalized name
  const trimmed = String(name || "").trim();
  if (!trimmed) return null;

  const existing = await Category.findOne({ name: trimmed });
  if (existing) return existing;

  return await Category.create({ name: trimmed, created_by: userId });
};