import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import useDebouncedSearch from "./useDebouncedSearch";

/**
 * Type, keyword and page of a listing. `typeKey` is the URL parameter that holds the type.
 * They live in the URL, so they survive a reload or coming back from a detail page.
 */
const useListFilters = (types, typeKey = "type") => {
  const [searchParams, setSearchParams] = useSearchParams();
  const typeParam = searchParams.get(typeKey);
  const type = types.some((item) => item.value === typeParam) ? typeParam : "";
  const keyword = searchParams.get("search") ?? "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  const updateParams = useCallback(
    (changes) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
          return next;
        },
        { replace: true, preventScrollReset: true },
      );
    },
    [setSearchParams],
  );

  const commitSearch = useCallback((value) => updateParams({ search: value, page: null }), [updateParams]);
  const [search, setSearch] = useDebouncedSearch(keyword, commitSearch);

  const clearFilters = () => {
    setSearch("");
    updateParams({ [typeKey]: null, search: null, page: null });
  };

  return {
    type,
    keyword,
    page,
    search,
    hasFilters: Boolean(type || keyword || page > 1),
    setSearch,
    setType: (value) => updateParams({ [typeKey]: value, page: null }),
    setPage: (value) => updateParams({ page: value > 1 ? value : null }),
    showKeyword: (value) => updateParams({ [typeKey]: null, search: value, page: null }),
    clearFilters,
  };
};

export default useListFilters;
