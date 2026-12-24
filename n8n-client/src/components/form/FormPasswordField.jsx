import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import FormQuoteField from "./FormQuoteField";

const FormPasswordField = (props) => {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <FormQuoteField
      {...props}
      type={visible ? "text" : "password"}
      endAdornment={
        <button
          type="button"
          className="quote-field__toggle"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((prev) => !prev)}
        >
          <Icon size={18} />
        </button>
      }
    />
  );
};

export default FormPasswordField;
