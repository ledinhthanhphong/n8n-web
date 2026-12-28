import { AppBar, Avatar, Box, Drawer, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import { ChevronDown, TextAlignJustify, X } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";

import menuConfigs from "../../configs/menu";
import { ROUTES } from "../../configs/routes";
import { COLORS } from "../common/Colors";
import Logo from "../common/Logo";
import StackRow from "../common/StackRow";
import MenuTopItem from "../menu/MenuTopItem";
import MenuUser from "../menu/MenuUser";

import { setAppStateChild } from "../../store/slices/app-state.slice";
import { setUser } from "../../store/slices/user.slice";
import { roleUtils } from "../../utils/auth.util";

const TopBarDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);
  const [anchorEl, setAnchorEl] = useState(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuItems = menuConfigs.menuAdminBar.filter(({ roles }) => roleUtils.isAvailable(roles, user?.role));

  const closeDrawer = () => setDrawerOpen(false);
  const openMenu = (event) => setAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  const handleAccountSettings = () => {
    document.activeElement?.blur();
    closeMenu();
  };

  const handleLogout = () => {
    document.activeElement?.blur();
    closeMenu();
    dispatch(setUser(null));
    dispatch(setAppStateChild(null));
    navigate(ROUTES.LOGIN);
  };

  return (
    <AppBar
      position="absolute"
      elevation={0}
      sx={{
        backgroundColor: COLORS.WHITE,
        borderBottom: COLORS.BORDER_TOP_BAR,
      }}
    >
      <Toolbar
        sx={{
          minHeight: "64px !important",
          height: 64,
          px: 3,
          alignItems: "center",
        }}
      >
        <StackRow gap={2} alignItems="center">
          {menuItems.length > 0 && (
            <IconButton
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              sx={{ display: { xs: "inline-flex", lg: "none" }, p: 0 }}
            >
              <TextAlignJustify />
            </IconButton>
          )}
          <Logo />
        </StackRow>

        <Box sx={{ flexGrow: 1 }} />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            whiteSpace: "nowrap",
          }}
        >
          {/* Desktop menu */}
          <Stack
            sx={{
              flexDirection: "row",
              alignItems: "stretch",
              height: "100%",
              display: { xs: "none", lg: "flex" },
            }}
          >
            {menuItems.map((item) => (
              <MenuTopItem key={item.path} item={item} />
            ))}
          </Stack>

          {/* User menu */}
          {user && (
            <Box>
              <Stack
                direction="row"
                spacing={1}
                sx={{
                  alignItems: 'center',
                  cursor: "pointer",
                  color: COLORS.BLACK,
                  "&:active": { opacity: 0.6 },
                }}
                onClick={openMenu}
              >
                <Avatar
                  src={user?.avatar}
                  sx={{ width: 34, height: 34 }}
                />
                <Typography
                  fontSize={15}
                  sx={{
                    display: { xs: "none", sm: "flex" },
                    alignItems: "center",
                    lineHeight: 1,
                    fontWeight: 500,
                  }}
                >
                  {user?.display_name}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <ChevronDown size={16} />
                </Box>
              </Stack>
              <MenuUser
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={closeMenu}
                onAccountSettings={handleAccountSettings}
                onLogout={handleLogout}
              />
            </Box>
          )}
        </Box>
      </Toolbar>

      <Drawer open={drawerOpen} onClose={closeDrawer}>
        <nav className="admin-nav" aria-label="Admin">
          <button type="button" className="admin-icon-btn" aria-label="Close menu" onClick={closeDrawer}>
            <X size={20} />
          </button>
          {menuItems.map((item) => (
            <NavLink key={item.path} to={item.path} className="admin-nav__link" onClick={closeDrawer}>
              <item.mainIcon size={18} aria-hidden />
              {item.mainTitle}
            </NavLink>
          ))}
        </nav>
      </Drawer>
    </AppBar >
  );
};

export default TopBarDashboard;