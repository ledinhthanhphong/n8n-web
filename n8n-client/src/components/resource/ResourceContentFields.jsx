import AdminFormSection from "../admin/AdminFormSection";
import AdminTitleFields from "../admin/AdminTitleFields";
import FormQuoteField from "../form/FormQuoteField";

const ResourceContentFields = ({ form }) => (
  <AdminFormSection title="Content">
    <AdminTitleFields example="Getting started with n8n webhooks" form={form} />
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

export default ResourceContentFields;
