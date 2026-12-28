import { useCallback } from "react";
import { ArrowLeft, FileX } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import articleApi from "../../api/article.api";
import ArticleDetails from "../../components/article/ArticleDetails";
import ArticleHeader from "../../components/article/ArticleHeader";
import ArticlePurchase from "../../components/article/ArticlePurchase";
import ResourceMessage from "../../components/resource/ResourceMessage";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import usePageMeta from "../../hooks/usePageMeta";
import { toPlainText } from "../../utils/article.util";

const ArticleDetailPage = () => {
  const { slug } = useParams();
  const fetchArticle = useCallback(async () => (await articleApi.getBySlug(slug)).data, [slug]);
  const { data: article, error, loading, reload } = useAsyncData(fetchArticle);
  usePageMeta(article?.title, toPlainText(article?.description));

  const renderContent = () => {
    if (loading) {
      return <div className="resource-detail__cover resource-skeleton" role="status" aria-label="Loading workflow" />;
    }

    if (error) {
      return (
        <ResourceMessage icon={FileX} title="Workflow unavailable" text={error.message}>
          <button type="button" className="home-btn home-btn--ghost" onClick={reload}>
            Try again
          </button>
        </ResourceMessage>
      );
    }

    return (
      <div className="article-detail">
        <ArticleHeader article={article} />
        <ArticlePurchase key={article._id} article={article} />
        <ArticleDetails article={article} />
      </div>
    );
  };

  return (
    <div className="home-page resource-page">
      <div className="home-container resource-detail">
        <Link to={ROUTES.HOME} className="resource-detail__back">
          <ArrowLeft size={16} />
          All workflows
        </Link>
        {renderContent()}
      </div>
    </div>
  );
};

export default ArticleDetailPage;
