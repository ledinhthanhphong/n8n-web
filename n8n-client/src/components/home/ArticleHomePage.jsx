import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Box, Button, InputBase, MenuItem, Select, Typography } from "@mui/material";
import { RefreshCw, Search, SearchX, X } from "lucide-react";

import articleApi from "../../api/article.api";
import {
  CATEGORY_ALL,
  STATUS,
  WORKFLOW_PAGE_SIZE,
  WORKFLOW_SORT_OPTIONS,
  categoryLabel,
} from "../../configs/constants";
import WorkflowCard, { WorkflowCardSkeleton } from "./WorkflowCard";

const priceOf = (a) => Number(a.final_price ?? a.price) || 0;

const byNewest = (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0);

const SORTERS = {
  featured: (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || byNewest(a, b),
  popular: (a, b) => (Number(b.sales_count) || 0) - (Number(a.sales_count) || 0),
  newest: byNewest,
  price_asc: (a, b) => priceOf(a) - priceOf(b),
  price_desc: (a, b) => priceOf(b) - priceOf(a),
};

const searchableText = (a) =>
  [a.title, a.description, a.category, a.slug, ...(a.integrations ?? [])].filter(Boolean).join(" ").toLowerCase();

const chipSx = (active) => ({
  flexShrink: 0,
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  height: 36,
  px: 1.75,
  borderRadius: 999,
  border: `1px solid ${active ? "var(--home-accent-border)" : "var(--home-border)"}`,
  bgcolor: active ? "var(--home-accent-soft)" : "transparent",
  color: active ? "var(--home-accent)" : "var(--home-text-soft)",
  fontFamily: "var(--home-font)",
  fontSize: 13.5,
  fontWeight: active ? 600 : 500,
  cursor: "pointer",
  whiteSpace: "nowrap",
  transition: "all .18s ease",
  "&:hover": { borderColor: "var(--home-accent-border)", color: "var(--home-text)" },
  "&:focus-visible": { outline: "2px solid var(--home-accent)", outlineOffset: 2 },
});

const ArticleHomePage = ({ search, onSearchChange }) => {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [reloadKey, setReloadKey] = useState(0);
  const [category, setCategory] = useState(CATEGORY_ALL);
  const [sort, setSort] = useState("featured");
  const [visible, setVisible] = useState(WORKFLOW_PAGE_SIZE);

  const deferredSearch = useDeferredValue(search);

  // Reset pagination whenever the search changes (state adjustment during render).
  const [prevSearch, setPrevSearch] = useState(search);
  if (search !== prevSearch) {
    setPrevSearch(search);
    setVisible(WORKFLOW_PAGE_SIZE);
  }

  useEffect(() => {
    let ignore = false;
    articleApi
      .listAll({ status: STATUS.PUBLISHED })
      .then((posts) => {
        if (ignore) return;
        setArticles(posts);
        setStatus("ready");
      })
      .catch((error) => {
        if (ignore) return;
        console.error("Failed to fetch workflows:", error);
        setStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Categories derived from published workflows, so empty categories never show.
  const categories = useMemo(() => {
    const counts = new Map();
    articles.forEach((a) => {
      const key = String(a.category || "").trim().toLowerCase();
      if (key) counts.set(key, (counts.get(key) || 0) + 1);
    });
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [articles]);

  const filtered = useMemo(() => {
    const keyword = deferredSearch.trim().toLowerCase();
    return articles
      .filter((a) => category === CATEGORY_ALL || String(a.category || "").toLowerCase() === category)
      .filter((a) => !keyword || searchableText(a).includes(keyword))
      .sort(SORTERS[sort]);
  }, [articles, category, deferredSearch, sort]);

  const shown = filtered.slice(0, visible);
  const hasFilters = category !== CATEGORY_ALL || search.trim() !== "";

  const selectCategory = (value) => {
    setCategory(value);
    setVisible(WORKFLOW_PAGE_SIZE);
  };

  const clearFilters = () => {
    selectCategory(CATEGORY_ALL);
    onSearchChange("");
  };

  const retry = () => {
    setStatus("loading");
    setReloadKey((k) => k + 1);
  };

  return (
    <Box
      component="section"
      id="workflows"
      aria-labelledby="workflows-title"
      sx={{ bgcolor: "var(--home-bg)", color: "var(--home-text)", textAlign: "left", py: { xs: 8, md: 11 }, scrollMarginTop: "72px" }}
    >
      <Box className="home-container">
        {/* heading */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "flex-end" },
            justifyContent: "space-between",
            gap: 2,
            mb: 4,
          }}
        >
          <Box>
            <Typography className="home-eyebrow">Marketplace</Typography>
            <Typography
              id="workflows-title"
              component="h2"
              sx={{ mt: 1.25, fontFamily: "var(--home-font)", fontSize: { xs: 30, md: 40 }, fontWeight: 750, letterSpacing: "-0.03em", lineHeight: 1.1 }}
            >
              Featured workflows
            </Typography>
            <Typography sx={{ mt: 1.25, color: "var(--home-muted)", fontSize: 16, maxWidth: 520 }}>
              Battle-tested templates you can import into n8n in one click.
            </Typography>
          </Box>

          {status === "ready" && (
            <Typography sx={{ color: "var(--home-muted)", fontSize: 14 }} aria-live="polite">
              <Box component="span" sx={{ color: "var(--home-text)", fontWeight: 600 }}>
                {filtered.length}
              </Box>{" "}
              {filtered.length === 1 ? "workflow" : "workflows"}
            </Typography>
          )}
        </Box>

        {/* sticky toolbar */}
        <Box
          sx={{
            position: "sticky",
            top: 72,
            zIndex: 5,
            mx: { xs: -2.5, sm: -3, md: 0 },
            px: { xs: 2.5, sm: 3, md: 0 },
            py: 1.5,
            mb: 3,
            bgcolor: "rgba(4,7,13,0.82)",
            backdropFilter: "saturate(140%) blur(12px)",
            borderBottom: "1px solid var(--home-border)",
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            alignItems: { xs: "stretch", lg: "center" },
            gap: 1.5,
          }}
        >
          <Box
            role="tablist"
            aria-label="Filter by category"
            sx={{
              display: "flex",
              gap: 1,
              flex: 1,
              minWidth: 0,
              overflowX: "auto",
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
            }}
          >
            <Box component="button" type="button" role="tab" aria-selected={category === CATEGORY_ALL} onClick={() => selectCategory(CATEGORY_ALL)} sx={chipSx(category === CATEGORY_ALL)}>
              All
              <Box component="span" sx={{ opacity: 0.6, fontSize: 12 }}>{articles.length || ""}</Box>
            </Box>
            {categories.map(([name, count]) => (
              <Box
                key={name}
                component="button"
                type="button"
                role="tab"
                aria-selected={category === name}
                onClick={() => selectCategory(name)}
                sx={chipSx(category === name)}
              >
                {categoryLabel(name)}
                <Box component="span" sx={{ opacity: 0.6, fontSize: 12 }}>{count}</Box>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: "flex", gap: 1, flexShrink: 0 }}>
            <Box
              sx={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 1,
                height: 40,
                px: 1.5,
                width: { lg: 260 },
                borderRadius: "12px",
                bgcolor: "var(--home-surface)",
                border: "1px solid var(--home-border)",
                transition: "border-color .2s",
                "&:focus-within": { borderColor: "var(--home-accent-border)" },
              }}
            >
              <Search size={16} color="var(--home-muted)" aria-hidden />
              <InputBase
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search workflows…"
                slotProps={{ input: { "aria-label": "Search workflows" } }}
                sx={{ flex: 1, color: "var(--home-text)", fontSize: 14, fontFamily: "var(--home-font)", "& input::placeholder": { color: "var(--home-subtle)", opacity: 1 } }}
              />
              {search && (
                <Box
                  component="button"
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange("")}
                  sx={{ display: "grid", placeItems: "center", p: 0.25, border: 0, bgcolor: "transparent", color: "var(--home-muted)", cursor: "pointer", "&:hover": { color: "var(--home-text)" } }}
                >
                  <X size={15} />
                </Box>
              )}
            </Box>

            <Select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setVisible(WORKFLOW_PAGE_SIZE);
              }}
              SelectDisplayProps={{ "aria-label": "Sort workflows" }}
              MenuProps={{
                slotProps: {
                  paper: {
                    sx: { mt: 0.75, bgcolor: "var(--home-surface-raised)", color: "var(--home-text)", border: "1px solid var(--home-border)", borderRadius: "12px" },
                  },
                },
              }}
              sx={{
                height: 40,
                minWidth: { xs: 150, sm: 180 },
                borderRadius: "12px",
                bgcolor: "var(--home-surface)",
                color: "var(--home-text)",
                fontSize: 14,
                fontFamily: "var(--home-font)",
                "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--home-border)" },
                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "var(--home-border-strong)" },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "var(--home-accent-border)", borderWidth: 1 },
                "& .MuiSelect-icon": { color: "var(--home-muted)" },
              }}
            >
              {WORKFLOW_SORT_OPTIONS.map((s) => (
                <MenuItem key={s.value} value={s.value} sx={{ fontSize: 14, "&.Mui-selected": { bgcolor: "var(--home-accent-soft)", color: "var(--home-accent)" } }}>
                  {s.label}
                </MenuItem>
              ))}
            </Select>
          </Box>
        </Box>

        {/* content */}
        {status === "error" ? (
          <EmptyState
            icon={<RefreshCw size={22} />}
            title="Couldn't load workflows"
            text="Please check your connection and try again."
            action={<GhostButton onClick={retry}>Try again</GhostButton>}
          />
        ) : status === "ready" && filtered.length === 0 ? (
          <EmptyState
            icon={<SearchX size={22} />}
            title="No workflows match your filters"
            text={hasFilters ? "Try a different keyword or category." : "New workflows are coming soon."}
            action={hasFilters && <GhostButton onClick={clearFilters}>Clear filters</GhostButton>}
          />
        ) : (
          <Box
            aria-busy={status === "loading"}
            sx={{
              display: "grid",
              gap: { xs: 2.5, md: 3 },
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0,1fr))", lg: "repeat(3, minmax(0,1fr))" },
            }}
          >
            {status === "loading"
              ? Array.from({ length: 6 }, (_, i) => <WorkflowCardSkeleton key={i} />)
              : shown.map((article) => <WorkflowCard key={article._id || article.slug} article={article} />)}
          </Box>
        )}

        {status === "ready" && filtered.length > visible && (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1.25, mt: 5 }}>
            <GhostButton onClick={() => setVisible((v) => v + WORKFLOW_PAGE_SIZE)}>Load more workflows</GhostButton>
            <Typography sx={{ color: "var(--home-subtle)", fontSize: 13 }}>
              Showing {shown.length} of {filtered.length}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

const GhostButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      height: 44,
      px: 3,
      borderRadius: "12px",
      color: "var(--home-text)",
      fontWeight: 600,
      fontSize: 14,
      textTransform: "none",
      border: "1px solid var(--home-border-strong)",
      bgcolor: "rgba(255,255,255,0.03)",
      "&:hover": { bgcolor: "var(--home-accent-soft)", borderColor: "var(--home-accent-border)", color: "var(--home-accent)" },
    }}
  >
    {children}
  </Button>
);

const EmptyState = ({ icon, title, text, action }) => (
  <Box
    sx={{
      py: { xs: 8, md: 10 },
      px: 3,
      borderRadius: "18px",
      border: "1px dashed var(--home-border-strong)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    }}
  >
    <Box sx={{ width: 48, height: 48, borderRadius: "14px", display: "grid", placeItems: "center", bgcolor: "var(--home-accent-soft)", color: "var(--home-accent)", mb: 2 }}>
      {icon}
    </Box>
    <Typography sx={{ fontSize: 18, fontWeight: 650, color: "var(--home-text)" }}>{title}</Typography>
    <Typography sx={{ mt: 0.75, color: "var(--home-muted)", fontSize: 14.5 }}>{text}</Typography>
    {action && <Box sx={{ mt: 3 }}>{action}</Box>}
  </Box>
);

export default ArticleHomePage;
