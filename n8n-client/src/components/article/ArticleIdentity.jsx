import { Workflow } from "lucide-react";
import { Link } from "react-router-dom";

import { categoryLabel } from "../../configs/constants";
import { getOptimizedImage } from "../../utils/image.util";

const ArticleIdentity = ({ article, link }) => (
  <div className="admin-identity">
    <span className="article-thumb">
      {article.image ? <img src={getOptimizedImage(article.image, 160)} alt="" loading="lazy" /> : <Workflow size={18} />}
    </span>
    <div className="admin-identity__text">
      <Link {...link}>{article.title}</Link>
      <span>{categoryLabel(article.category)}</span>
    </div>
  </div>
);

export default ArticleIdentity;
