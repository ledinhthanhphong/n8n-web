import { useCallback, useState } from "react";
import { Box } from "@mui/material";

import HomeHero from "./HomeHero";
import ArticleHomePage from "./ArticleHomePage";
import { HomeCta, HomeHowItWorks } from "./HomeSections";

const scrollToWorkflows = () => {
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("workflows")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
};

const HomeMainContent = () => {
  const [search, setSearch] = useState("");

  const handleHeroSearch = useCallback((value) => {
    setSearch(value);
    scrollToWorkflows();
  }, []);

  return (
    <Box className="home-page" sx={{ width: "100%", bgcolor: "var(--home-bg)", fontFamily: "var(--home-font)", "& .MuiTypography-root": { fontFamily: "var(--home-font)" } }}>
      <HomeHero onSearch={handleHeroSearch} onBrowse={scrollToWorkflows} />
      <ArticleHomePage search={search} onSearchChange={setSearch} />
      <HomeHowItWorks />
      <HomeCta />
    </Box>
  );
};

export default HomeMainContent;
