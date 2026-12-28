import { callApi } from "./axios.client";
import { generateQueryString } from "./user.api";

const articleEndpoints = {
  list: "articles/",
  categories: "articles/categories",
  byId: (id) => `articles/${id}`,
  bySlug: (slug) => `articles/slug/${slug}`,
  generateSlug: "articles/generate-slug",
};

const MAX_PAGE_SIZE = 100;

const articleApi = {
  list: (query = {}) => {
    const queryString = generateQueryString(query);
    return callApi("get", `${articleEndpoints.list}?${queryString}`);
  },

  /** Loads every page, because the API caps the size of a single one. */
  listAll: async (query = {}) => {
    const fetchPage = (page) => articleApi.list({ ...query, page, limit: MAX_PAGE_SIZE });
    const first = await fetchPage(1);
    const pageCount = Math.ceil(first.total / MAX_PAGE_SIZE);
    const rest = await Promise.all(
      Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) => fetchPage(index + 2)),
    );

    return [first, ...rest].flatMap(({ posts }) => posts);
  },

  create: (data) => {
    return callApi("post", articleEndpoints.list, data);
  },

  update: (id, data) => {
    return callApi("put", articleEndpoints.byId(id), data);
  },

  getById: (id) => {
    return callApi("get", articleEndpoints.byId(id));
  },

  getBySlug: (slug) => {
    return callApi("get", articleEndpoints.bySlug(slug));
  },

  generateSlug: (title) => {
    return callApi("post", articleEndpoints.generateSlug, { title });
  },

  getCategories: () => {
    return callApi("get", articleEndpoints.categories);
  },

  createCategory: (name) => {
    return callApi("post", articleEndpoints.categories, { name });
  },

  remove: (id) => {
    return callApi("delete", articleEndpoints.byId(id));
  },
};

export default articleApi;
