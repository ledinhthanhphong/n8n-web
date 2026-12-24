import { Pencil, Trash2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { BLOG_ADMIN_PAGE_SIZE, STATUS_LABELS } from "../../configs/constants";
import { ROUTES_GEN } from "../../configs/routes";
import { formatDate } from "../../utils/blog-resource.util";
import { getBlogType } from "../../utils/blog.util";
import ResourceIdentity from "../resource/ResourceIdentity";

const SKELETON_ROWS = Array.from({ length: BLOG_ADMIN_PAGE_SIZE }, (_, index) => index);

/* Shows placeholder rows until `blogs` is loaded. */
const BlogTable = ({ blogs, loading, onDelete }) => {
  const { search } = useLocation();

  return (
    <table className="admin-table" aria-busy={loading}>
      <thead>
        <tr>
          <th>Post</th>
          <th className="admin-table__optional">Views</th>
          <th>Status</th>
          <th className="admin-table__optional">Created</th>
          <th aria-label="Actions" />
        </tr>
      </thead>
      <tbody>
        {!blogs &&
          SKELETON_ROWS.map((row) => (
            <tr key={row}>
              <td colSpan={5}>
                <div className="admin-table__skeleton" />
              </td>
            </tr>
          ))}

        {blogs?.map((blog) => {
          // The list filters are passed on so that the form can return to them.
          const link = { to: ROUTES_GEN.blogUpdate(blog._id), state: { listSearch: search } };

          return (
            <tr key={blog._id}>
              <td>
                <ResourceIdentity resource={blog} type={getBlogType(blog.type)} link={link} />
              </td>
              <td className="admin-table__optional">{(blog.view_count ?? 0).toLocaleString("en-US")}</td>
              <td>
                <span className={`admin-status admin-status--${blog.status}`}>
                  {STATUS_LABELS[blog.status]}
                </span>
              </td>
              <td className="admin-table__optional">{formatDate(blog.createdAt, "en-US")}</td>
              <td>
                <div className="admin-table__actions">
                  <Link {...link} className="admin-icon-btn" aria-label={`Edit ${blog.title}`}>
                    <Pencil size={17} />
                  </Link>
                  <button
                    type="button"
                    className="admin-icon-btn admin-icon-btn--danger"
                    aria-label={`Delete ${blog.title}`}
                    onClick={() => onDelete(blog)}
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

export default BlogTable;
