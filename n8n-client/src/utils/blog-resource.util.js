export const formatDate = (date, locale = "vi-VN") => {
  if (!date) return "";

  return new Date(date).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
