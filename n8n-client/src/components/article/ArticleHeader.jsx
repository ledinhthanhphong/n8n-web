import { Boxes, CalendarDays, ShoppingBag } from "lucide-react";

import { ARTICLE_COVER_TYPE, BADGE_STYLES, categoryLabel } from "../../configs/constants";
import { formatDate } from "../../utils/blog-resource.util";
import ResourceCover from "../resource/ResourceCover";

const ArticleHeader = ({ article }) => {
  const badge = BADGE_STYLES[article.badge];

  return (
    <header className="article-detail__header">
      <ResourceCover
        resource={{ thumbnail: article.image, is_featured: article.featured }}
        type={ARTICLE_COVER_TYPE}
        className="resource-detail__cover"
        loading="eager"
        imageWidth={1600}
      />

      <p className="article-detail__labels">
        <span>{categoryLabel(article.category)}</span>
        {badge && <span style={{ "--label-color": badge.color }}>{badge.label}</span>}
      </p>
      <h1 className="resource-article__title">{article.title}</h1>

      <p className="resource-article__meta">
        <span>
          <ShoppingBag size={15} />
          {article.sales_count} sales
        </span>
        <span>
          <Boxes size={15} />
          {article.node_count} nodes
        </span>
        <span>
          <CalendarDays size={15} />
          Updated {formatDate(article.updatedAt, "en-US")}
        </span>
      </p>
    </header>
  );
};

export default ArticleHeader;
