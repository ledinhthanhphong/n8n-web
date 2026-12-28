import { Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "../../configs/routes";
import StackRow from "./StackRow";
import { COLORS } from "../common/Colors";
import n8nLogo from "../../assets/n8n-logo.svg";

const Logo = ({ onDark = false }) => {
  const navigate = useNavigate();

  return (
    <StackRow
      gap={1}
      alignItems="center"
      sx={{
        cursor: "pointer",
        userSelect: "none",
        "&:hover .logo-icon": { transform: "scale(1.1)" },
        transition: "all 0.2s"
      }}
      onClick={() => navigate(ROUTES.HOME)}
    >
      <Box
        className="logo-icon"
        sx={{
          display: "flex",
          alignItems: "center",
          transition: "transform 0.2s ease-in-out",
        }}
      >
        <Box
          component="img"
          src={n8nLogo}
          alt="n8n"
          sx={{
            width: 44,
            height: "auto",
          }}
        />
      </Box>

      <Typography
        variant="h6"
        sx={{
          fontSize: "1.5rem",
          fontWeight: 900,
          letterSpacing: "-0.5px",
          color: onDark ? "var(--home-text)" : COLORS.BLACK,
          display: "flex",
          alignItems: "center"
        }}
      >
        N8N
        <Box
          component="span"
          sx={{
            color: onDark ? "var(--home-accent)" : COLORS.SECONDARY,
            ml: 0.5,
            fontWeight: 500
          }}
        >
          Hub
        </Box>
      </Typography>
    </StackRow>
  );
};

export default Logo;