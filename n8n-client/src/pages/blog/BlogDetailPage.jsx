import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileX } from "lucide-react";

import BlogArticle from "../../components/blog/BlogArticle";
import BlogRelated from "../../components/blog/BlogRelated";
import ResourceMessage from "../../components/resource/ResourceMessage";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import usePageMeta from "../../hooks/usePageMeta";

import blogApi from "../../api/blog.api";

const BlogDetailPage = () => {
  const { slug } = useParams();
  const fetchBlog = useCallback(async () => (await blogApi.getBySlug(slug)).data, [slug]);
  const { data: blog, error, loading, reload } = useAsyncData(fetchBlog);
  usePageMeta(blog?.seo_title || blog?.title, blog?.seo_description || blog?.excerpt);

  const renderContent = () => {
    if (loading) {
      return <div className="resource-detail__cover resource-skeleton" role="status" aria-label="Loading article" />;
    }

    if (error) {
      return (
        <ResourceMessage icon={FileX} title="Article unavailable" text={error.message}>
          <button type="button" className="home-btn home-btn--ghost" onClick={reload}>
            Try again
          </button>
        </ResourceMessage>
      );
    }

    return (
      <>
        <BlogArticle blog={blog} />
        <BlogRelated blog={blog} />
      </>
    );
  };

  return (
    <div className="home-page resource-page">
      <div className="home-container resource-detail">
        <Link to={ROUTES.BLOG} className="resource-detail__back">
          <ArrowLeft size={16} />
          All articles
        </Link>
        {renderContent()}
      </div>
    </div>
  );
};

export default BlogDetailPage;
