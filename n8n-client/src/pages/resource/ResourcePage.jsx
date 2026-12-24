import { useCallback } from "react";

import ResourceFilterBar from "../../components/resource/ResourceFilterBar";
import ResourceHero from "../../components/resource/ResourceHero";
import ResourceList from "../../components/resource/ResourceList";
import { RESOURCE_PAGE_SIZE, RESOURCE_TYPES, STATUS } from "../../configs/constants";
import useAsyncData from "../../hooks/useAsyncData";
import useListFilters from "../../hooks/useListFilters";
import { scrollToSection } from "../../utils/scroll.util";

import resourceApi from "../../api/resource.api";

const fetchStats = async () => (await resourceApi.getStats()).data;

const ResourcePage = () => {
  const { type, keyword, page, search, hasFilters, setSearch, setType, setPage, clearFilters } =
    useListFilters(RESOURCE_TYPES);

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
    setPage(value);
    scrollToSection("resource-list");
  };

  return (
    <div className="home-page resource-page">
      <ResourceHero stats={stats} />
      <ResourceFilterBar
        type={type}
        search={search}
        stats={stats}
        onTypeChange={setType}
        onSearchChange={setSearch}
      />
      <section id="resource-list" className="home-container resource-section" aria-label="Resources">
        <ResourceList
          data={data}
          loading={loading}
          error={error}
          page={page}
          hasFilters={hasFilters}
          onPageChange={handlePageChange}
          onClearFilters={clearFilters}
          onRetry={reload}
        />
      </section>
    </div>
  );
};

export default ResourcePage;
