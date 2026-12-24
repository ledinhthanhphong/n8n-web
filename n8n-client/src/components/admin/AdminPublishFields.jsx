import { Switch } from "@mui/material";

import { STATUS } from "../../configs/constants";
import AdminFormSection from "./AdminFormSection";

const AdminPublishFields = ({ form, text }) => (
  <AdminFormSection title="Publishing">
    <label className="admin-switch">
      <span>
        <strong>Published</strong>
        {text}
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
        Pin to the top of listings.
      </span>
      <Switch color="secondary" name="is_featured" checked={form.values.is_featured} onChange={form.handleChange} />
    </label>
  </AdminFormSection>
);

export default AdminPublishFields;
