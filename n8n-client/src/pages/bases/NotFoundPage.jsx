import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "../../configs/routes";

const NotFoundPage = () => (
  <div className="custom-built">
    <section className="custom-hero not-found">
      <div className="home-container not-found__inner home-reveal">
        <p className="not-found__code custom-hero__highlight">404</p>
        <h1 className="custom-title">Page not found</h1>
        <p className="custom-text">This page doesn&apos;t exist or has been moved.</p>

        <div className="custom-hero__actions">
          <Link to={ROUTES.HOME} className="home-btn home-btn--primary">
            <ArrowLeft size={17} />
            Back to home
          </Link>
          <Link to={ROUTES.RESOURCES} className="home-btn home-btn--ghost">
            Browse resources
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default NotFoundPage;
