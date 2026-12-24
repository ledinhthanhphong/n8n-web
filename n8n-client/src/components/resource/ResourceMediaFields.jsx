import AdminFileField from "../admin/AdminFileField";
import AdminFormSection from "../admin/AdminFormSection";
import FormQuoteField from "../form/FormQuoteField";

const ResourceMediaFields = ({ form }) => (
  <AdminFormSection title="Cover & links">
    <AdminFileField
      name="thumbnail"
      title="Cover image"
      accept="image/png,image/jpeg,image/webp"
      hint="PNG, JPG or WebP up to 5 MB"
      form={form}
    />
    {/* An uploaded file replaces the URL. */}
    {!form.values.thumbnail_file && (
      <FormQuoteField
        id="thumbnail"
        type="url"
        title="Or use an image URL"
        placeholder="https://example.com/cover.png"
        form={form}
      />
    )}
    <div className="admin-form__row admin-form__row--stack">
      <FormQuoteField
        id="download_url"
        type="url"
        title="Download URL"
        placeholder="https://example.com/workflow.json"
        form={form}
      />
      <FormQuoteField
        id="external_url"
        type="url"
        title="External URL"
        placeholder="https://docs.n8n.io"
        form={form}
      />
    </div>
  </AdminFormSection>
);

export default ResourceMediaFields;
