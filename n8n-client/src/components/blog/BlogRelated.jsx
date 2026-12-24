import { useCallback } from "react";

import { BLOG_RELATED_LIMIT, STATUS } from "../../configs/constants";
import useAsyncData from "../../hooks/useAsyncData";
import BlogPostCard from "./BlogPostCard";

import blogApi from "../../api/blog.api";

const BlogRelated = ({ blog: { _id: id, type } }) => {
  const fetchRelated = useCallback(async () => {
    // One extra, because the current post may be among the results.
    const response = await blogApi.list({ status: STATUS.PUBLISHED, type, limit: BLOG_RELATED_LIMIT + 1 });
    return response.data.items.filter((item) => item._id !== id).slice(0, BLOG_RELATED_LIMIT);
  }, [id, type]);

  const { data: blogs } = useAsyncData(fetchRelated);

  if (!blogs?.length) return null;

  return (
    <section className="blog-related" aria-labelledby="blog-related-title">
      <h2 id="blog-related-title" className="blog-heading">
        Keep reading
      </h2>
      <ul className="resource-grid">
        {blogs.map((blog) => (
          <BlogPostCard key={blog._id} blog={blog} />
        ))}
      </ul>
    </section>
  );
};

export default BlogRelated;
