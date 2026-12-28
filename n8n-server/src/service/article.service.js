import slugify from "slugify";

import { CONSTANTS } from "../configs/constants.js";
import {
  ARTICLE_SEARCH_FIELDS,
  ARTICLE_SORT,
  ARTICLE_STATUS,
  ORDER_PAYMENT_WINDOW_MS,
  ORDER_STATUS,
} from "../configs/enum.js";
import { logger } from "../configs/logger.js";
import {
  messageArticle,
  messageInvalid,
  messageNotFound,
  messageRequired,
} from "../configs/messages.js";
import { openai } from "../configs/openai.js";
import Article from "../models/article.model.js";
import Category from "../models/category.model.js";
import Order from "../models/order.model.js";
import { AppError } from "../utils/app-error.js";
import { getFinalPrice, withPricing } from "../utils/price.util.js";
import { applySearch, countByStatus } from "../utils/query.util.js";
import { uploadImage, uploadRawFile } from "../utils/uploadToCloudinary.js";

const IMAGE_FOLDER = "articles/images";
const WORKFLOW_FOLDER = "articles/workflows";

// The workflow file is the paid product; buyers get it through their order.
const PUBLIC_FIELDS = "-workflow";

const buildSlugPrompt = (title) => `
You are a world-class SEO copywriter and growth marketer.

Your task is to create a highly compelling, curiosity-driven URL slug
for selling automation workflows (focused on n8n).

Return ONLY the slug.

Title: "${title}"
`;

const ensureFound = (article) => {
  if (!article) throw AppError.notFound(messageNotFound("Article"));
  return article;
};

// Appends -1, -2, ... until no other article uses the slug.
const createUniqueSlug = async (text, excludedId) => {
  const base = slugify(text, { lower: true, strict: true });
  if (!base) throw AppError.badRequest(messageInvalid("Slug"));

  const isTaken = (slug) =>
    Article.exists(excludedId ? { slug, _id: { $ne: excludedId } } : { slug });

  let slug = base;
  for (let count = 1; await isTaken(slug); count++) slug = `${base}-${count}`;

  return slug;
};

// Uploaded files take precedence over URLs.
const withFiles = async (payload, { image: [image] = [], workflow: [workflow] = [] } = {}) => {
  const [imageUrl, workflowUrl] = await Promise.all([
    image && uploadImage(image, IMAGE_FOLDER),
    workflow && uploadRawFile(workflow, WORKFLOW_FOLDER),
  ]);

  return {
    ...payload,
    ...(imageUrl && { image: imageUrl }),
    ...(workflowUrl && { workflow: workflowUrl }),
  };
};

const suggestSlug = async (title) => {
  try {
    const { output_text } = await openai.responses.create({
      model: CONSTANTS.OPENAI_MODEL,
      input: buildSlugPrompt(title),
    });

    return output_text || title;
  } catch (error) {
    logger.warn(`AI slug failed, using the title instead: ${error.message}`);
    return title;
  }
};

// Buyers download the workflow through the article, so it has to outlive its orders.
const hasActiveOrders = (articleId) =>
  Order.exists({
    article: articleId,
    $or: [
      { status: ORDER_STATUS.PAID },
      {
        status: ORDER_STATUS.PENDING,
        createdAt: { $gte: new Date(Date.now() - ORDER_PAYMENT_WINDOW_MS) },
      },
    ],
  });

const findPage = async ({ page, limit, search, ...conditions }, fields) => {
  const filter = applySearch(conditions, search, ARTICLE_SEARCH_FIELDS);

  const [articles, total] = await Promise.all([
    Article.find(filter)
      .select(fields)
      .sort(ARTICLE_SORT)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Article.countDocuments(filter),
  ]);

  return { posts: articles.map(withPricing), total };
};

export const articleService = {
  async create(payload, files, userId) {
    if (!files?.image && !payload.image) throw AppError.badRequest(messageRequired("Image"));

    const slug = await createUniqueSlug(payload.slug);
    const article = await Article.create({
      ...(await withFiles(payload, files)),
      slug,
      final_price: getFinalPrice(payload.price, payload.discount),
      created_by: userId,
      updated_by: userId,
    });

    return withPricing(article.toObject());
  },

  async getPublished(query) {
    return findPage({ ...query, status: ARTICLE_STATUS.PUBLISHED }, PUBLIC_FIELDS);
  },

  // The counts follow the search but not the status.
  async getAllWithCounts(query) {
    const [list, counts] = await Promise.all([
      findPage(query),
      countByStatus(Article, applySearch({}, query.search, ARTICLE_SEARCH_FIELDS)),
    ]);

    return { ...list, counts };
  },

  async getById(id) {
    return withPricing(ensureFound(await Article.findById(id).lean()));
  },

  async getPublishedBySlug(slug) {
    const article = await Article.findOne({ slug, status: ARTICLE_STATUS.PUBLISHED })
      .select(PUBLIC_FIELDS)
      .lean();

    return withPricing(ensureFound(article));
  },

  async update(id, payload, files, userId) {
    const current = ensureFound(await Article.findById(id).lean());
    const { price, discount } = { ...current, ...payload };

    const changes = {
      ...(await withFiles(payload, files)),
      ...(payload.slug && { slug: await createUniqueSlug(payload.slug, id) }),
      final_price: getFinalPrice(price, discount),
      updated_by: userId,
    };
    const article = await Article.findByIdAndUpdate(id, changes, {
      returnDocument: "after",
      runValidators: true,
    }).lean();

    return withPricing(ensureFound(article));
  },

  async remove(id) {
    if (await hasActiveOrders(id)) throw AppError.conflict(messageArticle.HAS_ORDERS);

    return ensureFound(await Article.findByIdAndDelete(id).lean());
  },

  async generateSlug(title) {
    return createUniqueSlug(await suggestSlug(title));
  },

  async getCategories() {
    const [used, created] = await Promise.all([
      Article.distinct("category"),
      Category.distinct("name"),
    ]);

    return [...new Set([...used, ...created])].filter(Boolean).sort();
  },

  async createCategory(name, userId) {
    return Category.findOneAndUpdate(
      { name },
      { $setOnInsert: { name, created_by: userId } },
      { upsert: true, returnDocument: "after" },
    ).lean();
  },
};
