import { InputBase, MenuItem, Select } from "@mui/material";
import { ChevronDown } from "lucide-react";

const FormQuoteSelect = ({ id, title, placeholder, data, form, menuClassName = "" }) => {
  const error = form.touched[id] && form.errors[id];

  return (
    <div className="quote-field">
      <label className="quote-field__label" id={`${id}-label`} htmlFor={id}>
        {title}
      </label>
      <Select
        id={id}
        name={id}
        labelId={`${id}-label`}
        displayEmpty
        value={form.values[id]}
        onChange={form.handleChange}
        onBlur={form.handleBlur}
        error={Boolean(error)}
        input={<InputBase className="quote-field__control" />}
        IconComponent={ChevronDown}
        MenuProps={{ slotProps: { paper: { className: `quote-menu ${menuClassName}` } } }}
      >
        {placeholder && (
          <MenuItem value="" disabled>
            <span className="quote-field__placeholder">{placeholder}</span>
          </MenuItem>
        )}
        {data.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.title}
          </MenuItem>
        ))}
      </Select>
      {error && <p className="quote-field__error">{error}</p>}
    </div>
  );
};

export default FormQuoteSelect;
