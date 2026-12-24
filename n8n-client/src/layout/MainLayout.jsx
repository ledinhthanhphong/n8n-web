import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

import Topbar from "../components/navigation/Topbar";
import Footer from "../components/navigation/Footer";

const MainLayout = () => {
  const isLoadingUser = useSelector((state) => state.user.isLoadingUser);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <Topbar authReady={!isLoadingUser} />

      <Toolbar
        disableGutters
        sx={{
          minHeight: "72px !important",
          height: 72,
          flexShrink: 0,
        }}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: "100%",
        }}
      >
        <Outlet />
      </Box>

      <Footer />
    </Box>
  );
};

export default MainLayout;