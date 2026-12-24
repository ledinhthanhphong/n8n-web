import { Button } from "@mui/material";
import { Image, ImagePlus } from "lucide-react";
import { useEffect, useState } from "react";

import { showError } from "../../utils/toast";
import FormLabelField from "../form/FormLabelField";
import ResourceFormSection from "./ResourceFormSection";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const Thumbnail = ({ formik }) => {
  const { thumbnail, thumbnail_file: file } = formik.values;
  const [filePreview, setFilePreview] = useState("");
  const [failedSrc, setFailedSrc] = useState("");

  useEffect(() => () => URL.revokeObjectURL(filePreview), [filePreview]);

  const previewSrc = file ? filePreview : thumbnail.trim();

  const handleUrlChange = (event) => {
    formik.handleChange(event);
    formik.setFieldValue("thumbnail_file", null);
  };

  const handleFileChange = (event) => {
    const selected = event.target.files?.[0];
    event.target.value = "";
    if (!selected) return;

    if (selected.size > MAX_FILE_SIZE) {
      showError("Image must not exceed 5 MB");
      return;
    }

    setFilePreview(URL.createObjectURL(selected));
    formik.setFieldValue("thumbnail_file", selected);
    formik.setFieldValue("thumbnail", "");
  };

  return (
    <ResourceFormSection icon={Image} title="Thumbnail">
      <div className="resource-form__thumbnail">
        <div className="resource-form__preview">
          {previewSrc && previewSrc !== failedSrc ? (
            <img src={previewSrc} alt="Thumbnail preview" onError={() => setFailedSrc(previewSrc)} />
          ) : (
            <Image size={20} />
          )}
        </div>

        <div className="resource-form__upload">
          <FormLabelField
            id="thumbnail"
            title="Thumbnail URL"
            placeholder="https://example.com/image.png"
            form={formik}
            onChange={handleUrlChange}
          />
          <Button component="label" variant="outlined" startIcon={<ImagePlus size={16} />}>
            Upload image
            <input hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFileChange} />
          </Button>
          {file && <span className="resource-form__file">{file.name}</span>}
        </div>
      </div>
    </ResourceFormSection>
  );
};

export default Thumbnail;
