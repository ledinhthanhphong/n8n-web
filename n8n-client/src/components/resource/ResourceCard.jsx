import { memo } from "react";
import { Link } from "react-router-dom";
import { Download, ExternalLink } from "lucide-react";

import { ROUTES_GEN } from "../../configs/routes";
import { formatDate } from "../../utils/blog-resource.util";
import { getResourceType } from "../../utils/resource.util";
import ResourceCover from "./ResourceCover";

const MAX_TAGS = 3;

const ResourceCard = ({ resource }) => {
  const type = getResourceType(resource.type);
  const tags = resource.tags ?? [];
  const hiddenTags = tags.length - MAX_TAGS;

  return (
    <li className="resource-card">
      <ResourceCover resource={resource} />

      <div className="resource-card__body">
        <p className="resource-card__meta">
          <span style={{ color: type.color }}>{type.label}</span>
          <time dateTime={resource.createdAt}>{formatDate(resource.createdAt, "en-US")}</time>
        </p>

        <h3 className="resource-card__title">
          <Link to={ROUTES_GEN.resourceDetail(resource.slug)}>{resource.title}</Link>
        </h3>
        <p className="resource-card__text">{resource.description}</p>

        {tags.length > 0 && (
          <ul className="resource-tags">
            {tags.slice(0, MAX_TAGS).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
            {hiddenTags > 0 && <li>+{hiddenTags}</li>}
          </ul>
        )}

        {(resource.download_url || resource.external_url) && (
          <div className="resource-card__actions">
            {resource.download_url && (
              <a href={resource.download_url} target="_blank" rel="noopener noreferrer">
                <Download size={15} />
                Download
              </a>
            )}
            {resource.external_url && (
              <a href={resource.external_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={15} />
                Visit
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
};

export default memo(ResourceCard);
