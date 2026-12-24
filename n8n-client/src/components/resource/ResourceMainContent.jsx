import { CalendarDays, Eye } from "lucide-react";

import { formatDate } from "../../utils/blog-resource.util";
import { getResourceType } from "../../utils/resource.util";

const ResourceMainContent = ({ resource }) => {
  const { icon: Icon, label, color } = getResourceType(resource.type);
  const tags = resource.tags ?? [];

  return (
    <article className="resource-article">
      <p className="resource-article__meta">
        <span style={{ color }}>
          <Icon size={15} />
          {label}
        </span>
        <span>
          <CalendarDays size={15} />
          <time dateTime={resource.createdAt}>{formatDate(resource.createdAt, "en-US")}</time>
        </span>
        <span>
          <Eye size={15} />
          {resource.view_count.toLocaleString("en-US")} views
        </span>
      </p>

      <h1 className="resource-article__title">{resource.title}</h1>
      <p className="resource-article__lead">{resource.description}</p>

      {tags.length > 0 && (
        <ul className="resource-tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}

      {resource.content && <div className="resource-article__content">{resource.content}</div>}
    </article>
  );
};

export default ResourceMainContent;
