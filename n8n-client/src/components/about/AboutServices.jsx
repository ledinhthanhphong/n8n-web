import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

import { SERVICES } from "../../configs/constants";
import CustomBuiltSectionHeader from "../custom-built/CustomBuiltSectionHeader";

const AboutServices = () => (
  <section id="services" className="custom-section" aria-labelledby="services-title">
    <div className="home-container">
      <CustomBuiltSectionHeader
        id="services-title"
        eyebrow="What we build"
        title="Practical automation products for real operations"
        text="Start from a ready-made workflow, have one built for you, or learn to run your own."
      />

      <ul className="custom-cases">
        {SERVICES.map((service) => (
          <li key={service.title} className="custom-case about-service" style={{ "--case-color": service.color }}>
            <span className="custom-icon">
              <service.icon size={20} />
            </span>
            <h3 className="custom-case__title">{service.title}</h3>
            <p className="custom-case__text">{service.description}</p>

            <ul className="about-service__items">
              {service.items.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>

            <Link to={service.path} className="about-service__link">
              {service.linkLabel}
              <ArrowRight size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default AboutServices;
