import { useNavigate } from "react-router-dom";

import blogApi from "../../api/blog.api";
import AdminHeader from "../../components/admin/AdminHeader";
import BlogForm from "../../components/blog/BlogForm";
import { BLOG_INITIAL_VALUES } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import { showSuccess } from "../../utils/toast";

const BlogCreatePage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (payload) => {
    await blogApi.create(payload);
    showSuccess("Post created successfully");
    navigate(ROUTES.BLOG_ADMIN.LIST);
  };

  return (
    <div className="admin-page">
      <AdminHeader title="New post" />
      <BlogForm
        initialValues={BLOG_INITIAL_VALUES}
        submitLabel="Create post"
        cancelTo={ROUTES.BLOG_ADMIN.LIST}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default BlogCreatePage;
