import { RefreshCw } from "lucide-react";

import { ROUTES } from "../../configs/routes";

/* Plain links and a full reload, because a page of an older deploy may no longer exist. */
const ErrorPage = () => (
  <main className="home-page custom-built">
    <section className="custom-hero not-found">
      <div className="home-container not-found__inner">
        <h1 className="custom-title">Something went wrong</h1>
        <p className="custom-text">Please reload the page. If it keeps happening, try again later.</p>

        <div className="custom-hero__actions">
          <button type="button" className="home-btn home-btn--primary" onClick={() => window.location.reload()}>
            <RefreshCw size={17} />
            Reload page
          </button>
          <a href={ROUTES.HOME} className="home-btn home-btn--ghost">
            Back to home
          </a>
        </div>
      </div>
    </section>
  </main>
);

export default ErrorPage;
