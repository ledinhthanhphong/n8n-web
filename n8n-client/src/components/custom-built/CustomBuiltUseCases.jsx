import { USE_CASES } from "../../configs/constants";
import CustomBuiltSectionHeader from "./CustomBuiltSectionHeader";

const CustomBuiltUseCases = () => (
  <section className="custom-section" aria-labelledby="use-cases-title">
    <div className="home-container">
      <CustomBuiltSectionHeader
        id="use-cases-title"
        eyebrow="Example applications"
        title="What we can automate for you"
        text="Each solution is built specifically for you, with no generic templates for everyone."
      />

      <ul className="custom-cases">
        {USE_CASES.map((item) => (
          <li key={item.label} className="custom-case" style={{ "--case-color": item.color }}>
            <div className="custom-case__top">
              <span className="custom-icon">
                <item.icon size={20} />
              </span>
              <span className="custom-case__tag">{item.tag}</span>
            </div>
            <h3 className="custom-case__title">{item.label}</h3>
            <p className="custom-case__text">{item.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default CustomBuiltUseCases;
