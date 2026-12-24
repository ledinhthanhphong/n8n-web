import { showError, showSuccess } from "./toast";

/** Opens the native share sheet, or copies the link where there is none. */
export const shareLink = async (title, url) => {
  if (navigator.share) {
    // Rejects when the user closes the sheet, which is not an error.
    await navigator.share({ title, url }).catch(() => {});
    return;
  }

  try {
    await navigator.clipboard.writeText(url);
    showSuccess("Link copied");
  } catch {
    showError("Couldn't copy the link");
  }
};
