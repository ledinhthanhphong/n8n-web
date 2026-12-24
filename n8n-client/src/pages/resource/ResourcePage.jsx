import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import ResourceFilterBar from "../../components/resource/ResourceFilterBar";
import ResourceHero from "../../components/resource/ResourceHero";
import ResourceList from "../../components/resource/ResourceList";
import { RESOURCE_PAGE_SIZE, RESOURCE_TYPES, STATUS } from "../../configs/constants";
import useAsyncData from "../../hooks/useAsyncData";
import { scrollToSection } from "../../utils/scroll.util";

import resourceApi from "../../api/resource.api";

const SEARCH_DELAY = 300;

const fetchStats = async () => (await resourceApi.getStats()).data;

const ResourcePage = () => {
  // Filters live in the URL, so they survive a reload or coming back from a detail page.
  const [searchParams, setSearchParams] = useSearchParams();
  const typeParam = searchParams.get("type");
  const type = RESOURCE_TYPES.some((item) => item.value === typeParam) ? typeParam : "";
  const keyword = searchParams.get("search") ?? "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  const [search, setSearch] = useState(keyword);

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

  useEffect(() => {
    const nextKeyword = search.trim();
    if (nextKeyword === keyword) return undefined;

    const timer = setTimeout(() => updateParams({ search: nextKeyword, page: null }), SEARCH_DELAY);
    return () => clearTimeout(timer);
  }, [search, keyword, updateParams]);

  const fetchResources = useCallback(async () => {
    const response = await resourceApi.list({
      status: STATUS.PUBLISHED,
      sort: "featured",
      limit: RESOURCE_PAGE_SIZE,
      type,
      keyword,
      page,
    });
    return response.data;
  }, [type, keyword, page]);

  const { data: stats } = useAsyncData(fetchStats);
  const { data, error, loading, reload } = useAsyncData(fetchResources);

  const handlePageChange = (value) => {
    updateParams({ page: value > 1 ? value : null });
    scrollToSection("resource-list");
  };

  const handleClearFilters = () => {
    setSearch("");
    updateParams({ type: null, search: null, page: null });
  };

  return (
    <div className="home-page resource-page">
      <ResourceHero stats={stats} />
      <ResourceFilterBar
        type={type}
        search={search}
        stats={stats}
        onTypeChange={(value) => updateParams({ type: value, page: null })}
        onSearchChange={setSearch}
      />
      <section id="resource-list" className="home-container resource-section" aria-label="Resources">
        <ResourceList
          data={data}
          loading={loading}
          error={error}
          page={page}
          hasFilters={Boolean(type || keyword || page > 1)}
          onPageChange={handlePageChange}
          onClearFilters={handleClearFilters}
          onRetry={reload}
        />
      </section>
    </div>
  );
};

export default ResourcePage;
