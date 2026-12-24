import { useCallback } from "react";

import BlogHero from "../../components/blog/BlogHero";
import BlogList from "../../components/blog/BlogList";
import ResourceFilterBar from "../../components/resource/ResourceFilterBar";
import { BLOG_PAGE_SIZE, BLOG_TYPES, STATUS } from "../../configs/constants";
import useAsyncData from "../../hooks/useAsyncData";
import useListFilters from "../../hooks/useListFilters";
import { scrollToSection } from "../../utils/scroll.util";

import blogApi from "../../api/blog.api";

const fetchFeatured = async () => {
  const response = await blogApi.list({ status: STATUS.PUBLISHED, is_featured: true, limit: 1 });
  return response.data.items[0];
};

const BlogPage = () => {
  const { type, keyword, page, search, hasFilters, setSearch, setType, setPage, showKeyword, clearFilters } =
    useListFilters(BLOG_TYPES);

  const fetchBlogs = useCallback(async () => {
    // Only the unfiltered first page opens with a large post.
    const [{ data }, highlighted] = await Promise.all([
      blogApi.list({ status: STATUS.PUBLISHED, limit: BLOG_PAGE_SIZE, type, keyword, page }),
      hasFilters ? null : fetchFeatured(),
    ]);
    if (hasFilters) return data;

    const featured = highlighted ?? data.items[0];
    return { ...data, featured, items: data.items.filter((item) => item._id !== featured._id) };
  }, [type, keyword, page, hasFilters]);

  const { data, error, loading, reload } = useAsyncData(fetchBlogs);

  const handlePageChange = (value) => {
    setPage(value);
    scrollToSection("blog-list");
  };

  const handleTagSelect = (tag) => {
    showKeyword(tag);
    scrollToSection("blog-list");
  };

  return (
    <div className="home-page resource-page">
      <BlogHero />
      <ResourceFilterBar
        types={BLOG_TYPES}
        noun="articles"
        type={type}
        search={search}
        onTypeChange={setType}
        onSearchChange={setSearch}
      />
      <section id="blog-list" className="home-container resource-section" aria-label="Articles">
        <BlogList
          data={data}
          loading={loading}
          error={error}
          page={page}
          hasFilters={hasFilters}
          onPageChange={handlePageChange}
          onTagSelect={handleTagSelect}
          onClearFilters={clearFilters}
          onRetry={reload}
        />
      </section>
    </div>
  );
};

export default BlogPage;
