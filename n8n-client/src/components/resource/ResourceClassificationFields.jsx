import { RESOURCE_MAX_TAGS, RESOURCE_TYPES } from "../../configs/constants";
import AdminFormSection from "../admin/AdminFormSection";
import AdminTypePicker from "../admin/AdminTypePicker";
import FormTagsInput from "../form/FormTagsInput";

const ResourceClassificationFields = ({ form }) => (
  <AdminFormSection title="Classification">
    <AdminTypePicker types={RESOURCE_TYPES} form={form} />
    <FormTagsInput id="tags" title="Tags" placeholder="Add a tag" maxTags={RESOURCE_MAX_TAGS} form={form} />
  </AdminFormSection>
);

export default ResourceClassificationFields;
