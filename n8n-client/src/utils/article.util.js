import { ARTICLE_INITIAL_VALUES } from "../configs/constants";

const HTML_PATTERN = /<\/?[a-z][^>]*>|&[a-z]+;/i;
const LINE_END_PATTERN = /<br\s*\/?>|<\/(?:p|li|h[1-6])>/gi;

/** Descriptions saved by the old rich text editor may still contain HTML. */
export const toPlainText = (value = "") => {
  if (!HTML_PATTERN.test(value)) return value;

  const html = value.replace(LINE_END_PATTERN, "$&\n");
  return new DOMParser().parseFromString(html, "text/html").body.textContent.trim();
};

export const formatUsd = (value) => `$${(Number(value) || 0).toFixed(2)}`;

export const getFinalPrice = (price, discount) => {
  const percent = Math.min(Math.max(Number(discount) || 0, 0), 100);
  return (Number(price) || 0) * (1 - percent / 100);
};

export const getFileName = (url) => decodeURIComponent(url.split("/").pop());

export const toArticleFormValues = (article) => ({
  ...Object.fromEntries(
    Object.entries(ARTICLE_INITIAL_VALUES).map(([key, fallback]) => [key, article[key] ?? fallback]),
  ),
  description: toPlainText(article.description),
});

/** `image` and `workflow` hold the saved URLs, so they are sent only when a new file replaces them. */
export const toArticlePayload = ({ image_file: image, workflow_file: workflow, ...values }) => {
  const formData = new FormData();
  Object.entries({ ...values, image, workflow }).forEach(([key, value]) => {
    if (value !== null && value !== undefined) formData.append(key, value);
  });

  return formData;
};
