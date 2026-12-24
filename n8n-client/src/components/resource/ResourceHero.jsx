import { RESOURCE_TYPES } from "../../configs/constants";

const formatCount = (value) => (value ?? 0).toLocaleString("en-US");

const ResourceHero = ({ stats }) => {
  const items = [
    { label: "Resources", value: stats && formatCount(stats.total) },
    { label: "Categories", value: formatCount(RESOURCE_TYPES.length) },
    { label: "Total views", value: stats && formatCount(stats.total_views) },
  ];

  return (
    <section className="custom-hero resource-hero" aria-labelledby="resource-hero-title">
      <div className="home-container resource-hero__inner">
        <span className="home-eyebrow home-reveal">Share knowledge</span>
        <h1 id="resource-hero-title" className="custom-hero__title home-reveal">
          Resources <span className="custom-hero__highlight">&amp; Tools</span>
        </h1>
        <p className="custom-hero__text home-reveal">
          Documentation, scripts, tutorials and templates to help you build and run reliable n8n automations.
        </p>

        <dl className="resource-hero__stats home-reveal">
          {items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value ?? "–"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default ResourceHero;
