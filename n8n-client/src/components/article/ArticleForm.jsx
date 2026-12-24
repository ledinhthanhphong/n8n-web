import { useFormik } from "formik";
import { Link } from "react-router-dom";

import { toArticlePayload } from "../../utils/article.util";
import { showError } from "../../utils/toast";
import { articleValidationSchema } from "../../validation/article.validation";
import ArticleContentFields from "./ArticleContentFields";
import ArticleFileField from "./ArticleFileField";
import ArticleFormSection from "./ArticleFormSection";
import ArticlePricingFields from "./ArticlePricingFields";
import ArticlePublishFields from "./ArticlePublishFields";

/** `onSubmit` receives the API payload; a rejection is shown to the user. */
const ArticleForm = ({ initialValues, submitLabel, cancelTo, onSubmit }) => {
  const form = useFormik({
    initialValues,
    validationSchema: articleValidationSchema,
    onSubmit: async (values) => {
      try {
        await onSubmit(toArticlePayload(articleValidationSchema.cast(values)));
      } catch (error) {
        showError(error?.message || "Failed to save article");
      }
    },
  });

  return (
    <form className="article-form" onSubmit={form.handleSubmit} noValidate>
      <div className="article-form__column">
        <ArticleContentFields form={form} />
        <ArticleFormSection title="Files">
          <ArticleFileField name="workflow" title="Workflow file" accept=".json" hint="n8n export, .json up to 5 MB" form={form} />
          <ArticleFileField name="image" title="Cover image" accept="image/*" hint="PNG, JPG or WebP up to 5 MB" form={form} />
        </ArticleFormSection>
      </div>

      <div className="article-form__column article-form__column--side">
        <ArticlePublishFields form={form} />
        <ArticlePricingFields form={form} />
        <div className="article-form__actions">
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

export default ArticleForm;
