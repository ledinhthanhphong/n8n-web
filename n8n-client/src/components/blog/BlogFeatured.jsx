import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { ROUTES_GEN } from "../../configs/routes";
import { getBlogType } from "../../utils/blog.util";
import ResourceCover from "../resource/ResourceCover";
import BlogMeta from "./BlogMeta";
import BlogTypeLabel from "./BlogTypeLabel";

const BlogFeatured = ({ blog }) => (
  <article className="resource-card blog-featured">
    <ResourceCover
      resource={blog}
      type={getBlogType(blog.type)}
      className="blog-featured__cover"
      loading="eager"
      imageWidth={1200}
    />

    <div className="blog-featured__body">
      <BlogTypeLabel type={blog.type} />
      <h2 className="resource-card__title blog-featured__title">
        <Link to={ROUTES_GEN.blogDetail(blog.slug)}>{blog.title}</Link>
      </h2>
      <p className="resource-card__text blog-featured__text">{blog.excerpt}</p>
      <BlogMeta blog={blog} />
      <span className="blog-featured__more" aria-hidden>
        Read article
        <ArrowRight size={16} />
      </span>
    </div>
  </article>
);

export default BlogFeatured;
