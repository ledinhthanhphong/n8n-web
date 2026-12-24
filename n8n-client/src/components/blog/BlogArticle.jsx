import { Link } from "react-router-dom";
import { Share2 } from "lucide-react";

import { ROUTES_GEN } from "../../configs/routes";
import { getBlogType } from "../../utils/blog.util";
import { shareLink } from "../../utils/share.util";
import ResourceCover from "../resource/ResourceCover";
import BlogMeta from "./BlogMeta";
import BlogTypeLabel from "./BlogTypeLabel";

const BlogArticle = ({ blog }) => {
  const tags = blog.tags ?? [];
  const paragraphs = (blog.content ?? "").split("\n").filter((line) => line.trim());

  return (
    <article className="resource-article">
      <header className="blog-article__column">
        <BlogTypeLabel type={blog.type} />
        <h1 className="resource-article__title">{blog.title}</h1>
        <p className="resource-article__lead">{blog.excerpt}</p>
        <BlogMeta blog={blog} showViews />
      </header>

      <ResourceCover
        resource={blog}
        type={getBlogType(blog.type)}
        className="resource-detail__cover blog-article__cover"
        loading="eager"
        imageWidth={1600}
      />

      <div className="blog-article__column">
        <div className="blog-article__content">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <footer className="blog-article__footer">
          <ul className="resource-tags">
            {tags.map((tag) => (
              <li key={tag}>
                <Link to={ROUTES_GEN.blogSearch(tag)}>#{tag}</Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="home-btn home-btn--ghost"
            onClick={() => shareLink(blog.title, window.location.href)}
          >
            <Share2 size={16} />
            Share
          </button>
        </footer>
      </div>
    </article>
  );
};

export default BlogArticle;
