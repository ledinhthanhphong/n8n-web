import AdminFormSection from "../admin/AdminFormSection";
import FormQuoteField from "../form/FormQuoteField";

const BlogSeoFields = ({ form }) => (
  <AdminFormSection title="Search engines">
    <FormQuoteField id="seo_title" title="SEO title" placeholder="AI automation with n8n: a case study" form={form} />
    <FormQuoteField
      id="seo_description"
      title="SEO description"
      placeholder="One or two sentences for search results"
      multiline
      minRows={3}
      form={form}
    />
  </AdminFormSection>
);

export default BlogSeoFields;
