import { useState } from "react";
import COUNTRIES from "../../../constants/countries";

const flagUrl = (img) => `https://flagcdn.com/w40/${img}.png`;

function MobileInput({ value, onChange, onBlur, error, selectedCountry, onCountryChange }) {
  const [showPicker, setShowPicker] = useState(false);
  const [search, setSearch]         = useState("");

  const filtered = COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="form-field">
        <div className={`phone-input-box ${error ? "input-error" : ""}`}>
          <div className="flag-dropdown" onClick={() => setShowPicker(true)}>
            <img src={flagUrl(selectedCountry.img)} alt={selectedCountry.name} className="flag-img" />
            <span className="dropdown-arrow">▾</span>
          </div>
          <input
            type="tel"
            placeholder="Mobile Number *"
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
            onBlur={onBlur}
            maxLength={15}
            inputMode="numeric"
          />
        </div>
        {error && <span className="field-error">{error}</span>}
      </div>

      {showPicker && (
        <div className="picker-overlay" onClick={() => setShowPicker(false)}>
          <div className="picker-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="picker-title">Select a country</h3>
            <input
              className="picker-search"
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
            <div className="picker-list">
              {filtered.map((country) => (
                <div
                  key={country.code}
                  className="picker-item"
                  onClick={() => {
                    onCountryChange(country);
                    setShowPicker(false);
                    setSearch("");
                  }}
                >
                  <img src={flagUrl(country.img)} alt={country.name} className="picker-flag-img" />
                  <span className="picker-name">{country.name} ({country.code})</span>
                  <span className="picker-dial">{country.dial}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileInput;