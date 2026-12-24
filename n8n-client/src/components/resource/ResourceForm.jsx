import { useFormik } from "formik";
import { Link } from "react-router-dom";

import { toThumbnailPayload } from "../../utils/blog-resource.util";
import { showError } from "../../utils/toast";
import resourceValidationSchema from "../../validation/resource.validation";
import AdminPublishFields from "../admin/AdminPublishFields";
import ResourceClassificationFields from "./ResourceClassificationFields";
import ResourceContentFields from "./ResourceContentFields";
import ResourceMediaFields from "./ResourceMediaFields";

/** `onSubmit` receives the API payload; a rejection is shown to the user. */
const ResourceForm = ({ initialValues, submitLabel, cancelTo, onSubmit }) => {
  const form = useFormik({
    initialValues,
    validationSchema: resourceValidationSchema,
    onSubmit: async (values, { setFieldError }) => {
      try {
        await onSubmit(toThumbnailPayload(resourceValidationSchema.cast(values)));
      } catch (error) {
        const message = error?.message || "Failed to save resource";

        if (message.toLowerCase().includes("slug")) setFieldError("slug", message);
        showError(message);
      }
    },
  });

  return (
    <form className="admin-form" onSubmit={form.handleSubmit} noValidate>
      <div className="admin-form__column">
        <ResourceContentFields form={form} />
        <ResourceClassificationFields form={form} />
        <ResourceMediaFields form={form} />
      </div>

      <div className="admin-form__column admin-form__column--side">
        <AdminPublishFields text="Visible on the resources page." form={form} />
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

export default ResourceForm;
