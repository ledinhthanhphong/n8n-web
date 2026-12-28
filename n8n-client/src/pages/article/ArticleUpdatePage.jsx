import { useCallback, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import articleApi from "../../api/article.api";
import AdminHeader from "../../components/admin/AdminHeader";
import ArticleForm from "../../components/article/ArticleForm";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import { toArticleFormValues } from "../../utils/article.util";
import { showError, showSuccess } from "../../utils/toast";
import { LoadingPage } from "../bases/LoadingPage";

const ArticleUpdatePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const listPath = `${ROUTES.ARTICLE.LIST}${state?.listSearch ?? ""}`;

  const fetchFormValues = useCallback(async () => toArticleFormValues((await articleApi.getById(id)).data), [id]);
  const { data: initialValues, error, loading } = useAsyncData(fetchFormValues);

  useEffect(() => {
    if (!error) return;
    showError(error.message || "Unable to load this workflow");
    navigate(ROUTES.ARTICLE.LIST, { replace: true });
  }, [error, navigate]);

  const handleSubmit = async (payload) => {
    await articleApi.update(id, payload);
    showSuccess("Workflow updated successfully");
    navigate(listPath);
  };

  if (loading || error) return <LoadingPage />;

  return (
    <div className="admin-page">
      <AdminHeader title="Edit workflow" text={initialValues.title} />
      <ArticleForm
        key={id}
        initialValues={initialValues}
        submitLabel="Save changes"
        cancelTo={listPath}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ArticleUpdatePage;
