import { FileText } from "lucide-react";

import FormLabelField from "../form/FormLabelField";
import ResourceFormSection from "./ResourceFormSection";

const BasicInformation = ({ formik }) => (
  <ResourceFormSection icon={FileText} title="Basic information">
    <FormLabelField id="title" title="Title" placeholder="Enter resource title" form={formik} />
    <FormLabelField id="slug" title="Slug" placeholder="resource-slug" form={formik} />
    <FormLabelField
      id="description"
      title="Description"
      placeholder="Short description"
      form={formik}
      multiline
      rows={3}
    />
    <FormLabelField
      id="content"
      title="Content"
      placeholder="Write resource content..."
      form={formik}
      multiline
      rows={8}
    />
  </ResourceFormSection>
);

export default BasicInformation;
