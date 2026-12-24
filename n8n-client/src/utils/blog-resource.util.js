export const formatDate = (date, locale = "vi-VN") => {
  if (!date) return "";

  return new Date(date).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

// Sends multipart/form-data only when there is a file to upload.
export const toThumbnailPayload = ({ thumbnail_file: file, ...values }) => {
  if (!file) return values;

  const formData = new FormData();
  Object.entries({ ...values, tags: JSON.stringify(values.tags) }).forEach(([key, value]) => {
    if (key !== "thumbnail") formData.append(key, value);
  });
  formData.append("thumbnail", file);

  return formData;
};
