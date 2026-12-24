import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { STEPS } from "../../configs/constants";
import CustomBuiltSectionHeader from "./CustomBuiltSectionHeader";

const CustomBuiltProcess = () => {
  const [activeStep, setActiveStep] = useState(0);
  const { icon: ActiveIcon, num, visTitle, visDesc, tags } = STEPS[activeStep];

  return (
    <section id="process" className="custom-section" aria-labelledby="process-title">
      <div className="home-container">
        <CustomBuiltSectionHeader
          id="process-title"
          eyebrow="Work process"
          title="3 clear steps from idea to product"
          text="You always know what stage your workflow is in, what needs to be prepared, and when it can be used."
        />

        <div className="custom-process">
          <ol className="custom-process__steps">
            {STEPS.map((step, index) => (
              <li key={step.num}>
                <button
                  type="button"
                  className="custom-step"
                  aria-pressed={activeStep === index}
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  <span className="custom-icon">
                    <step.icon size={20} />
                  </span>
                  <span>
                    <span className="custom-step__title">{step.title}</span>
                    <span className="custom-step__text">{step.detail}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="custom-preview">
            <div className="custom-preview__progress" aria-hidden="true">
              {STEPS.map((step, index) => (
                <span key={step.num} data-done={index <= activeStep} />
              ))}
            </div>

            <div key={num} className="custom-preview__body home-reveal">
              <span className="custom-preview__icon">
                <ActiveIcon size={40} />
              </span>
              <span className="custom-preview__count">
                Step {activeStep + 1} of {STEPS.length}
              </span>
              <h3 className="custom-preview__title">{visTitle}</h3>
              <p className="custom-preview__text">{visDesc}</p>
              <ul className="custom-preview__tags">
                {tags.map((tag) => (
                  <li key={tag}>
                    <CheckCircle2 size={14} />
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomBuiltProcess;
