import AdminCoverFields from "../admin/AdminCoverFields";
import AdminFormSection from "../admin/AdminFormSection";
import FormQuoteField from "../form/FormQuoteField";

const ResourceMediaFields = ({ form }) => (
  <AdminFormSection title="Cover & links">
    <AdminCoverFields form={form} />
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
