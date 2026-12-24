import { Search, X } from "lucide-react";

const AdminFilterBar = ({ tabs, tab, counts, search, placeholder, onTabChange, onSearchChange }) => (
  <div className="admin-filter">
    <div className="admin-filter__tabs" role="group" aria-label="Filter by status">
      {tabs.map(({ value, label }) => (
        <button key={value} type="button" aria-pressed={tab === value} onClick={() => onTabChange(value)}>
          {label}
          {counts && <span>{counts[value || "all"]}</span>}
        </button>
      ))}
    </div>

    <div className="admin-filter__search">
      <Search size={16} aria-hidden />
      <input
        type="text"
        value={search}
        maxLength={100}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      {search && (
        <button type="button" aria-label="Clear search" onClick={() => onSearchChange("")}>
          <X size={15} />
        </button>
      )}
    </div>
  </div>
);

export default AdminFilterBar;
