import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileX } from "lucide-react";

import ResourceCover from "../../components/resource/ResourceCover";
import ResourceMainContent from "../../components/resource/ResourceMainContent";
import ResourceMessage from "../../components/resource/ResourceMessage";
import ResourceSidebar from "../../components/resource/ResourceSidebar";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import usePageMeta from "../../hooks/usePageMeta";

import resourceApi from "../../api/resource.api";

const ResourceDetailPage = () => {
  const { slug } = useParams();
  const fetchResource = useCallback(async () => (await resourceApi.getBySlug(slug)).data, [slug]);
  const { data: resource, error, loading, reload } = useAsyncData(fetchResource);
  usePageMeta(resource?.title, resource?.description);

  const renderContent = () => {
    if (loading) {
      return <div className="resource-detail__cover resource-skeleton" role="status" aria-label="Loading resource" />;
    }

    if (error) {
      return (
        <ResourceMessage icon={FileX} title="Resource unavailable" text={error.message}>
          <button type="button" className="home-btn home-btn--ghost" onClick={reload}>
            Try again
          </button>
        </ResourceMessage>
      );
    }

    return (
      <>
        <ResourceCover resource={resource} className="resource-detail__cover" loading="eager" imageWidth={1600} />
        <div className="resource-detail__layout">
          <ResourceMainContent resource={resource} />
          <ResourceSidebar resource={resource} />
        </div>
      </>
    );
  };

  return (
    <div className="home-page resource-page">
      <div className="home-container resource-detail">
        <Link to={ROUTES.RESOURCES} className="resource-detail__back">
          <ArrowLeft size={16} />
          All resources
        </Link>
        {renderContent()}
      </div>
    </div>
  );
};

export default ResourceDetailPage;
