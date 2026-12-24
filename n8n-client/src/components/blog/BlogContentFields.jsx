import AdminFormSection from "../admin/AdminFormSection";
import AdminTitleFields from "../admin/AdminTitleFields";
import FormQuoteField from "../form/FormQuoteField";

const BlogContentFields = ({ form }) => (
  <AdminFormSection title="Content">
    <AdminTitleFields example="How AI automation saved 40 hours per week" form={form} />
    <FormQuoteField
      id="excerpt"
      title="Excerpt"
      placeholder="A short summary shown in the blog list"
      multiline
      minRows={3}
      form={form}
    />
    <FormQuoteField
      id="content"
      title="Content"
      placeholder="Write the full post here…"
      multiline
      minRows={14}
      form={form}
    />
  </AdminFormSection>
);

export default BlogContentFields;
