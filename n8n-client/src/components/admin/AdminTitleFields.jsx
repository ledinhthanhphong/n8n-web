import { Sparkles } from "lucide-react";

import { slugify } from "../../utils/slugify";
import FormQuoteField from "../form/FormQuoteField";

/** Title and slug fields; `example` is a sample title for the placeholders. */
const AdminTitleFields = ({ example, form }) => {
  const { title, slug } = form.values;
  const titleSlug = slugify(title);

  // A new entry's slug follows the title until it is edited; a saved slug may already be linked to.
  const handleTitleChange = ({ target }) => {
    const followsTitle = !form.initialValues.slug && slug === titleSlug;

    form.setValues({
      ...form.values,
      title: target.value,
      slug: followsTitle ? slugify(target.value) : slug,
    });
  };

  return (
    <>
      <FormQuoteField
        id="title"
        title="Title"
        placeholder={example}
        form={{ ...form, handleChange: handleTitleChange }}
      />
      <FormQuoteField
        id="slug"
        title="Slug"
        placeholder={slugify(example)}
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
    </>
  );
};

export default AdminTitleFields;
