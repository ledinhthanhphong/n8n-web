import { Pencil, Trash2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { ARTICLE_PAGE_SIZE, ARTICLE_STATUS_LABELS } from "../../configs/constants";
import { ROUTES_GEN } from "../../configs/routes";
import { formatDate } from "../../utils/blog-resource.util";
import ArticleIdentity from "./ArticleIdentity";

const SKELETON_ROWS = Array.from({ length: ARTICLE_PAGE_SIZE }, (_, index) => index);

/* Shows placeholder rows until `articles` is loaded. */
const ArticleTable = ({ articles, loading, onDelete }) => {
  const { search } = useLocation();

  return (
    <table className="admin-table" aria-busy={loading}>
      <thead>
        <tr>
          <th>Workflow</th>
          <th className="admin-table__optional">Price</th>
          <th>Status</th>
          <th className="admin-table__optional">Created</th>
          <th aria-label="Actions" />
        </tr>
      </thead>
      <tbody>
        {!articles &&
          SKELETON_ROWS.map((row) => (
            <tr key={row}>
              <td colSpan={5}>
                <div className="admin-table__skeleton" />
              </td>
            </tr>
          ))}

        {articles?.map((article) => {
          // The list filters are passed on so that the form can return to them.
          const link = { to: ROUTES_GEN.articleUpdate(article._id), state: { listSearch: search } };

          return (
            <tr key={article._id}>
              <td>
                <ArticleIdentity article={article} link={link} />
              </td>
              <td className="admin-table__optional">
                <span className="article-price">
                  {article.price_formatted}
                  {article.discount > 0 && <small>-{article.discount}%</small>}
                </span>
              </td>
              <td>
                <span className={`admin-status admin-status--${article.status}`}>
                  {ARTICLE_STATUS_LABELS[article.status]}
                </span>
              </td>
              <td className="admin-table__optional">{formatDate(article.createdAt, "en-US")}</td>
              <td>
                <div className="admin-table__actions">
                  <Link {...link} className="admin-icon-btn" aria-label={`Edit ${article.title}`}>
                    <Pencil size={17} />
                  </Link>
                  <button
                    type="button"
                    className="admin-icon-btn admin-icon-btn--danger"
                    aria-label={`Delete ${article.title}`}
                    onClick={() => onDelete(article)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default ArticleTable;
