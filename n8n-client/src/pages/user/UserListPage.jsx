import { useCallback, useState } from "react";
import { CircleAlert, Users } from "lucide-react";

import userApi from "../../api/user.api";
import AdminFilterBar from "../../components/admin/AdminFilterBar";
import AdminHeader from "../../components/admin/AdminHeader";
import AdminMessage from "../../components/admin/AdminMessage";
import DialogDeleteAlert from "../../components/dialog/DialogDeleteAlert";
import CustomPagination from "../../components/pagination/CustomPagination";
import UserTable from "../../components/user/UserTable";
import { USER_PAGE_SIZE, USER_STATUS_TABS } from "../../configs/constants";
import useAsyncData from "../../hooks/useAsyncData";
import useListFilters from "../../hooks/useListFilters";
import { showError, showSuccess } from "../../utils/toast";

const UserListPage = () => {
  const {
    type: status,
    keyword,
    page,
    search,
    hasFilters,
    setType: setStatus,
    setSearch,
    setPage,
    clearFilters,
  } = useListFilters(USER_STATUS_TABS, "status");

  const [deleteUser, setDeleteUser] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchUsers = useCallback(
    () => userApi.list({ page, limit: USER_PAGE_SIZE, search: keyword, status }),
    [page, keyword, status],
  );
  const { data, error, loading, reload } = useAsyncData(fetchUsers);

  const users = data?.items;
  const pageCount = data?.pagination.total_pages ?? 1;
  const isEmpty = users?.length === 0;

  const askDelete = (user) => {
    setDeleteUser(user);
    setConfirming(true);
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await userApi.remove(deleteUser.id);
      showSuccess("User deleted successfully");

      // Deleting the only row of the last page would leave an empty page behind.
      if (users?.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (deleteError) {
      showError(deleteError?.message || "Delete failed");
    } finally {
      setDeleting(false);
      setConfirming(false);
    }
  };

  return (
    <div className="admin-page">
      <AdminHeader title="Users" />

      <section className="admin-card">
        <AdminFilterBar
          tabs={USER_STATUS_TABS}
          tab={status}
          counts={data?.counts}
          search={search}
          placeholder="Search name, email or phone…"
          onTabChange={setStatus}
          onSearchChange={setSearch}
        />

        {error && (
          <AdminMessage icon={CircleAlert} title="Unable to load users" text={error.message}>
            <button type="button" className="admin-btn" onClick={reload}>
              Try again
            </button>
          </AdminMessage>
        )}

        {!error && isEmpty && (
          <AdminMessage
            icon={Users}
            title="No users found"
            text={hasFilters ? "No account matches these filters." : "New accounts will appear here."}
          >
            {hasFilters && (
              <button type="button" className="admin-btn" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </AdminMessage>
        )}

        {!error && !isEmpty && <UserTable users={users} loading={loading} onDelete={askDelete} />}
      </section>

      {pageCount > 1 && (
        <CustomPagination page={page} pageCount={pageCount} onChange={(_, value) => setPage(value)} />
      )}

      <DialogDeleteAlert
        title="Delete user"
        description={`Delete ${deleteUser?.display_name || deleteUser?.email}? This cannot be undone.`}
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
};

export default UserListPage;
