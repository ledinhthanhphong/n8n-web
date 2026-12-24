import { InputBase } from "@mui/material";

const FormQuoteField = ({ id, title, form, className = "", autoComplete, ...inputProps }) => {
  const error = form.touched[id] && form.errors[id];

  return (
    <div className={`quote-field ${className}`}>
      <label className="quote-field__label" htmlFor={id}>
        {title}
      </label>
      <InputBase
        {...inputProps}
        id={id}
        name={id}
        className="quote-field__control"
        value={form.values[id]}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        error={Boolean(error)}
        autoComplete={autoComplete}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="quote-field__error">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormQuoteField;
