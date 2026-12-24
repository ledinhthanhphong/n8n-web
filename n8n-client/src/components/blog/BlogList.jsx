import { Pagination } from "@mui/material";
import { RefreshCw, SearchX } from "lucide-react";

import { BLOG_TOPIC_LIMIT } from "../../configs/constants";
import { getUniqueTags } from "../../utils/blog.util";
import ResourceMessage from "../resource/ResourceMessage";
import BlogFeatured from "./BlogFeatured";
import BlogPostCard from "./BlogPostCard";
import BlogTopics from "./BlogTopics";

const SKELETON_COUNT = 6;

const BlogList = ({ data, loading, error, page, hasFilters, onPageChange, onTagSelect, onClearFilters, onRetry }) => {
  if (error) {
    return (
      <ResourceMessage icon={RefreshCw} title="Couldn't load articles" text="Please check your connection and try again.">
        <button type="button" className="home-btn home-btn--ghost" onClick={onRetry}>
          Try again
        </button>
      </ResourceMessage>
    );
  }

  if (!data) {
    return (
      <ul className="resource-grid" aria-busy="true" aria-label="Loading articles">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <li key={index} className="resource-card resource-skeleton" />
        ))}
      </ul>
    );
  }

  const { featured, items, pagination } = data;
  const blogs = featured ? [featured, ...items] : items;

  if (blogs.length === 0 && !loading) {
    return (
      <ResourceMessage
        icon={SearchX}
        title="No articles found"
        text={hasFilters ? "Try a different keyword or category." : "New articles are coming soon."}
      >
        {hasFilters && (
          <button type="button" className="home-btn home-btn--ghost" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </ResourceMessage>
    );
  }

  return (
    <>
      {featured && <BlogFeatured blog={featured} />}

      {items.length > 0 && (
        <>
          <h2 className="blog-heading">{featured ? "Latest articles" : "Articles"}</h2>
          <ul className="resource-grid" aria-busy={loading}>
            {items.map((blog) => (
              <BlogPostCard key={blog._id} blog={blog} />
            ))}
          </ul>
        </>
      )}

      {pagination.total_pages > 1 && (
        <Pagination
          className="resource-pagination"
          shape="rounded"
          count={pagination.total_pages}
          page={page}
          onChange={(_, value) => onPageChange(value)}
        />
      )}

      <BlogTopics tags={getUniqueTags(blogs, BLOG_TOPIC_LIMIT)} onSelect={onTagSelect} />
    </>
  );
};

export default BlogList;
