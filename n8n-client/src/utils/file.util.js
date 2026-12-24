export const isDataUrl = (url) => url.startsWith("data:");

/** The last path segment of a URL, readable when possible. */
export const getFileName = (url) => {
  if (isDataUrl(url)) return "Current image";

  const name = url.split("/").pop();

  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
};

/** `accept` uses the syntax of the file input attribute, such as "image/*" or ".json". */
export const isAcceptedFile = (file, accept) =>
  accept.split(",").some((rule) => {
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });
