import { Sparkles } from "lucide-react";

import { slugify } from "../../utils/slugify";
import AdminFormSection from "../admin/AdminFormSection";
import FormQuoteField from "../form/FormQuoteField";

const ResourceContentFields = ({ form }) => {
  const { title, slug } = form.values;
  const titleSlug = slugify(title);

  // A new resource's slug follows the title until it is edited; a saved slug may already be linked to.
  const handleTitleChange = ({ target }) => {
    const followsTitle = !form.initialValues.slug && slug === titleSlug;

    form.setValues({
      ...form.values,
      title: target.value,
      slug: followsTitle ? slugify(target.value) : slug,
    });
  };

  return (
    <AdminFormSection title="Content">
      <FormQuoteField
        id="title"
        title="Title"
        placeholder="Getting started with n8n webhooks"
        form={{ ...form, handleChange: handleTitleChange }}
      />
      <FormQuoteField
        id="slug"
        title="Slug"
        placeholder="getting-started-with-n8n-webhooks"
        autoComplete="off"
        form={form}
        endAdornment={
          <button
            type="button"
            className="admin-form__generate"
            disabled={!titleSlug || titleSlug === slug}
            onClick={() => form.setFieldValue("slug", titleSlug)}
          >
            <Sparkles size={15} />
            Generate
          </button>
        }
      />
      <FormQuoteField
        id="description"
        title="Description"
        placeholder="A short summary shown on the resource card"
        multiline
        minRows={3}
        form={form}
      />
      <FormQuoteField
        id="content"
        title="Content"
        placeholder="Write the full resource here…"
        multiline
        minRows={10}
        form={form}
      />
    </AdminFormSection>
  );
};

export default ResourceContentFields;
