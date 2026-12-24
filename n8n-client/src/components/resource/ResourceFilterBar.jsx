import { LayoutGrid, Search, X } from "lucide-react";

import { RESOURCE_TYPES } from "../../configs/constants";

const TABS = [{ value: "", label: "All", icon: LayoutGrid }, ...RESOURCE_TYPES];

const ResourceFilterBar = ({ type, search, stats, onTypeChange, onSearchChange }) => (
  <div className="resource-filter">
    <div className="home-container resource-filter__inner">
      <div className="resource-filter__tabs" role="group" aria-label="Filter by type">
        {TABS.map((tab) => {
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
          placeholder="Search resources…"
          aria-label="Search resources"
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
