import { Button } from "@mui/material";
import { useFormik } from "formik";

import { showError } from "../../utils/toast";
import { toResourcePayload } from "../../utils/resource.util";
import resourceValidationSchema from "../../validation/resource.validation";
import RouteBreadcrumbs from "../common/RouteBreadcrumbs";
import BasicInformation from "./BasicInformation";
import Classification from "./Classification";
import LinksDownloads from "./LinksDownloads";
import Thumbnail from "./Thumbnail";

/** `onSubmit` receives the API payload; a rejection is shown to the user. */
const ResourceForm = ({ initialValues, submitLabel, onSubmit }) => {
  const formik = useFormik({
    initialValues,
    validationSchema: resourceValidationSchema,
    onSubmit: async (values, { setFieldError }) => {
      try {
        await onSubmit(toResourcePayload(resourceValidationSchema.cast(values)));
      } catch (error) {
        const message = error?.message || "Failed to save resource";

        if (message.toLowerCase().includes("slug")) setFieldError("slug", message);
        showError(message);
      }
    },
  });

  return (
    <form className="resource-form" onSubmit={formik.handleSubmit} noValidate>
      <RouteBreadcrumbs />
      <BasicInformation formik={formik} />
      <Classification formik={formik} />
      <Thumbnail formik={formik} />
      <LinksDownloads formik={formik} />
      <Button
        type="submit"
        variant="contained"
        size="large"
        className="resource-form__submit"
        disabled={formik.isSubmitting}
      >
        {formik.isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
};

export default ResourceForm;
