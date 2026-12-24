import { Link } from "lucide-react";

import FormLabelField from "../form/FormLabelField";
import ResourceFormSection from "./ResourceFormSection";

const LinksDownloads = ({ formik }) => (
  <ResourceFormSection icon={Link} title="Links & downloads">
    <div className="resource-form__columns">
      <FormLabelField
        id="download_url"
        title="Download URL"
        placeholder="https://example.com/download.json"
        form={formik}
      />
      <FormLabelField id="external_url" title="External URL" placeholder="https://docs.n8n.io" form={formik} />
    </div>
  </ResourceFormSection>
);

export default LinksDownloads;
