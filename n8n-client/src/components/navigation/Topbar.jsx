import { useState } from "react";
import { Link as RouterLink, NavLink, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { AppBar, Avatar, Box, Button, ButtonBase, Drawer, IconButton } from "@mui/material";
import { ChevronDown, Menu, X } from "lucide-react";

import { ROUTES } from "../../configs/routes.js";
import { ROLES } from "../../configs/constants.js";
import menuConfigs from "../../configs/menu.js";
import Logo from "../common/Logo.jsx";
import MenuUser from "../menu/MenuUser";

const focusRing = {
  "&:focus-visible": { outline: "2px solid var(--home-accent)", outlineOffset: 2 },
};

const iconButtonSx = {
  width: 40,
  height: 40,
  borderRadius: "10px",
  color: "var(--home-text)",
  border: "1px solid var(--home-border-strong)",
  "&:hover": { bgcolor: "var(--home-accent-soft)", color: "var(--home-accent)" },
  ...focusRing,
};

const Topbar = ({ authReady = true }) => {
  const user = useSelector((state) => state?.user?.user);
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    window.location.reload();
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "var(--home-bg)",
        backgroundImage: "none",
        color: "var(--home-text)",
        borderBottom: "1px solid var(--home-border)",
      }}
    >
      <Box
        className="home-container"
        sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, height: 72 }}
      >
        <Box sx={{ flex: { md: 1 } }}>
          <Logo onDark />
        </Box>

        <Box component="nav" aria-label="Main" sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}>
          {menuConfigs.topBar.map((item) => (
            <NavItem key={item.path} item={item} />
          ))}
        </Box>

        <Box sx={{ flex: { md: 1 }, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 1.25 }}>
          {authReady && user && (
            <>
              <ButtonBase
                onClick={(e) => setAnchorEl(e.currentTarget)}
                aria-label="Account menu"
                aria-haspopup="menu"
                aria-expanded={Boolean(anchorEl)}
                sx={{
                  gap: 1,
                  height: 40,
                  pl: 0.6,
                  pr: 1.25,
                  borderRadius: 999,
                  border: "1px solid var(--home-border-strong)",
                  fontFamily: "var(--home-font)",
                  fontSize: 14,
                  fontWeight: 500,
                  transition: "border-color .18s ease, background-color .18s ease",
                  "&:hover": { bgcolor: "var(--home-accent-soft)", borderColor: "var(--home-accent-border)" },
                  ...focusRing,
                }}
              >
                <Avatar
                  sx={{ width: 28, height: 28, background: "var(--home-gradient)", color: "#02140f", fontSize: 13, fontWeight: 700 }}
                >
                  {user.display_name?.charAt(0).toUpperCase()}
                </Avatar>
                <Box
                  component="span"
                  sx={{
                    display: { xs: "none", sm: "block" },
                    maxWidth: 140,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user.display_name}
                </Box>
                <ChevronDown
                  size={14}
                  color="var(--home-muted)"
                  style={{ transition: "transform .2s", transform: anchorEl ? "rotate(180deg)" : "none" }}
                />
              </ButtonBase>
              <MenuUser
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                showAdminLink={user.role === ROLES.ADMIN}
                onLogout={handleLogout}
              />
            </>
          )}

          {authReady && !user && (
            <Button
              component={RouterLink}
              to={ROUTES.LOGIN}
              disableElevation
              sx={{
                height: 40,
                px: 2.5,
                borderRadius: "10px",
                background: "var(--home-gradient)",
                color: "#02140f",
                fontFamily: "var(--home-font)",
                fontSize: 14,
                fontWeight: 700,
                textTransform: "none",
                "&:hover": { background: "var(--home-gradient)", filter: "brightness(1.08)" },
                ...focusRing,
              }}
            >
              Log in
            </Button>
          )}

          <IconButton
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            sx={{ ...iconButtonSx, display: { xs: "inline-flex", md: "none" } }}
          >
            <Menu size={20} />
          </IconButton>
        </Box>
      </Box>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={closeDrawer}
        slotProps={{
          paper: {
            sx: {
              width: "min(320px, 86vw)",
              p: 2.5,
              bgcolor: "var(--home-surface)",
              backgroundImage: "none",
              color: "var(--home-text)",
              borderLeft: "1px solid var(--home-border)",
            },
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <IconButton onClick={closeDrawer} aria-label="Close menu" sx={iconButtonSx}>
            <X size={20} />
          </IconButton>
        </Box>
        <Box component="nav" aria-label="Mobile" sx={{ display: "grid", gap: 0.5 }}>
          {menuConfigs.topBar.map((item) => (
            <NavItem key={item.path} item={item} onClick={closeDrawer} showIcon />
          ))}
        </Box>
      </Drawer>
    </AppBar>
  );
};

const NavItem = ({ item, onClick, showIcon = false }) => {
  const Icon = item.mainIcon;
  const { pathname } = useLocation();
  const onDetailPage = Boolean(item.detailPrefix) && pathname.startsWith(item.detailPrefix);

  return (
    <Box
      component={NavLink}
      className={onDetailPage ? "active" : undefined}
      to={item.path}
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        height: showIcon ? 48 : 38,
        px: 1.75,
        borderRadius: "10px",
        color: "var(--home-text-soft)",
        fontFamily: "var(--home-font)",
        fontSize: showIcon ? 16 : 14.5,
        fontWeight: 500,
        textDecoration: "none",
        whiteSpace: "nowrap",
        transition: "color .18s ease, background-color .18s ease",
        "&:hover": { color: "var(--home-text)", bgcolor: "rgba(148,163,184,0.10)" },
        "&.active": { color: "var(--home-accent)", bgcolor: "var(--home-accent-soft)" },
        ...focusRing,
      }}
    >
      {showIcon && <Icon size={18} aria-hidden />}
      {item.mainTitle}
    </Box>
  );
};

export default Topbar;
