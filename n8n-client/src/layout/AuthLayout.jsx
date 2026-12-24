import { ArrowLeft } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

import AuthBackdrop from "../components/auth/AuthBackdrop";
import Logo from "../components/common/Logo";
import { ROUTES } from "../configs/routes";

const AuthLayout = () => (
  <main className="home-page custom-built custom-hero auth">
    <AuthBackdrop />

    <Link to={ROUTES.HOME} className="auth-link auth-link--muted auth__back">
      <ArrowLeft size={16} />
      Back to home
    </Link>

    <div className="auth-card home-reveal">
      <div className="auth-card__logo">
        <Logo onDark />
      </div>
      <Outlet />
    </div>
  </main>
);

export default AuthLayout;
