// Reusable text input with inline error

function FormInput({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  type = "text",
  maxLength,
  inputMode,
}) {
  return (
    <div className="form-field">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder || `${label}${label.includes("optional") ? "" : " *"}`}
        maxLength={maxLength}
        inputMode={inputMode}
        className={`form-input ${error ? "input-error" : ""}`}
        autoComplete="off"
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export default FormInput;