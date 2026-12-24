import { useCallback, useState } from "react";
import { CircleAlert, Plus, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

import articleApi from "../../api/article.api";
import AdminFilterBar from "../../components/admin/AdminFilterBar";
import AdminHeader from "../../components/admin/AdminHeader";
import AdminMessage from "../../components/admin/AdminMessage";
import ArticleTable from "../../components/article/ArticleTable";
import DialogDeleteAlert from "../../components/dialog/DialogDeleteAlert";
import CustomPagination from "../../components/pagination/CustomPagination";
import { ARTICLE_PAGE_SIZE, ARTICLE_STATUS_TABS } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import useListFilters from "../../hooks/useListFilters";
import { showError, showSuccess } from "../../utils/toast";

const ArticleListPage = () => {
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
  } = useListFilters(ARTICLE_STATUS_TABS, "status");

  const [deleteArticle, setDeleteArticle] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchArticles = useCallback(
    () => articleApi.list({ page, limit: ARTICLE_PAGE_SIZE, search: keyword, status }),
    [page, keyword, status],
  );
  const { data, error, loading, reload } = useAsyncData(fetchArticles);

  const articles = data?.posts;
  const pageCount = Math.ceil((data?.total ?? 0) / ARTICLE_PAGE_SIZE);
  const isEmpty = articles?.length === 0;

  const askDelete = (article) => {
    setDeleteArticle(article);
    setConfirming(true);
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await articleApi.remove(deleteArticle._id);
      showSuccess("Article deleted successfully");

      // Deleting the only row of the last page would leave an empty page behind.
      if (articles?.length === 1 && page > 1) setPage(page - 1);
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
      <AdminHeader title="Articles">
        <Link to={ROUTES.ARTICLE.CREATE} className="admin-btn admin-btn--primary">
          <Plus size={17} />
          New article
        </Link>
      </AdminHeader>

      <section className="admin-card">
        <AdminFilterBar
          tabs={ARTICLE_STATUS_TABS}
          tab={status}
          counts={data?.counts}
          search={search}
          placeholder="Search by title…"
          onTabChange={setStatus}
          onSearchChange={setSearch}
        />

        {error && (
          <AdminMessage icon={CircleAlert} title="Unable to load articles" text={error.message}>
            <button type="button" className="admin-btn" onClick={reload}>
              Try again
            </button>
          </AdminMessage>
        )}

        {!error && isEmpty && (
          <AdminMessage
            icon={Workflow}
            title="No articles found"
            text={hasFilters ? "No article matches these filters." : "Create your first workflow to start selling."}
          >
            {hasFilters && (
              <button type="button" className="admin-btn" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </AdminMessage>
        )}

        {!error && !isEmpty && <ArticleTable articles={articles} loading={loading} onDelete={askDelete} />}
      </section>

      {pageCount > 1 && (
        <CustomPagination page={page} pageCount={pageCount} onChange={(_, value) => setPage(value)} />
      )}

      <DialogDeleteAlert
        title="Delete article"
        description={`Delete ${deleteArticle?.title}? This cannot be undone.`}
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
};

export default ArticleListPage;
