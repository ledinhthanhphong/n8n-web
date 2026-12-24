import { Pencil, Trash2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { RESOURCE_ADMIN_PAGE_SIZE, STATUS_LABELS } from "../../configs/constants";
import { ROUTES_GEN } from "../../configs/routes";
import { formatDate } from "../../utils/blog-resource.util";
import ResourceIdentity from "./ResourceIdentity";

const SKELETON_ROWS = Array.from({ length: RESOURCE_ADMIN_PAGE_SIZE }, (_, index) => index);

/* Shows placeholder rows until `resources` is loaded. */
const ResourceTable = ({ resources, loading, onDelete }) => {
  const { search } = useLocation();

  return (
    <table className="admin-table" aria-busy={loading}>
      <thead>
        <tr>
          <th>Resource</th>
          <th className="admin-table__optional">Views</th>
          <th>Status</th>
          <th className="admin-table__optional">Created</th>
          <th aria-label="Actions" />
        </tr>
      </thead>
      <tbody>
        {!resources &&
          SKELETON_ROWS.map((row) => (
            <tr key={row}>
              <td colSpan={5}>
                <div className="admin-table__skeleton" />
              </td>
            </tr>
          ))}

        {resources?.map((resource) => {
          // The list filters are passed on so that the form can return to them.
          const link = { to: ROUTES_GEN.resourceUpdate(resource._id), state: { listSearch: search } };

          return (
            <tr key={resource._id}>
              <td>
                <ResourceIdentity resource={resource} link={link} />
              </td>
              <td className="admin-table__optional">{(resource.view_count ?? 0).toLocaleString("en-US")}</td>
              <td>
                <span className={`admin-status admin-status--${resource.status}`}>
                  {STATUS_LABELS[resource.status]}
                </span>
              </td>
              <td className="admin-table__optional">{formatDate(resource.createdAt, "en-US")}</td>
              <td>
                <div className="admin-table__actions">
                  <Link {...link} className="admin-icon-btn" aria-label={`Edit ${resource.title}`}>
                    <Pencil size={17} />
                  </Link>
                  <button
                    type="button"
                    className="admin-icon-btn admin-icon-btn--danger"
                    aria-label={`Delete ${resource.title}`}
                    onClick={() => onDelete(resource)}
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

export default ResourceTable;
