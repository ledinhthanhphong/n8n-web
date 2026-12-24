const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const applySearch = (conditions, search, fields) => {
  const keyword = search?.trim();
  if (!keyword) return conditions;

  const regex = new RegExp(escapeRegExp(keyword), "i");
  return { ...conditions, $or: fields.map((field) => ({ [field]: regex })) };
};

export const buildPagination = (page, limit, total) => ({
  page,
  limit,
  total,
  total_pages: Math.ceil(total / limit),
});

// For models whose status is either draft or published.
export const countByStatus = async (Model, filter) => {
  const [all, published] = await Promise.all([
    Model.countDocuments(filter),
    Model.countDocuments({ ...filter, status: "published" }),
  ]);

  return { all, published, draft: all - published };
};
