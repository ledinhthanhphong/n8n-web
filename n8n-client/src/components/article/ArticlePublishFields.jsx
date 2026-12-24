import { Switch } from "@mui/material";

import { BADGE_OPTIONS, STATUS } from "../../configs/constants";
import FormQuoteSelect from "../form/FormQuoteSelect";
import ArticleFormSection from "./ArticleFormSection";

const ArticlePublishFields = ({ form }) => (
  <ArticleFormSection title="Publishing">
    <label className="admin-switch">
      <span>
        <strong>Published</strong>
        Visible in the marketplace.
      </span>
      <Switch
        color="secondary"
        name="status"
        checked={form.values.status === STATUS.PUBLISHED}
        onChange={(_, checked) => form.setFieldValue("status", checked ? STATUS.PUBLISHED : STATUS.DRAFT)}
      />
    </label>

    <label className="admin-switch">
      <span>
        <strong>Featured</strong>
        Highlight this workflow.
      </span>
      <Switch color="secondary" name="featured" checked={form.values.featured} onChange={form.handleChange} />
    </label>

    <FormQuoteSelect id="badge" title="Badge" data={BADGE_OPTIONS} menuClassName="admin-menu" form={form} />
  </ArticleFormSection>
);

export default ArticlePublishFields;
