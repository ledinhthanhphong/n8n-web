import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "../../configs/routes";

const AboutCta = () => (
  <section className="custom-section" aria-labelledby="about-cta-title">
    <div className="home-container">
      <div className="about-cta">
        <div>
          <h2 id="about-cta-title" className="custom-title">
            Have a process worth automating?
          </h2>
          <p className="custom-text">
            Tell us how it works today. We will propose a workflow and send a clear quote within 48 hours.
          </p>
        </div>

        <div className="about-cta__actions">
          <Link to={ROUTES.CUSTOM_BUILT} className="home-btn home-btn--primary">
            Get a custom quote
            <ArrowRight size={16} />
          </Link>
          <Link to={ROUTES.RESOURCES} className="home-btn home-btn--ghost">
            Explore resources
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default AboutCta;
