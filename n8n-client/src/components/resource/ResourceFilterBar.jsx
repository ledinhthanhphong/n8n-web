import { LayoutGrid, Search, X } from "lucide-react";

import { RESOURCE_TYPES } from "../../configs/constants";

const ALL_TAB = { value: "", label: "All", icon: LayoutGrid };

const ResourceFilterBar = ({
  types = RESOURCE_TYPES,
  noun = "resources",
  type,
  search,
  stats,
  onTypeChange,
  onSearchChange,
}) => (
  <div className="resource-filter">
    <div className="home-container resource-filter__inner">
      <div className="resource-filter__tabs" role="group" aria-label="Filter by type">
        {[ALL_TAB, ...types].map((tab) => {
          const count = tab.value ? stats?.by_type[tab.value] : stats?.total;

          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={type === tab.value}
              onClick={() => onTypeChange(tab.value)}
            >
              <tab.icon size={15} />
              {tab.label}
              {count > 0 && <span>{count}</span>}
            </button>
          );
        })}
      </div>

      <div className="resource-filter__search">
        <Search size={16} aria-hidden />
        <input
          type="text"
          value={search}
          maxLength={100}
          placeholder={`Search ${noun}…`}
          aria-label={`Search ${noun}`}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        {search && (
          <button type="button" aria-label="Clear search" onClick={() => onSearchChange("")}>
            <X size={15} />
          </button>
        )}
      </div>
    </div>
  </div>
);

export default ResourceFilterBar;
