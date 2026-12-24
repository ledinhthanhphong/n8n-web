import { STACKS } from "../../configs/constants";
import CustomBuiltSectionHeader from "../custom-built/CustomBuiltSectionHeader";

const AboutStack = () => (
  <section className="custom-section" aria-labelledby="stack-title">
    <div className="home-container">
      <CustomBuiltSectionHeader
        id="stack-title"
        eyebrow="Technology stack"
        title="What our systems are made of"
        text="The building blocks behind every automation we deliver."
      />

      <ul className="about-stack">
        {STACKS.map((item) => (
          <li key={item.label}>
            <span className="custom-icon">
              <item.icon size={20} />
            </span>
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default AboutStack;
