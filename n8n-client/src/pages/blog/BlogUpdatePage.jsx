import { useCallback, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import blogApi from "../../api/blog.api";
import AdminHeader from "../../components/admin/AdminHeader";
import BlogForm from "../../components/blog/BlogForm";
import { STATUS } from "../../configs/constants";
import { ROUTES, ROUTES_GEN } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import { toBlogFormValues } from "../../utils/blog.util";
import { showError, showSuccess } from "../../utils/toast";
import { LoadingPage } from "../bases/LoadingPage";

const BlogUpdatePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const listPath = `${ROUTES.BLOG_ADMIN.LIST}${state?.listSearch ?? ""}`;

  const fetchFormValues = useCallback(async () => toBlogFormValues((await blogApi.getById(id)).data), [id]);
  const { data: initialValues, error, loading } = useAsyncData(fetchFormValues);

  useEffect(() => {
    if (!error) return;
    showError(error.message || "Unable to load this post");
    navigate(ROUTES.BLOG_ADMIN.LIST, { replace: true });
  }, [error, navigate]);

  const handleSubmit = async (payload) => {
    await blogApi.update(id, payload);
    showSuccess("Post updated successfully");
    navigate(listPath);
  };

  if (loading || error) return <LoadingPage />;

  return (
    <div className="admin-page">
      <AdminHeader title="Edit post" text={initialValues.title}>
        {initialValues.status === STATUS.PUBLISHED && (
          <a
            href={ROUTES_GEN.blogDetail(initialValues.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="admin-btn"
          >
            <ExternalLink size={16} />
            View page
          </a>
        )}
      </AdminHeader>
      <BlogForm
        key={id}
        initialValues={initialValues}
        submitLabel="Save changes"
        cancelTo={listPath}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default BlogUpdatePage;
