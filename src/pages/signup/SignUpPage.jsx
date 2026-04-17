import { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import COUNTRIES from "../../constants/countries";
import LOCATION_DATA from "../../constants/locationData";
import { VALIDATORS, isFormValid, validateForm} from "./utils/validation";
import FormInput   from "./components/FormInput";
import FormSelect  from "./components/FormSelect";
import MobileInput from "./components/MobileInput";

// ── Initial state ─────────────────────────────────────────────
const INITIAL_FORM = {
  logo:        null,
  yourName:    "",
  companyName: "",
  mobile:      "",
  email:       "",
  country:     "",
  state:       "",
  city:        "",
  pincode:     "",
  gstNo:       "",
  referral:    "",
};

function SignUpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const panel    = location.pathname.split("/")[1];

  // ── Logo state ───────────────────────────────────────────────
  const [showLogoPicker, setShowLogoPicker] = useState(false);
  const fileInputRef              = useRef(null);

  // ── Form state ───────────────────────────────────────────────
  const [formData, setFormData]   = useState(INITIAL_FORM);
  const [errors, setErrors]       = useState({});
  const [touched, setTouched]     = useState({});

  // Country code for mobile (separate from form country dropdown)
  const [dialCountry, setDialCountry] = useState(
    COUNTRIES.find((c) => c.code === "IN")
  );

  // ── Location derived data ────────────────────────────────────
  const selectedCountryData = LOCATION_DATA[
    COUNTRIES.find((c) => c.name === formData.country)?.code
  ];
  const stateOptions = selectedCountryData ? Object.keys(selectedCountryData.states) : [];
  const cityOptions  = (selectedCountryData && formData.state)
    ? (selectedCountryData.states[formData.state] || [])
    : [];

  // ── Handlers ─────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Reset dependent fields
    const updates = { [name]: value };
    if (name === "country") { updates.state = ""; updates.city = ""; }
    if (name === "state")   { updates.city = ""; }

    const newFormData = { ...formData, ...updates };
    setFormData(newFormData);

    // Live validate only if field already touched
    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: VALIDATORS[name]?.(value) || null,
      }));
    }
  };

  const handleMobileChange = (value) => {
    setFormData((prev) => ({ ...prev, mobile: value }));
    if (touched.mobile) {
      setErrors((prev) => ({ ...prev, mobile: VALIDATORS.mobile(value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: VALIDATORS[name]?.(value) || null,
    }));
  };

  const handleMobileBlur = () => {
    setTouched((prev) => ({ ...prev, mobile: true }));
    setErrors((prev) => ({ ...prev, mobile: VALIDATORS.mobile(formData.mobile) }));
  };

  // When mobile country picker changes — also sync country dropdown
  const handleDialCountryChange = (country) => {
    setDialCountry(country);
    setFormData((prev) => ({
      ...prev,
      country: country.name,
      state: "",
      city: "",
    }));
  };

  const handleNext = () => {
    // Touch all fields to show all errors
    const allTouched = Object.keys(INITIAL_FORM).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    // Validate using the shared validateForm (handles logo object correctly)
    const newErrors = validateForm(formData);
    setErrors(newErrors);

    // Stop if there are any errors
    if (Object.keys(newErrors).length > 0) return;

    // TODO: when backend is ready:
    // const formPayload = new FormData();
    // if (formData.logo?.file) formPayload.append("logo", formData.logo.file);
    // Object.entries(formData).forEach(([k, v]) => {
    //   if (k !== "logo") formPayload.append(k, v);
    // });


    // Navigate to OTP page — pass all signup data so OTP page can
    // complete registration after verification
    
    navigate(`/${panel}/otp`, {
    state: {
      mobile: formData.mobile,
      panel,
      isStaff: false,
      isSignUp: true,               // flag so OTP page knows this is signup, not login
      signUpData: {                 // full payload ready for backend later
        ...formData,
        logo: undefined,
        hasLogo: !!formData.logo,
        dialCode: dialCountry.dial,
        
      },
    },
  });
};
    
  // ── Logo handlers ────────────────────────────────────────────
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }
    const preview = URL.createObjectURL(file);
    setFormData((prev) => ({ ...prev, logo: { file, preview } }));
    setTouched((prev) => ({ ...prev, logo: true }));
    setErrors((prev) => ({ ...prev, logo: null }));
    setShowLogoPicker(false);
    e.target.value = "";
  };

  const handleRemoveLogo = () => {
    if (formData.logo?.preview) URL.revokeObjectURL(formData.logo.preview);
    setFormData((prev) => ({ ...prev, logo: null }));
    setErrors((prev) => ({ ...prev, logo: "Logo is required" }));
  };

  const formReady = isFormValid(formData);

  // ── Render ───────────────────────────────────────────────────
  return (
    <div className="signup-page">

      {/* Header */}
      <h1 className="signup-title">Sign Up</h1>

      {/* Logo Upload */}
      <p className="signup-section-label">Upload Picture / logo</p>
      <div className="signup-logo-wrapper">
        {formData.logo ? (
          <div className="logo-preview-container">
            <img src={formData.logo.preview} alt="Uploaded logo" className="logo-preview-img" />
            <button className="logo-delete-btn" onClick={handleRemoveLogo} type="button" aria-label="Remove logo">
              🗑
            </button>
          </div>
        ) : (
          <button className={`logo-upload-circle ${touched.logo && errors.logo ? "logo-upload-error" : ""}`} onClick={() => setShowLogoPicker(true)} type="button">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
              stroke={touched.logo && errors.logo ? "#cc0000" : "#aaa"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 16 12 12 8 16" />
              <line x1="12" y1="12" x2="12" y2="21" />
              <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
            </svg>
            <span className="logo-upload-label">Upload Logo</span>
          </button>
        )}
        {touched.logo && errors.logo && (
          <span className="field-error">{errors.logo}</span>
        )}
      </div>
      <input ref={fileInputRef} type="file" accept="image/*"
        style={{ display: "none" }} onChange={handleFileChange} />

      {/* Personal / Company Details */}
      <p className="signup-section-label">Fill Your Personal / Company Details</p>

      <div className="form-grid">
      <FormInput
        label="Your Name"
        name="yourName"
        value={formData.yourName}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.yourName ? errors.yourName : null}
        placeholder="Your Name *"
      />

      <FormInput
        label="Company Name"
        name="companyName"
        value={formData.companyName}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.companyName ? errors.companyName : null}
        placeholder="Company Name *"
      />

      <MobileInput
        value={formData.mobile}
        onChange={handleMobileChange}
        onBlur={handleMobileBlur}
        error={touched.mobile ? errors.mobile : null}
        selectedCountry={dialCountry}
        onCountryChange={handleDialCountryChange}
      />

      <FormInput
        label="Email (optional)"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.email ? errors.email : null}
        placeholder="Email (optional)"
      />

      <FormSelect
        name="country"
        value={formData.country}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.country ? errors.country : null}
        placeholder="Select Country"
        options={COUNTRIES.map((c) => c.name)}
      />

      <FormSelect
        name="state"
        value={formData.state}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.state ? errors.state : null}
        placeholder="Select State"
        options={stateOptions}
        disabled={!formData.country || stateOptions.length === 0}
      />

      <FormSelect
        name="city"
        value={formData.city}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.city ? errors.city : null}
        placeholder="Select City"
        options={cityOptions}
        disabled={!formData.state || cityOptions.length === 0}
      />

      <FormInput
        label="Pincode"
        name="pincode"
        value={formData.pincode}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.pincode ? errors.pincode : null}
        placeholder="Pincode *"
        maxLength={6}
        inputMode="numeric"
      />

      <FormInput
        label="GST No (optional)"
        name="gstNo"
        value={formData.gstNo}
        onChange={(e) => handleChange({ target: { name: "gstNo", value: e.target.value.toUpperCase() } })}
        onBlur={handleBlur}
        error={touched.gstNo ? errors.gstNo : null}
        placeholder="Gst no (optional)"
      />

      <FormInput
        label="Referral (optional)"
        name="referral"
        value={formData.referral}
        onChange={handleChange}
        onBlur={handleBlur}
        error={null}
        placeholder="Referral (optional)"
      />
      </div>

      {/* Bottom Buttons */}
      <div className="signup-actions">
        <button className="btn-back" onClick={() => navigate(-1)} type="button">Back</button>
        <button
          className="btn-next"
          onClick={handleNext}
          type="button"
          disabled={false} // lets handleNext show errors; or use `disabled={!formReady}` for hard disable
        >
          Next
        </button>
      </div>

      <p className="signin-text">
        Already have an Account?{" "}
        <span className="signin-link" onClick={() => navigate(`/${panel}/login`)}>Sign in</span>
      </p>

      {/* Logo bottom sheet picker */}
      {showLogoPicker && (
        <div className="picker-overlay" onClick={() => setShowLogoPicker(false)}>
          <div className="picker-modal signup-picker" onClick={(e) => e.stopPropagation()}>
            <button className="signup-picker-btn" onClick={() => { setShowLogoPicker(false); fileInputRef.current?.click(); }} type="button">
              Open Gallery / Files
            </button>
            <button className="signup-picker-btn" onClick={() => setShowLogoPicker(false)} type="button">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SignUpPage;