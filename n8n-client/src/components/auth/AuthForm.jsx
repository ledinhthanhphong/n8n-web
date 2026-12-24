import { ArrowRight, CircleAlert, LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";

/* Server errors are read from form.status. */
const AuthForm = ({ form, title, text, submitLabel, submittingLabel, switchText, switchLabel, switchTo, children }) => (
  <section className="auth-form" aria-labelledby="auth-title">
    <h1 id="auth-title" className="auth-form__title">
      {title}
    </h1>
    <p className="auth-form__text">{text}</p>

    <form className="auth-form__fields" onSubmit={form.handleSubmit} noValidate>
      {form.status && (
        <p className="auth-form__alert" role="alert">
          <CircleAlert size={18} />
          {form.status}
        </p>
      )}

      {children}

      <button type="submit" className="home-btn home-btn--primary auth-form__submit" disabled={form.isSubmitting}>
        {form.isSubmitting ? submittingLabel : submitLabel}
        {form.isSubmitting ? <LoaderCircle className="auth-form__spinner" size={16} /> : <ArrowRight size={16} />}
      </button>
    </form>

    <p className="auth-form__switch">
      {switchText}{" "}
      <Link to={switchTo} className="auth-link">
        {switchLabel}
      </Link>
    </p>
  </section>
);

export default AuthForm;
