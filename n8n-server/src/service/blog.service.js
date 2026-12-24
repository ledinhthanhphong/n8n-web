import { BLOG_SEARCH_FIELDS, BLOG_SORT, BLOG_STATUS } from "../configs/enum.js";
import { messageExisted, messageNotFound } from "../configs/messages.js";
import Blog from "../models/blog.model.js";
import { AppError } from "../utils/app-error.js";
import { applySearch } from "../utils/query.util.js";
import { uploadImage } from "../utils/uploadToCloudinary.js";

const THUMBNAIL_FOLDER = "blogs/thumbnails";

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

  // The content is included because the listing shows its reading time.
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

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit),
      },
    };
  },

  // The counts follow every filter except the status itself.
  async getAllWithCounts(query) {
    const { keyword, type, is_featured } = query;
    const conditions = Object.fromEntries(
      Object.entries({ type, is_featured }).filter(([, value]) => value !== undefined),
    );
    const filter = applySearch(conditions, keyword, BLOG_SEARCH_FIELDS);

    const [list, all, published] = await Promise.all([
      this.getAll(query),
      Blog.countDocuments(filter),
      Blog.countDocuments({ ...filter, status: BLOG_STATUS.PUBLISHED }),
    ]);

    return { ...list, counts: { all, published, draft: all - published } };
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

    return ensureFound(blog);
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
