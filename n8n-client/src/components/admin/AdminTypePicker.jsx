const AdminTypePicker = ({ types, form }) => {
  const error = form.touched.type && form.errors.type;

  return (
    <div role="group" aria-labelledby="type-label" aria-describedby={error ? "type-error" : undefined}>
      <span id="type-label" className="quote-field__label">
        Type
      </span>
      <div className="admin-types">
        {types.map((type) => (
          <button
            key={type.value}
            type="button"
            aria-pressed={form.values.type === type.value}
            onClick={() => form.setFieldValue("type", type.value)}
          >
            <type.icon size={17} />
            {type.label}
          </button>
        ))}
      </div>
      {error && (
        <p id="type-error" className="quote-field__error">
          {error}
        </p>
      )}
    </div>
  );
};

export default AdminTypePicker;
