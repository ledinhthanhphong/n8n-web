import { Send } from "lucide-react";

import { BUDGET_OPTIONS, QUOTE_PROMISES, TIMELINE_OPTIONS } from "../../configs/constants";
import FormQuoteField from "../form/FormQuoteField";
import FormQuoteSelect from "../form/FormQuoteSelect";

const CustomBuiltQuoteForm = ({ form }) => (
  <section id="quote" className="custom-section" aria-labelledby="quote-title">
    <div className="home-container custom-quote">
      <div>
        <span className="home-eyebrow">Custom request</span>
        <h2 id="quote-title" className="custom-title">
          Get a custom quote
        </h2>
        <p className="custom-text">
          Tell us what you need. Our team will review your requirements and contact you shortly.
        </p>

        <ul className="custom-quote__promises">
          {QUOTE_PROMISES.map((item) => (
            <li key={item.title}>
              <span className="custom-icon">
                <item.icon size={20} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <form className="custom-quote__form" onSubmit={form.handleSubmit} noValidate>
        <FormQuoteField
          id="companyName"
          title="Company name"
          placeholder="Enter company name"
          autoComplete="organization"
          form={form}
        />
        <FormQuoteField
          id="contactPerson"
          title="Contact person"
          placeholder="Enter contact person"
          autoComplete="name"
          form={form}
        />
        <FormQuoteField
          id="email"
          type="email"
          title="Business email"
          placeholder="name@company.com"
          autoComplete="email"
          className="quote-field--wide"
          form={form}
        />
        <FormQuoteSelect id="budget" title="Budget range" placeholder="Select budget" data={BUDGET_OPTIONS} form={form} />
        <FormQuoteSelect
          id="timeline"
          title="Project timeline"
          placeholder="Select timeline"
          data={TIMELINE_OPTIONS}
          form={form}
        />
        <FormQuoteField
          id="description"
          title="Project details"
          placeholder="Describe the process you want to automate..."
          className="quote-field--wide"
          multiline
          rows={5}
          form={form}
        />

        <button type="submit" className="home-btn home-btn--primary custom-quote__submit" disabled={form.isSubmitting}>
          {form.isSubmitting ? "Sending..." : "Submit request"}
          {!form.isSubmitting && <Send size={16} />}
        </button>
      </form>
    </div>
  </section>
);

export default CustomBuiltQuoteForm;
