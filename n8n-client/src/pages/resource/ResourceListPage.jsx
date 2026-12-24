import { useCallback, useState } from "react";
import { CircleAlert, Library, Plus } from "lucide-react";
import { Link } from "react-router-dom";

import resourceApi from "../../api/resource.api";
import AdminFilterBar from "../../components/admin/AdminFilterBar";
import AdminHeader from "../../components/admin/AdminHeader";
import AdminMessage from "../../components/admin/AdminMessage";
import DialogDeleteAlert from "../../components/dialog/DialogDeleteAlert";
import CustomPagination from "../../components/pagination/CustomPagination";
import ResourceTable from "../../components/resource/ResourceTable";
import { RESOURCE_ADMIN_PAGE_SIZE, STATUS_TABS } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import useListFilters from "../../hooks/useListFilters";
import { showError, showSuccess } from "../../utils/toast";

const ResourceListPage = () => {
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
  } = useListFilters(STATUS_TABS, "status");

  const [deleteResource, setDeleteResource] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchResources = useCallback(
    async () => (await resourceApi.list({ page, limit: RESOURCE_ADMIN_PAGE_SIZE, keyword, status })).data,
    [page, keyword, status],
  );
  const { data, error, loading, reload } = useAsyncData(fetchResources);

  const resources = data?.items;
  const pageCount = data?.pagination.total_pages ?? 1;
  const isEmpty = resources?.length === 0;

  const askDelete = (resource) => {
    setDeleteResource(resource);
    setConfirming(true);
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await resourceApi.remove(deleteResource._id);
      showSuccess("Resource deleted successfully");

      // Deleting the only row of the last page would leave an empty page behind.
      if (resources?.length === 1 && page > 1) setPage(page - 1);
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
      <AdminHeader title="Resources">
        <Link to={ROUTES.RESOURCE.CREATE} className="admin-btn admin-btn--primary">
          <Plus size={17} />
          New resource
        </Link>
      </AdminHeader>

      <section className="admin-card">
        <AdminFilterBar
          tabs={STATUS_TABS}
          tab={status}
          counts={data?.counts}
          search={search}
          placeholder="Search title, description or tag…"
          onTabChange={setStatus}
          onSearchChange={setSearch}
        />

        {error && (
          <AdminMessage icon={CircleAlert} title="Unable to load resources" text={error.message}>
            <button type="button" className="admin-btn" onClick={reload}>
              Try again
            </button>
          </AdminMessage>
        )}

        {!error && isEmpty && (
          <AdminMessage
            icon={Library}
            title="No resources found"
            text={hasFilters ? "No resource matches these filters." : "Create your first resource to share it with visitors."}
          >
            {hasFilters && (
              <button type="button" className="admin-btn" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </AdminMessage>
        )}

        {!error && !isEmpty && <ResourceTable resources={resources} loading={loading} onDelete={askDelete} />}
      </section>

      {pageCount > 1 && (
        <CustomPagination page={page} pageCount={pageCount} onChange={(_, value) => setPage(value)} />
      )}

      <DialogDeleteAlert
        title="Delete resource"
        description={`Delete ${deleteResource?.title}? This cannot be undone.`}
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
};

export default ResourceListPage;
