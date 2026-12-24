import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { STATS } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import { scrollToSection } from "../../utils/scroll.util";

const AboutHero = () => (
  <section className="custom-hero" aria-labelledby="about-hero-title">
    <div className="home-container about-hero__inner">
      <span className="home-eyebrow home-reveal">About N8N Hub</span>

      <h1 id="about-hero-title" className="custom-hero__title home-reveal">
        Building <span className="custom-hero__highlight">smarter automation</span> for modern businesses
      </h1>

      <p className="custom-hero__text home-reveal">
        N8N Hub delivers production-ready workflows, AI-powered integrations and custom automation systems that help
        teams reduce manual work, scale operations and move faster.
      </p>

      <div className="custom-hero__actions home-reveal">
        <Link to={ROUTES.HOME} className="home-btn home-btn--primary">
          Browse workflows
          <ArrowRight size={16} />
        </Link>
        <button type="button" className="home-btn home-btn--ghost" onClick={() => scrollToSection("services")}>
          See what we build
        </button>
      </div>

      <dl className="about-stats home-reveal">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default AboutHero;
