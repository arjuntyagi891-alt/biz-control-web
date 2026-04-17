import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import COUNTRIES from "../../constants/countries";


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
  const otpRoute = isStaff ? `/${panel}/staff-otp` : `/${panel}/otp`;


  // TODO: call request OTP API here when backend is ready
  // await axios.post('/api/request-otp', { mobile: selectedCountry.dial + mobile });

  // Navigate to OTP page passing mobile, panel, isStaff
  navigate(otpRoute, {
    state: { mobile, panel, isStaff },
  });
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