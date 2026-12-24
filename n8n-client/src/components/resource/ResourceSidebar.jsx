import { Download, ExternalLink } from "lucide-react";

import { formatDate } from "../../utils/blog-resource.util";
import { getResourceType } from "../../utils/resource.util";

const ResourceSidebar = ({ resource }) => {
  const details = [
    { label: "Type", value: getResourceType(resource.type).label },
    { label: "Published", value: formatDate(resource.createdAt, "en-US") },
    { label: "Last updated", value: formatDate(resource.updatedAt, "en-US") },
  ];

  return (
    <aside className="resource-sidebar" aria-label="Resource details">
      {resource.download_url && (
        <a
          className="home-btn home-btn--primary"
          href={resource.download_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Download size={16} />
          Download
        </a>
      )}
      {resource.external_url && (
        <a className="home-btn home-btn--ghost" href={resource.external_url} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} />
          Visit website
        </a>
      )}

      <dl className="resource-sidebar__details">
        {details.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
};

export default ResourceSidebar;
