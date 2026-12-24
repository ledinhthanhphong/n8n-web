import { ArrowRight, Check, Wrench } from "lucide-react";

import { BADGES, CUSTOM_WORKFLOW_GRAPH } from "../../configs/constants";
import { scrollToSection } from "../../utils/scroll.util";
import WorkflowGraph from "../home/WorkflowGraph";

const CustomBuiltHero = () => (
  <section className="custom-hero" aria-labelledby="custom-hero-title">
    <div className="home-container custom-hero__inner">
      <div className="custom-hero__copy">
        <p className="custom-hero__pill home-reveal">
          <span className="custom-hero__pill-tag">
            <Wrench size={12} />
            CUSTOM
          </span>
          Tailored automation systems
        </p>

        <h1 id="custom-hero-title" className="custom-hero__title home-reveal">
          Custom solutions <span className="custom-hero__highlight">built around your business</span>
        </h1>

        <p className="custom-hero__text home-reveal">
          Tailored AI automation systems built specifically for your workflows, business operations, internal
          processes and scaling goals.
        </p>

        <div className="custom-hero__actions home-reveal">
          <button type="button" className="home-btn home-btn--primary" onClick={() => scrollToSection("quote")}>
            Get a custom quote
            <ArrowRight size={16} />
          </button>
          <button type="button" className="home-btn home-btn--ghost" onClick={() => scrollToSection("process")}>
            See how it works
          </button>
        </div>

        <ul className="custom-hero__badges home-reveal">
          {BADGES.map((badge) => (
            <li key={badge}>
              <Check size={16} />
              {badge}
            </li>
          ))}
        </ul>
      </div>

      <div className="custom-hero__visual home-reveal">
        <WorkflowGraph graph={CUSTOM_WORKFLOW_GRAPH} />
      </div>
    </div>
  </section>
);

export default CustomBuiltHero;
