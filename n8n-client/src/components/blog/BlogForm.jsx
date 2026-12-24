import { useFormik } from "formik";
import { Link } from "react-router-dom";

import { BLOG_MAX_TAGS, BLOG_TYPES } from "../../configs/constants";
import { toThumbnailPayload } from "../../utils/blog-resource.util";
import { showError } from "../../utils/toast";
import blogValidationSchema from "../../validation/blog.validation";
import AdminCoverFields from "../admin/AdminCoverFields";
import AdminFormSection from "../admin/AdminFormSection";
import AdminPublishFields from "../admin/AdminPublishFields";
import AdminTypePicker from "../admin/AdminTypePicker";
import FormTagsInput from "../form/FormTagsInput";
import BlogContentFields from "./BlogContentFields";
import BlogSeoFields from "./BlogSeoFields";

/** `onSubmit` receives the API payload; a rejection is shown to the user. */
const BlogForm = ({ initialValues, submitLabel, cancelTo, onSubmit }) => {
  const form = useFormik({
    initialValues,
    validationSchema: blogValidationSchema,
    onSubmit: async (values, { setFieldError }) => {
      try {
        await onSubmit(toThumbnailPayload(blogValidationSchema.cast(values)));
      } catch (error) {
        const message = error?.message || "Failed to save post";

        if (message.toLowerCase().includes("slug")) setFieldError("slug", message);
        showError(message);
      }
    },
  });

  return (
    <form className="admin-form" onSubmit={form.handleSubmit} noValidate>
      <div className="admin-form__column">
        <BlogContentFields form={form} />
        <AdminFormSection title="Classification">
          <AdminTypePicker types={BLOG_TYPES} form={form} />
          <FormTagsInput id="tags" title="Tags" placeholder="Add a tag" maxTags={BLOG_MAX_TAGS} form={form} />
        </AdminFormSection>
        <AdminFormSection title="Cover">
          <AdminCoverFields form={form} />
        </AdminFormSection>
        <BlogSeoFields form={form} />
      </div>

      <div className="admin-form__column admin-form__column--side">
        <AdminPublishFields text="Visible on the blog." form={form} />
        <div className="admin-form__actions">
          <Link to={cancelTo} className="admin-btn">
            Cancel
          </Link>
          <button type="submit" className="admin-btn admin-btn--primary" disabled={!form.dirty || form.isSubmitting}>
            {form.isSubmitting ? "Saving..." : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
};

export default BlogForm;
