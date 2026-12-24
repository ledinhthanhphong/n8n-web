import { useEffect, useState } from "react";

/**
 * Local input text for a `keyword` that lives in the URL.
 * Typing calls `onCommit` after `delay`; a keyword changed from outside replaces the text.
 * `onCommit` must be stable, so wrap it in useCallback.
 */
const useDebouncedSearch = (keyword, onCommit, delay = 300) => {
  const [search, setSearch] = useState(keyword);
  const [syncedKeyword, setSyncedKeyword] = useState(keyword);
  const [committed, setCommitted] = useState(keyword);

  if (keyword !== syncedKeyword) {
    setSyncedKeyword(keyword);

    // Our own commit must not overwrite what was typed since.
    if (keyword !== committed) {
      setCommitted(keyword);
      setSearch(keyword);
    }
  }

  useEffect(() => {
    const nextKeyword = search.trim();
    if (nextKeyword === keyword) return undefined;

    const timer = setTimeout(() => {
      setCommitted(nextKeyword);
      onCommit(nextKeyword);
    }, delay);
    return () => clearTimeout(timer);
  }, [search, keyword, onCommit, delay]);

  return [search, setSearch];
};

export default useDebouncedSearch;
