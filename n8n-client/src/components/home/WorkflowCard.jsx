import { memo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Skeleton, Typography } from "@mui/material";
import { ArrowUpRight, Boxes, ShoppingBag, Workflow } from "lucide-react";

import { BADGE_STYLES, COVER_HUES, categoryLabel } from "../../configs/constants";
import { ROUTES_GEN } from "../../configs/routes";
import { getOptimizedImage } from "../../utils/image.util";

// Same seed always gives the same cover.
const coverGradient = (seed = "") => {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const hue = COVER_HUES[hash % COVER_HUES.length];
  return `radial-gradient(120% 90% at 0% 0%, hsla(${hue},80%,55%,0.35) 0%, transparent 55%),
    radial-gradient(90% 80% at 100% 100%, hsla(${(hue + 40) % 360},80%,50%,0.25) 0%, transparent 60%),
    #0b121c`;
};

const formatPrice = (value) => {
  const amount = Number(value) || 0;
  if (amount === 0) return "Free";
  return `$${amount % 1 === 0 ? amount : amount.toFixed(2)}`;
};

const formatCount = (value) => {
  const n = Number(value) || 0;
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n);
};

const cardShellSx = {
  display: "flex",
  flexDirection: "column",
  height: "100%",
  borderRadius: "18px",
  overflow: "hidden",
  bgcolor: "var(--home-surface)",
  border: "1px solid var(--home-border)",
  textAlign: "left",
};

const WorkflowCard = ({ article }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const badge = BADGE_STYLES[article.badge];
  const discount = Number(article.discount) || 0;
  const finalPrice = article.final_price ?? article.price;
  const showImage = Boolean(article.image) && !imageFailed;

  return (
    <Box
      component={RouterLink}
      to={ROUTES_GEN.articleDetail(article.slug)}
      aria-label={`${article.title} — view workflow`}
      sx={{
        ...cardShellSx,
        color: "inherit",
        textDecoration: "none",
        position: "relative",
        transition: "transform .25s ease, border-color .25s ease, box-shadow .25s ease",
        "&:hover, &:focus-visible": {
          transform: "translateY(-4px)",
          borderColor: "var(--home-accent-border)",
          boxShadow: "0 24px 60px -24px rgba(0,0,0,0.7), 0 0 0 1px rgba(45,212,191,0.08)",
        },
        "&:focus-visible": { outline: "2px solid var(--home-accent)", outlineOffset: 2 },
        "&:hover .wf-cover-img": { transform: "scale(1.04)" },
        "&:hover .wf-arrow": { bgcolor: "var(--home-accent)", color: "#02140f", borderColor: "var(--home-accent)" },
        "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
      }}
    >
      {/* cover */}
      <Box
        sx={{
          position: "relative",
          aspectRatio: "16 / 10",
          overflow: "hidden",
          background: coverGradient(article.category || article.slug),
          borderBottom: "1px solid var(--home-border)",
        }}
      >
        {showImage ? (
          <Box
            component="img"
            className="wf-cover-img"
            src={getOptimizedImage(article.image, 800)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .5s ease" }}
          />
        ) : (
          <Box sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: "16px",
                display: "grid",
                placeItems: "center",
                bgcolor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <Workflow size={26} color="var(--home-text-soft)" />
            </Box>
          </Box>
        )}

        {badge && (
          <Box
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
              px: 1.1,
              py: 0.35,
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: badge.color,
              bgcolor: "rgba(4,7,13,0.78)",
              border: `1px solid ${badge.color}55`,
              backdropFilter: "blur(6px)",
            }}
          >
            {badge.label}
          </Box>
        )}

        {discount > 0 && (
          <Box
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              px: 1,
              py: 0.35,
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 700,
              color: "#02140f",
              bgcolor: "#fbbf24",
            }}
          >
            −{discount}%
          </Box>
        )}
      </Box>

      {/* body */}
      <Box sx={{ p: 2.5, pb: 2, flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.25, color: "var(--home-muted)", fontSize: 12, fontWeight: 500 }}>
          <Box component="span" sx={{ color: "var(--home-accent)", fontWeight: 600 }}>
            {categoryLabel(article.category)}
          </Box>
          {Number(article.node_count) > 0 && (
            <>
              <Box component="span" sx={{ width: 3, height: 3, borderRadius: "50%", bgcolor: "var(--home-subtle)" }} />
              <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                <Boxes size={13} /> {article.node_count} nodes
              </Box>
            </>
          )}
        </Box>

        <Typography
          component="h3"
          sx={{
            fontFamily: "var(--home-font)",
            fontSize: 17,
            fontWeight: 650,
            lineHeight: 1.35,
            letterSpacing: "-0.01em",
            color: "var(--home-text)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {article.title}
        </Typography>

        {article.description && (
          <Typography
            sx={{
              mt: 1,
              color: "var(--home-muted)",
              fontSize: 14,
              lineHeight: 1.6,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {article.description}
          </Typography>
        )}

        {/* footer */}
        <Box
          sx={{
            mt: "auto",
            pt: 2.25,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: 20, fontWeight: 700, color: "var(--home-text)", letterSpacing: "-0.02em" }}>
              {formatPrice(finalPrice)}
            </Typography>
            {discount > 0 && (
              <Typography sx={{ fontSize: 13, color: "var(--home-subtle)", textDecoration: "line-through" }}>
                {formatPrice(article.price)}
              </Typography>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexShrink: 0 }}>
            {Number(article.sales_count) > 0 && (
              <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: "var(--home-muted)", fontSize: 12.5 }}>
                <ShoppingBag size={13} />
                {formatCount(article.sales_count)} sold
              </Box>
            )}
            <Box
              className="wf-arrow"
              sx={{
                width: 34,
                height: 34,
                borderRadius: "10px",
                display: "grid",
                placeItems: "center",
                color: "var(--home-text-soft)",
                border: "1px solid var(--home-border-strong)",
                transition: "all .2s ease",
              }}
            >
              <ArrowUpRight size={16} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export const WorkflowCardSkeleton = () => {
  const bone = { bgcolor: "rgba(148,163,184,0.08)" };
  return (
    <Box sx={cardShellSx} aria-hidden>
      <Skeleton variant="rectangular" sx={{ ...bone, aspectRatio: "16 / 10", height: "auto" }} />
      <Box sx={{ p: 2.5 }}>
        <Skeleton width="35%" height={18} sx={bone} />
        <Skeleton width="90%" height={26} sx={{ ...bone, mt: 1 }} />
        <Skeleton width="70%" height={26} sx={bone} />
        <Skeleton width="100%" height={18} sx={{ ...bone, mt: 1 }} />
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2.5 }}>
          <Skeleton width={70} height={30} sx={bone} />
          <Skeleton variant="rounded" width={34} height={34} sx={{ ...bone, borderRadius: "10px" }} />
        </Box>
      </Box>
    </Box>
  );
};

export default memo(WorkflowCard);
