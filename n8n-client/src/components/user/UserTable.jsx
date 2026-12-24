import { Pencil, Trash2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { USER_PAGE_SIZE } from "../../configs/constants";
import { ROUTES_GEN } from "../../configs/routes";
import { formatDate } from "../../utils/blog-resource.util";
import UserIdentity from "./UserIdentity";
import UserStatus from "./UserStatus";

const SKELETON_ROWS = Array.from({ length: USER_PAGE_SIZE }, (_, index) => index);

/* Shows placeholder rows until `users` is loaded. */
const UserTable = ({ users, loading, onDelete }) => {
  const { search } = useLocation();

  return (
    <table className="admin-table" aria-busy={loading}>
      <thead>
        <tr>
          <th>User</th>
          <th className="admin-table__optional">Phone</th>
          <th>Status</th>
          <th className="admin-table__optional">Joined</th>
          <th aria-label="Actions" />
        </tr>
      </thead>
      <tbody>
        {!users &&
          SKELETON_ROWS.map((row) => (
            <tr key={row}>
              <td colSpan={5}>
                <div className="admin-table__skeleton" />
              </td>
            </tr>
          ))}

        {users?.map((user) => {
          // The list filters are passed on so that the form can return to them.
          const link = { to: ROUTES_GEN.userDetail(user.id), state: { listSearch: search } };
          const name = user.display_name || user.email;

          return (
            <tr key={user.id}>
              <td>
                <UserIdentity user={user}>
                  <Link {...link}>{name}</Link>
                </UserIdentity>
              </td>
              <td className="admin-table__optional">{user.phone || "—"}</td>
              <td>
                <UserStatus status={user.status} />
              </td>
              <td className="admin-table__optional">{formatDate(user.created_at, "en-US")}</td>
              <td>
                <div className="admin-table__actions">
                  <Link {...link} className="admin-icon-btn" aria-label={`Edit ${name}`}>
                    <Pencil size={17} />
                  </Link>
                  <button
                    type="button"
                    className="admin-icon-btn admin-icon-btn--danger"
                    aria-label={`Delete ${name}`}
                    onClick={() => onDelete(user)}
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

export default UserTable;
