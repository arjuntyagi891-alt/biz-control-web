// Reusable dropdown with inline error

function FormSelect({ name, value, onChange, onBlur, error, placeholder, options, disabled }) {
  return (
    <div className="form-field">
      <div className={`form-select-wrapper ${disabled ? "select-disabled" : ""} ${error ? "input-error" : ""}`}>
        <select
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className="form-select"
        >
          <option value="">{placeholder} {!placeholder.includes("optional") ? "*" : ""}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <span className="select-arrow">▾</span>
      </div>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export default FormSelect;