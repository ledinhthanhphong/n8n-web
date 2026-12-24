import { Switch } from "@mui/material";
import { Tag } from "lucide-react";

import { RESOURCE_STATUS_OPTIONS, RESOURCE_TYPES } from "../../configs/constants";
import FormSelect from "../form/FormSelect";
import FormTagsInput from "../form/FormTagsInput";
import ResourceFormSection from "./ResourceFormSection";

const STATUS_OPTIONS = RESOURCE_STATUS_OPTIONS.map(({ value, label }) => ({ value, title: label }));

const Classification = ({ formik }) => {
  const { type, is_featured: isFeatured } = formik.values;

  return (
    <ResourceFormSection icon={Tag} title="Classification">
      <div role="group" aria-labelledby="resource-type-label">
        <p id="resource-type-label" className="resource-form__label">
          Type
        </p>
        <div className="resource-form__types">
          {RESOURCE_TYPES.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={type === item.value}
              onClick={() => formik.setFieldValue("type", item.value)}
            >
              <item.icon size={17} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="resource-form__label">Tags</p>
        <FormTagsInput id="tags" form={formik} placeholder="Type a tag and press Enter" />
      </div>

      <FormSelect id="status" title="Status" form={formik} data={STATUS_OPTIONS} />

      <label className="resource-form__switch">
        <span>
          <strong>Featured resource</strong>
          Pin this resource to the top of listings
        </span>
        <Switch name="is_featured" checked={isFeatured} onChange={formik.handleChange} />
      </label>
    </ResourceFormSection>
  );
};

export default Classification;
