import { memo } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import { ArrowRight } from "lucide-react";

import { HOME_STEPS } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";

export const HomeHowItWorks = memo(() => (
  <Box
    component="section"
    aria-labelledby="how-title"
    sx={{ bgcolor: "var(--home-bg)", color: "var(--home-text)", textAlign: "left", py: { xs: 8, md: 11 }, borderTop: "1px solid var(--home-border)" }}
  >
    <Box className="home-container">
      <Box sx={{ textAlign: "center", maxWidth: 620, mx: "auto", mb: { xs: 5, md: 7 } }}>
        <Typography className="home-eyebrow">How it works</Typography>
        <Typography
          id="how-title"
          component="h2"
          sx={{ mt: 1.25, fontFamily: "var(--home-font)", fontSize: { xs: 30, md: 40 }, fontWeight: 750, letterSpacing: "-0.03em", lineHeight: 1.1 }}
        >
          From template to live automation in minutes
        </Typography>
      </Box>

      <Box
        component="ol"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gap: { xs: 2.5, md: 3 },
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          counterReset: "step",
        }}
      >
        {HOME_STEPS.map(({ icon, title, text }, i) => {
          const StepIcon = icon;
          return (
          <Box
            component="li"
            key={title}
            sx={{
              position: "relative",
              p: { xs: 3, md: 3.5 },
              borderRadius: "18px",
              bgcolor: "var(--home-surface)",
              border: "1px solid var(--home-border)",
              overflow: "hidden",
            }}
          >
            <Typography
              aria-hidden
              sx={{
                position: "absolute",
                top: 12,
                right: 20,
                fontSize: 64,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                color: "rgba(148,163,184,0.07)",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </Typography>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "12px",
                display: "grid",
                placeItems: "center",
                bgcolor: "var(--home-accent-soft)",
                border: "1px solid var(--home-accent-border)",
                color: "var(--home-accent)",
                mb: 2.5,
              }}
            >
              <StepIcon size={20} />
            </Box>
            <Typography component="h3" sx={{ fontSize: 18, fontWeight: 650, letterSpacing: "-0.01em" }}>
              {title}
            </Typography>
            <Typography sx={{ mt: 1, color: "var(--home-muted)", fontSize: 14.5, lineHeight: 1.65 }}>{text}</Typography>
          </Box>
          );
        })}
      </Box>
    </Box>
  </Box>
));
HomeHowItWorks.displayName = "HomeHowItWorks";

export const HomeCta = memo(() => (
  <Box component="section" aria-labelledby="cta-title" sx={{ bgcolor: "var(--home-bg)", color: "var(--home-text)", textAlign: "left", pb: { xs: 8, md: 12 } }}>
    <Box className="home-container">
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          p: { xs: 4, md: 7 },
          borderRadius: "24px",
          border: "1px solid var(--home-accent-border)",
          background: `
            radial-gradient(70% 120% at 100% 0%, rgba(45,212,191,0.22) 0%, transparent 60%),
            radial-gradient(60% 100% at 0% 100%, rgba(34,197,94,0.14) 0%, transparent 60%),
            var(--home-surface)`,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 4,
        }}
      >
        <Box sx={{ maxWidth: 660 }}>
          <Typography className="home-eyebrow">Custom solutions</Typography>
          <Typography
            id="cta-title"
            component="h2"
            sx={{ mt: 1.5, fontFamily: "var(--home-font)", fontSize: { xs: 28, md: 34 }, fontWeight: 750, letterSpacing: "-0.03em", lineHeight: 1.15, textWrap: "balance" }}
          >
            Can't find the workflow you need?
            <Box component="span" sx={{ display: "block", color: "var(--home-muted)" }}>
              We'll build it for you.
            </Box>
          </Typography>
          <Typography sx={{ mt: 2, color: "var(--home-muted)", fontSize: 16, lineHeight: 1.7 }}>
            Tell us about your process — we design, build and hand over a complete
            automation tailored to your business, with a clear quote within 48 hours.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, flexShrink: 0 }}>
          <Button
            component={RouterLink}
            to={ROUTES.CUSTOM_BUILT}
            endIcon={<ArrowRight size={16} />}
            sx={{
              height: 50,
              px: 3,
              borderRadius: "14px",
              background: "var(--home-gradient)",
              color: "#02140f",
              fontWeight: 700,
              fontSize: 15,
              textTransform: "none",
              boxShadow: "0 14px 40px -12px rgba(45,212,191,0.55)",
              "&:hover": { filter: "brightness(1.08)", background: "var(--home-gradient)" },
            }}
          >
            Get a custom quote
          </Button>
          <Button
            component={RouterLink}
            to={ROUTES.ABOUT}
            sx={{
              height: 50,
              px: 3,
              borderRadius: "14px",
              color: "var(--home-text)",
              fontWeight: 600,
              fontSize: 15,
              textTransform: "none",
              border: "1px solid var(--home-border-strong)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
            }}
          >
            About us
          </Button>
        </Box>
      </Box>
    </Box>
  </Box>
));
HomeCta.displayName = "HomeCta";
