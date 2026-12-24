import { FileText } from "lucide-react";

import { RESOURCE_INITIAL_VALUES, RESOURCE_TYPES } from "../configs/constants";

const FALLBACK_TYPE = { label: "Resource", icon: FileText, color: "#8b98ab" };

export const getResourceType = (value) =>
  RESOURCE_TYPES.find((type) => type.value === value) ?? FALLBACK_TYPE;

export const toResourceFormValues = (resource) =>
  Object.fromEntries(
    Object.entries(RESOURCE_INITIAL_VALUES).map(([key, fallback]) => [key, resource[key] ?? fallback]),
  );

// Sends multipart/form-data only when there is a file to upload.
export const toResourcePayload = ({ thumbnail_file: file, ...values }) => {
  if (!file) return values;

  const formData = new FormData();
  Object.entries({ ...values, tags: JSON.stringify(values.tags) }).forEach(([key, value]) => {
    if (key !== "thumbnail") formData.append(key, value);
  });
  formData.append("thumbnail", file);

  return formData;
};
