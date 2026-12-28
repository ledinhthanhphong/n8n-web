import { useEffect } from "react";

const SITE_NAME = "N8N HUB";
const DESCRIPTION_LENGTH = 160;

/** Sets the title and description of the page, and restores the defaults when leaving it. */
const usePageMeta = (title, description) => {
  useEffect(() => {
    if (!title) return undefined;

    const meta = document.querySelector('meta[name="description"]');
    const previous = { title: document.title, description: meta?.content };

    document.title = `${title} | ${SITE_NAME}`;
    if (meta && description) {
      meta.content = description.replace(/\s+/g, " ").trim().slice(0, DESCRIPTION_LENGTH);
    }

    return () => {
      document.title = previous.title;
      if (meta) meta.content = previous.description;
    };
  }, [title, description]);
};

export default usePageMeta;
