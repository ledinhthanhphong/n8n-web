import { useCallback, useState } from "react";
import { CircleAlert, Newspaper, Plus } from "lucide-react";
import { Link } from "react-router-dom";

import blogApi from "../../api/blog.api";
import AdminFilterBar from "../../components/admin/AdminFilterBar";
import AdminHeader from "../../components/admin/AdminHeader";
import AdminMessage from "../../components/admin/AdminMessage";
import DialogDeleteAlert from "../../components/dialog/DialogDeleteAlert";
import CustomPagination from "../../components/pagination/CustomPagination";
import BlogTable from "../../components/blog/BlogTable";
import { BLOG_ADMIN_PAGE_SIZE, STATUS_TABS } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import useListFilters from "../../hooks/useListFilters";
import { showError, showSuccess } from "../../utils/toast";

const BlogListPage = () => {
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

  const [deleteBlog, setDeleteBlog] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchBlogs = useCallback(
    async () => (await blogApi.list({ page, limit: BLOG_ADMIN_PAGE_SIZE, keyword, status })).data,
    [page, keyword, status],
  );
  const { data, error, loading, reload } = useAsyncData(fetchBlogs);

  const blogs = data?.items;
  const pageCount = data?.pagination.total_pages ?? 1;
  const isEmpty = blogs?.length === 0;

  const askDelete = (blog) => {
    setDeleteBlog(blog);
    setConfirming(true);
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await blogApi.remove(deleteBlog._id);
      showSuccess("Post deleted successfully");

      // Deleting the only row of the last page would leave an empty page behind.
      if (blogs?.length === 1 && page > 1) setPage(page - 1);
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
      <AdminHeader title="Blog posts">
        <Link to={ROUTES.BLOG_ADMIN.CREATE} className="admin-btn admin-btn--primary">
          <Plus size={17} />
          New post
        </Link>
      </AdminHeader>

      <section className="admin-card">
        <AdminFilterBar
          tabs={STATUS_TABS}
          tab={status}
          counts={data?.counts}
          search={search}
          placeholder="Search title, excerpt or tag…"
          onTabChange={setStatus}
          onSearchChange={setSearch}
        />

        {error && (
          <AdminMessage icon={CircleAlert} title="Unable to load posts" text={error.message}>
            <button type="button" className="admin-btn" onClick={reload}>
              Try again
            </button>
          </AdminMessage>
        )}

        {!error && isEmpty && (
          <AdminMessage
            icon={Newspaper}
            title="No posts found"
            text={hasFilters ? "No post matches these filters." : "Create your first post to share it with readers."}
          >
            {hasFilters && (
              <button type="button" className="admin-btn" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </AdminMessage>
        )}

        {!error && !isEmpty && <BlogTable blogs={blogs} loading={loading} onDelete={askDelete} />}
      </section>

      {pageCount > 1 && (
        <CustomPagination page={page} pageCount={pageCount} onChange={(_, value) => setPage(value)} />
      )}

      <DialogDeleteAlert
        title="Delete post"
        description={`Delete ${deleteBlog?.title}? This cannot be undone.`}
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
};

export default BlogListPage;
