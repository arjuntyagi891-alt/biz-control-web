import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const COUNTRIES = [
  { name: "Afghanistan", code: "AF", dial: "+93", img: "af" },
  { name: "Albania", code: "AL", dial: "+355", img: "al" },
  { name: "Algeria", code: "DZ", dial: "+213", img: "dz" },
  { name: "Argentina", code: "AR", dial: "+54", img: "ar" },
  { name: "Australia", code: "AU", dial: "+61", img: "au" },
  { name: "Austria", code: "AT", dial: "+43", img: "at" },
  { name: "Bangladesh", code: "BD", dial: "+880", img: "bd" },
  { name: "Belgium", code: "BE", dial: "+32", img: "be" },
  { name: "Brazil", code: "BR", dial: "+55", img: "br" },
  { name: "Canada", code: "CA", dial: "+1", img: "ca" },
  { name: "China", code: "CN", dial: "+86", img: "cn" },
  { name: "France", code: "FR", dial: "+33", img: "fr" },
  { name: "Germany", code: "DE", dial: "+49", img: "de" },
  { name: "India", code: "IN", dial: "+91", img: "in" },
  { name: "Indonesia", code: "ID", dial: "+62", img: "id" },
  { name: "Italy", code: "IT", dial: "+39", img: "it" },
  { name: "Japan", code: "JP", dial: "+81", img: "jp" },
  { name: "Mexico", code: "MX", dial: "+52", img: "mx" },
  { name: "Netherlands", code: "NL", dial: "+31", img: "nl" },
  { name: "New Zealand", code: "NZ", dial: "+64", img: "nz" },
  { name: "Nigeria", code: "NG", dial: "+234", img: "ng" },
  { name: "Pakistan", code: "PK", dial: "+92", img: "pk" },
  { name: "Russian Federation", code: "RU", dial: "+7", img: "ru" },
  { name: "Saudi Arabia", code: "SA", dial: "+966", img: "sa" },
  { name: "South Africa", code: "ZA", dial: "+27", img: "za" },
  { name: "South Korea", code: "KR", dial: "+82", img: "kr" },
  { name: "Spain", code: "ES", dial: "+34", img: "es" },
  { name: "Sweden", code: "SE", dial: "+46", img: "se" },
  { name: "Switzerland", code: "CH", dial: "+41", img: "ch" },
  { name: "United Arab Emirates", code: "AE", dial: "+971", img: "ae" },
  { name: "United Kingdom", code: "GB", dial: "+44", img: "gb" },
  { name: "United States", code: "US", dial: "+1", img: "us" },
];

const flagUrl = (img) => `https://flagcdn.com/w40/${img}.png`;

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const path = location.pathname;
  const panel = path.split("/")[1];
  const isStaff = path.includes("staff");

  const [mobile, setMobile] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(
    COUNTRIES.find((c) => c.code === "IN")
  );
  const [showPicker, setShowPicker] = useState(false);
  const [search, setSearch] = useState("");

  const filteredCountries = COUNTRIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleRequestOtp = () => {
    if (mobile.length < 6) return alert("Please enter a valid mobile number");
    // navigate(`/${panel}/otp`, { state: { mobile, panel, isStaff } }); // wire up later
  };

  return (
    <div className="container">
      <div className="overlay"></div>

      <div className="login-content">
        <p className="login-welcome">
          Welcome to <span className="brand">Biz Control</span>
        </p>
        <p className="login-tagline">World's First & Fastest Property Selling App</p>

        <h2 className="login-heading">Login</h2>

        <div className="phone-input-box">
          <div className="flag-dropdown" onClick={() => setShowPicker(true)}>
            <img
              src={flagUrl(selectedCountry.img)}
              alt={selectedCountry.name}
              className="flag-img"
            />
            <span className="dropdown-arrow">▾</span>
          </div>
          <input
            type="tel"
            placeholder="Mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/, ""))}
            maxLength={15}
          />
        </div>

        <button onClick={handleRequestOtp}>Request OTP</button>

        {!isStaff && (
          <p className="signup-text">
            Don't have an Account?{" "}
            <span className="signup-link" onClick={() => navigate(`/${panel}/signup`)}>
              Sign Up
            </span>
          </p>
        )}
      </div>

      {/* Country Picker Modal */}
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
              {filteredCountries.map((country) => (
                <div
                  key={country.code}
                  className="picker-item"
                  onClick={() => {
                    setSelectedCountry(country);
                    setShowPicker(false);
                    setSearch("");
                  }}
                >
                  <img
                    src={flagUrl(country.img)}
                    alt={country.name}
                    className="picker-flag-img"
                  />
                  <span className="picker-name">
                    {country.name} ({country.code})
                  </span>
                  <span className="picker-dial">{country.dial}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LoginPage;