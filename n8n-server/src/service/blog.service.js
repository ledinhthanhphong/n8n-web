import { BLOG_SEARCH_FIELDS, BLOG_SORT, BLOG_STATUS } from "../configs/enum.js";
import { messageExisted, messageNotFound } from "../configs/messages.js";
import Blog from "../models/blog.model.js";
import { AppError } from "../utils/app-error.js";
import { applySearch, buildPagination, countByStatus } from "../utils/query.util.js";
import { uploadImage } from "../utils/uploadToCloudinary.js";

const THUMBNAIL_FOLDER = "blogs/thumbnails";

const WORDS_PER_MINUTE = 200;

const getReadingTime = (content) => {
  const words = content?.trim().split(/\s+/).length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

// Listings show the reading time but not the content, which can be long.
const toListItem = ({ content, ...blog }) => ({ ...blog, reading_time: getReadingTime(content) });

const ensureFound = (blog) => {
  if (!blog) throw AppError.notFound(messageNotFound("Blog"));
  return blog;
};

const ensureSlugAvailable = async (slug, excludedId) => {
  const filter = excludedId ? { slug, _id: { $ne: excludedId } } : { slug };

  if (await Blog.exists(filter)) {
    throw AppError.conflict(messageExisted("Blog slug"));
  }
};

// An uploaded file takes precedence over a thumbnail URL.
const withThumbnail = async (payload, file) =>
  file ? { ...payload, thumbnail: await uploadImage(file, THUMBNAIL_FOLDER) } : payload;

export const blogService = {
  async create(payload, file) {
    await ensureSlugAvailable(payload.slug);

    return Blog.create(await withThumbnail(payload, file));
  },

  async getAll({ page, limit, keyword, ...conditions }) {
    const filter = applySearch(conditions, keyword, BLOG_SEARCH_FIELDS);

    const [items, total] = await Promise.all([
      Blog.find(filter)
        .sort(BLOG_SORT)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Blog.countDocuments(filter),
    ]);

    return { items: items.map(toListItem), pagination: buildPagination(page, limit, total) };
  },

  // The counts follow every filter except the status itself.
  async getAllWithCounts(query) {
    const { keyword, type, is_featured } = query;
    const conditions = Object.fromEntries(
      Object.entries({ type, is_featured }).filter(([, value]) => value !== undefined),
    );
    const filter = applySearch(conditions, keyword, BLOG_SEARCH_FIELDS);

    const [list, counts] = await Promise.all([
      this.getAll(query),
      countByStatus(Blog, filter),
    ]);

    return { ...list, counts };
  },

  async getById(id) {
    return ensureFound(await Blog.findById(id).lean());
  },

  async viewPublishedBySlug(slug) {
    // $inc keeps concurrent views accurate; a view must not change updatedAt.
    const blog = await Blog.findOneAndUpdate(
      { slug, status: BLOG_STATUS.PUBLISHED },
      { $inc: { view_count: 1 } },
      { returnDocument: "after", timestamps: false },
    ).lean();

    return { ...ensureFound(blog), reading_time: getReadingTime(blog.content) };
  },

  async update(id, payload, file) {
    ensureFound(await Blog.exists({ _id: id }));
    if (payload.slug) await ensureSlugAvailable(payload.slug, id);

    const blog = await Blog.findByIdAndUpdate(id, await withThumbnail(payload, file), {
      returnDocument: "after",
      runValidators: true,
    }).lean();

    return ensureFound(blog);
  },

  async remove(id) {
    return ensureFound(await Blog.findByIdAndDelete(id).lean());
  },
};
