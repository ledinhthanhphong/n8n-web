import { memo } from "react";
import { Link } from "react-router-dom";

import { ROUTES_GEN } from "../../configs/routes";
import { getBlogType } from "../../utils/blog.util";
import ResourceCover from "../resource/ResourceCover";
import BlogMeta from "./BlogMeta";
import BlogTypeLabel from "./BlogTypeLabel";

const BlogPostCard = ({ blog }) => (
  <li className="resource-card">
    <ResourceCover resource={blog} type={getBlogType(blog.type)} />

    <div className="resource-card__body">
      <BlogTypeLabel type={blog.type} />
      <h3 className="resource-card__title">
        <Link to={ROUTES_GEN.blogDetail(blog.slug)}>{blog.title}</Link>
      </h3>
      <p className="resource-card__text">{blog.excerpt}</p>

      <div className="blog-card__footer">
        <BlogMeta blog={blog} />
      </div>
    </div>
  </li>
);

export default memo(BlogPostCard);
