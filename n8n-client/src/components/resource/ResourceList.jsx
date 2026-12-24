import { Pagination } from "@mui/material";
import { RefreshCw, SearchX } from "lucide-react";

import ResourceCard from "./ResourceCard";
import ResourceMessage from "./ResourceMessage";

const SKELETON_COUNT = 6;

const ResourceList = ({ data, loading, error, page, hasFilters, onPageChange, onClearFilters, onRetry }) => {
  if (error) {
    return (
      <ResourceMessage
        icon={RefreshCw}
        title="Couldn't load resources"
        text="Please check your connection and try again."
      >
        <button type="button" className="home-btn home-btn--ghost" onClick={onRetry}>
          Try again
        </button>
      </ResourceMessage>
    );
  }

  if (!data) {
    return (
      <ul className="resource-grid" aria-busy="true" aria-label="Loading resources">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <li key={index} className="resource-card resource-skeleton" />
        ))}
      </ul>
    );
  }

  const { items, pagination } = data;

  if (items.length === 0 && !loading) {
    return (
      <ResourceMessage
        icon={SearchX}
        title="No resources found"
        text={hasFilters ? "Try a different keyword or type." : "New resources are coming soon."}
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
      <ul className="resource-grid" aria-busy={loading}>
        {items.map((resource) => (
          <ResourceCard key={resource._id} resource={resource} />
        ))}
      </ul>

      {pagination.total_pages > 1 && (
        <Pagination
          className="resource-pagination"
          shape="rounded"
          count={pagination.total_pages}
          page={page}
          onChange={(_, value) => onPageChange(value)}
        />
      )}
    </>
  );
};

export default ResourceList;
