import { memo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, InputBase, Typography } from "@mui/material";
import { ArrowRight, Search, Sparkles } from "lucide-react";

import { ROUTES } from "../../configs/routes";
import { STATSHOME } from "../../configs/constants";
import WorkflowGraph from "./WorkflowGraph";

const HomeHero = ({ onSearch, onBrowse }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(query.trim());
  };

  return (
    <Box
      component="section"
      aria-labelledby="home-hero-title"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "var(--home-bg)",
        color: "var(--home-text)",
        textAlign: "left",
        borderBottom: "1px solid var(--home-border)",
      }}
    >
      {/* background: glows + masked dot grid (no blur filters, cheap to paint) */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `
            radial-gradient(60% 55% at 78% 30%, rgba(45,212,191,0.16) 0%, transparent 70%),
            radial-gradient(45% 45% at 10% 0%, rgba(34,197,94,0.10) 0%, transparent 70%)`,
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 80%)",
        }}
      />

      <Box
        className="home-container"
        sx={{
          position: "relative",
          display: "grid",
          alignItems: "center",
          gap: { xs: 6, md: 5, lg: 8 },
          gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
          pt: { xs: 8, md: 11 },
          pb: { xs: 9, md: 12 },
        }}
      >
        {/* copy */}
        <Box sx={{ minWidth: 0 }}>
          <Box
            className="home-reveal"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              pl: 0.75,
              pr: 1.75,
              py: 0.6,
              mb: 3,
              borderRadius: 999,
              border: "1px solid var(--home-accent-border)",
              bgcolor: "var(--home-accent-soft)",
              color: "var(--home-text-soft)",
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.5,
                px: 1,
                py: 0.25,
                borderRadius: 999,
                bgcolor: "var(--home-accent)",
                color: "#022c22",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              <Sparkles size={12} />
              NEW
            </Box>
            Ready-to-use n8n workflows
          </Box>

          <Typography
            id="home-hero-title"
            component="h1"
            className="home-reveal"
            style={{ animationDelay: "0.06s" }}
            sx={{
              fontFamily: "var(--home-font)",
              fontWeight: 800,
              fontSize: { xs: "2.4rem", sm: "3.1rem", md: "3.2rem", lg: "3.9rem" },
              textWrap: "balance",
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "var(--home-text)",
              m: 0,
            }}
          >
            Automate your business with{" "}
            <Box
              component="span"
              sx={{
                background: "var(--home-gradient)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              expert n8n workflows
            </Box>
          </Typography>

          <Typography
            className="home-reveal"
            style={{ animationDelay: "0.12s" }}
            sx={{
              mt: 3,
              maxWidth: 540,
              color: "var(--home-muted)",
              fontSize: { xs: 16, md: 18 },
              lineHeight: 1.7,
            }}
          >
            Production-ready templates and custom automation built for real
            business use cases. Import in one click, run in minutes — no complex
            setup.
          </Typography>

          {/* search */}
          <Box
            component="form"
            role="search"
            onSubmit={handleSubmit}
            className="home-reveal"
            style={{ animationDelay: "0.18s" }}
            sx={{
              mt: 4.5,
              maxWidth: 540,
              display: "flex",
              alignItems: "center",
              gap: 1,
              p: 0.75,
              pl: 2,
              borderRadius: "16px",
              bgcolor: "rgba(15,23,34,0.85)",
              border: "1px solid var(--home-border-strong)",
              boxShadow: "0 20px 50px -20px rgba(0,0,0,0.6)",
              transition: "border-color .2s, box-shadow .2s",
              "&:focus-within": {
                borderColor: "var(--home-accent-border)",
                boxShadow: `0 0 0 4px rgba(45,212,191,0.12), 0 20px 50px -20px rgba(0,0,0,0.6)`,
              },
            }}
          >
            <Search size={18} color="var(--home-muted)" aria-hidden />
            <InputBase
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search workflows, e.g. “Gmail”, “AI agent”…"
              slotProps={{ input: { "aria-label": "Search workflows" } }}
              sx={{
                flex: 1,
                minWidth: 0,
                color: "var(--home-text)",
                fontSize: 15,
                fontFamily: "var(--home-font)",
                "& input::placeholder": { color: "var(--home-subtle)", opacity: 1 },
              }}
            />
            <Button
              type="submit"
              disableElevation
              sx={{
                height: 44,
                px: { xs: 2, sm: 2.75 },
                borderRadius: "12px",
                background: "var(--home-gradient)",
                color: "#02140f",
                fontWeight: 700,
                fontSize: 14,
                textTransform: "none",
                whiteSpace: "nowrap",
                "&:hover": { filter: "brightness(1.08)", background: "var(--home-gradient)" },
              }}
            >
              Search
            </Button>
          </Box>

          {/* CTAs */}
          <Box className="home-reveal" style={{ animationDelay: "0.24s" }} sx={{ mt: 2.5, display: "flex", flexWrap: "wrap", gap: 1.5, alignItems: "center" }}>
            <Button
              onClick={onBrowse}
              endIcon={<ArrowRight size={16} />}
              sx={{
                height: 44,
                px: 2.25,
                borderRadius: "12px",
                color: "var(--home-text)",
                fontWeight: 600,
                fontSize: 14,
                textTransform: "none",
                border: "1px solid var(--home-border-strong)",
                bgcolor: "rgba(255,255,255,0.03)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.07)", borderColor: "rgba(148,163,184,0.35)" },
              }}
            >
              Browse all workflows
            </Button>
            <Button
              component={RouterLink}
              to={ROUTES.CUSTOM_BUILT}
              sx={{
                height: 44,
                px: 1.5,
                borderRadius: "12px",
                color: "var(--home-accent)",
                fontWeight: 600,
                fontSize: 14,
                textTransform: "none",
                "&:hover": { bgcolor: "var(--home-accent-soft)" },
              }}
            >
              Need something custom?
            </Button>
          </Box>

          {/* stats */}
          <Box
            component="dl"
            className="home-reveal"
            style={{ animationDelay: "0.3s" }}
            sx={{
              m: 0,
              mt: { xs: 5, md: 6 },
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(4, auto)" },
              justifyContent: "start",
              columnGap: { xs: 3, sm: 4.5 },
              rowGap: 2.5,
            }}
          >
            {STATSHOME.map((item) => (
              <Box key={item.label} sx={{ display: "flex", flexDirection: "column-reverse" }}>
                <Typography component="dt" sx={{ mt: 0.5, color: "var(--home-muted)", fontSize: 13 }}>
                  {item.label}
                </Typography>
                <Typography
                  component="dd"
                  sx={{ m: 0, color: "var(--home-text)", fontSize: { xs: 22, md: 26 }, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1 }}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* visual */}
        <Box className="home-reveal" style={{ animationDelay: "0.2s" }} sx={{ display: { xs: "none", md: "block" }, minWidth: 0 }}>
          <WorkflowGraph />
        </Box>
      </Box>
    </Box>
  );
};

export default memo(HomeHero);
