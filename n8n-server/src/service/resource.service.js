import { RESOURCE_SEARCH_FIELDS, RESOURCE_SORTS, RESOURCE_STATUS } from "../configs/enum.js";
import { messageExisted, messageNotFound } from "../configs/messages.js";
import Resource from "../models/resource.model.js";
import { AppError } from "../utils/app-error.js";
import { applySearch } from "../utils/query.util.js";
import { uploadImage } from "../utils/uploadToCloudinary.js";

const THUMBNAIL_FOLDER = "resources/thumbnails";

const ensureFound = (resource) => {
  if (!resource) throw AppError.notFound(messageNotFound("Resource"));
  return resource;
};

const ensureSlugAvailable = async (slug, excludedId) => {
  const filter = excludedId ? { slug, _id: { $ne: excludedId } } : { slug };

  if (await Resource.exists(filter)) {
    throw AppError.conflict(messageExisted("Resource slug"));
  }
};

// An uploaded file takes precedence over a thumbnail URL.
const withThumbnail = async (payload, file) =>
  file ? { ...payload, thumbnail: await uploadImage(file, THUMBNAIL_FOLDER) } : payload;

export const resourceService = {
  async create(payload, file) {
    await ensureSlugAvailable(payload.slug);

    return Resource.create(await withThumbnail(payload, file));
  },

  async getAll({ page, limit, sort, keyword, ...conditions }) {
    const filter = applySearch(conditions, keyword, RESOURCE_SEARCH_FIELDS);

    const [items, total] = await Promise.all([
      Resource.find(filter)
        .select("-content")
        .sort(RESOURCE_SORTS[sort])
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Resource.countDocuments(filter),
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
    const filter = applySearch(conditions, keyword, RESOURCE_SEARCH_FIELDS);

    const [list, all, published] = await Promise.all([
      this.getAll(query),
      Resource.countDocuments(filter),
      Resource.countDocuments({ ...filter, status: RESOURCE_STATUS.PUBLISHED }),
    ]);

    return { ...list, counts: { all, published, draft: all - published } };
  },

  async getPublishedStats() {
    const groups = await Resource.aggregate([
      { $match: { status: RESOURCE_STATUS.PUBLISHED } },
      { $group: { _id: "$type", count: { $sum: 1 }, views: { $sum: "$view_count" } } },
    ]);

    return {
      total: groups.reduce((sum, group) => sum + group.count, 0),
      total_views: groups.reduce((sum, group) => sum + group.views, 0),
      by_type: Object.fromEntries(groups.map((group) => [group._id, group.count])),
    };
  },

  async getById(id) {
    return ensureFound(await Resource.findById(id).lean());
  },

  async viewPublishedBySlug(slug) {
    // $inc keeps concurrent views accurate; a view must not change updatedAt.
    const resource = await Resource.findOneAndUpdate(
      { slug, status: RESOURCE_STATUS.PUBLISHED },
      { $inc: { view_count: 1 } },
      { returnDocument: "after", timestamps: false },
    ).lean();

    return ensureFound(resource);
  },

  async update(id, payload, file) {
    ensureFound(await Resource.exists({ _id: id }));
    if (payload.slug) await ensureSlugAvailable(payload.slug, id);

    const resource = await Resource.findByIdAndUpdate(id, await withThumbnail(payload, file), {
      returnDocument: "after",
      runValidators: true,
    }).lean();

    return ensureFound(resource);
  },

  async remove(id) {
    return ensureFound(await Resource.findByIdAndDelete(id).lean());
  },
};
