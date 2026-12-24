import { RESOURCE_MAX_TAGS, RESOURCE_TYPES } from "../../configs/constants";
import AdminFormSection from "../admin/AdminFormSection";
import FormTagsInput from "../form/FormTagsInput";

const ResourceClassificationFields = ({ form }) => (
  <AdminFormSection title="Classification">
    <div role="group" aria-labelledby="resource-type-label">
      <span id="resource-type-label" className="quote-field__label">
        Type
      </span>
      <div className="resource-types">
        {RESOURCE_TYPES.map((type) => (
          <button
            key={type.value}
            type="button"
            aria-pressed={form.values.type === type.value}
            onClick={() => form.setFieldValue("type", type.value)}
          >
            <type.icon size={17} />
            {type.label}
          </button>
        ))}
      </div>
    </div>

    <FormTagsInput id="tags" title="Tags" placeholder="Add a tag" maxTags={RESOURCE_MAX_TAGS} form={form} />
  </AdminFormSection>
);

export default ResourceClassificationFields;
