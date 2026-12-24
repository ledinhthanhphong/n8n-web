import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Alert, Box, Button, InputBase, Snackbar, Typography } from "@mui/material";

import subscribeApi from "../../api/subscribe.api";
import { CONTACTS } from "../../configs/constants";
import menuConfigs from "../../configs/menu";
import Logo from "../common/Logo";

const linkSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1.25,
  color: "var(--home-muted)",
  fontSize: 14.5,
  textDecoration: "none",
  transition: "color .18s ease",
  "&:hover": { color: "var(--home-accent)" },
  "&:focus-visible": { outline: "2px solid var(--home-accent)", outlineOffset: 4, borderRadius: "4px" },
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const handleSubscribe = async (event) => {
    event.preventDefault();

    if (!email?.trim()) {
      setSnackbar({
        open: true,
        message: "Please enter your email",
        severity: "warning",
      });

      return;
    }

    try {
      setLoading(true);

      await subscribeApi.subscribe({
        email: email.trim(),
      });

      setSnackbar({
        open: true,
        message: "Subscribed successfully!",
        severity: "success",
      });

      setEmail("");
    } catch (error) {
      console.error(error);

      setSnackbar({
        open: true,
        message:
          error?.response?.data?.message ||
          "Subscribe failed",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        bgcolor: "var(--home-bg)",
        color: "var(--home-text)",
        textAlign: "left",
        borderTop: "1px solid var(--home-border)",
        "&, & .MuiTypography-root": { fontFamily: "var(--home-font)" },
      }}
    >
      <Box className="home-container" sx={{ pt: { xs: 7, md: 9 }, pb: 4 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "minmax(0, 1.8fr) 1fr 1fr" },
            columnGap: { xs: 3, md: 8 },
            rowGap: 6,
          }}
        >
          <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" }, maxWidth: 440 }}>
            <Logo onDark />
            <Typography sx={{ mt: 2, color: "var(--home-muted)", fontSize: 15, lineHeight: 1.7 }}>
              Elevate your automation processes with a workflow library designed by top experts.
            </Typography>

            <Typography component="label" htmlFor="footer-email" sx={{ display: "block", mt: 4, mb: 1.25, fontSize: 14, fontWeight: 600 }}>
              Subscribe to get the latest workflows
            </Typography>
            <Box
              component="form"
              noValidate
              onSubmit={handleSubscribe}
              sx={{
                display: "flex",
                gap: 1,
                p: 0.6,
                borderRadius: "14px",
                bgcolor: "var(--home-surface)",
                border: "1px solid var(--home-border-strong)",
                transition: "border-color .18s ease",
                "&:focus-within": { borderColor: "var(--home-accent-border)" },
              }}
            >
              <InputBase
                id="footer-email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                  flex: 1,
                  minWidth: 0,
                  pl: 1.5,
                  color: "var(--home-text)",
                  fontFamily: "var(--home-font)",
                  fontSize: 14.5,
                  "& input::placeholder": { color: "var(--home-muted)", opacity: 1 },
                }}
              />
              <Button
                type="submit"
                disabled={loading}
                sx={{
                  flexShrink: 0,
                  height: 42,
                  px: 2.5,
                  borderRadius: "10px",
                  background: "var(--home-gradient)",
                  color: "#02140f",
                  fontFamily: "var(--home-font)",
                  fontSize: 14,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": { background: "var(--home-gradient)", filter: "brightness(1.08)" },
                  "&.Mui-disabled": { color: "#02140f", opacity: 0.7 },
                }}
              >
                {loading ? "Sending..." : "Subscribe"}
              </Button>
            </Box>
          </Box>

          <FooterColumn title="Explore">
            {menuConfigs.topBar.map((item) => (
              <Box key={item.path} component="li">
                <Box component={RouterLink} to={item.path} sx={linkSx}>
                  {item.mainTitle}
                </Box>
              </Box>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact">
            {CONTACTS.map(({ icon, text, href }) => {
              const Icon = icon;
              return (
                <Box key={href} component="li">
                  <Box
                    component="a"
                    href={href}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    sx={linkSx}
                  >
                    <Icon size={16} aria-hidden style={{ flexShrink: 0 }} />
                    {text}
                  </Box>
                </Box>
              );
            })}
          </FooterColumn>
        </Box>

        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: 3,
            borderTop: "1px solid var(--home-border)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography sx={{ color: "var(--home-muted)", fontSize: 13 }}>
            © {new Date().getFullYear()} n8n Hub. All rights reserved.
          </Typography>
          <Box sx={{ display: "flex", gap: 3 }}>
            <Box component="a" href="#" sx={{ ...linkSx, fontSize: 13 }}>
              Privacy Policy
            </Box>
            <Box component="a" href="#" sx={{ ...linkSx, fontSize: 13 }}>
              Terms of Service
            </Box>
          </Box>
        </Box>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        onClose={handleCloseSnackbar}
      >
        <Alert
          variant="filled"
          severity={snackbar.severity}
          onClose={handleCloseSnackbar}
          sx={{
            width: "100%",
            borderRadius: "12px",
            alignItems: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

const FooterColumn = ({ title, children }) => (
  <Box>
    <Typography component="h2" sx={{ mb: 2.5, fontSize: 14, fontWeight: 600 }}>
      {title}
    </Typography>
    <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "grid", gap: 1.75 }}>
      {children}
    </Box>
  </Box>
);

export default Footer;
