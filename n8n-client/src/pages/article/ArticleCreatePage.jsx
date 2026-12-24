import { useNavigate } from "react-router-dom";

import articleApi from "../../api/article.api";
import AdminHeader from "../../components/admin/AdminHeader";
import ArticleForm from "../../components/article/ArticleForm";
import { ARTICLE_INITIAL_VALUES } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import { showSuccess } from "../../utils/toast";

const ArticleCreatePage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (payload) => {
    await articleApi.create(payload);
    showSuccess("Article created successfully");
    navigate(ROUTES.ARTICLE.LIST);
  };

  return (
    <div className="admin-page">
      <AdminHeader title="New article" />
      <ArticleForm
        initialValues={ARTICLE_INITIAL_VALUES}
        submitLabel="Create article"
        cancelTo={ROUTES.ARTICLE.LIST}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ArticleCreatePage;
