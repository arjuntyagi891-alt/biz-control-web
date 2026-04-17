// All validation logic — pure functions, no UI dependencies

export const VALIDATORS = {
  logo: (value) => {
  if (!value || !value.file) return "Logo is required";
  return null;
  },
  yourName: (value) => {
    if (!value.trim()) return "Name is required";
    if (value.trim().length < 2) return "Name must be at least 2 characters";
    return null;
  },

  companyName: (value) => {
    if (!value.trim()) return "Company name is required";
    return null;
  },

  mobile: (value) => {
    if (!value.trim()) return "Mobile number is required";
    if (!/^\d{6,15}$/.test(value)) return "Enter a valid mobile number";
    return null;
  },

  email: (value) => {
    if (!value.trim()) return null; // optional
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address";
    return null;
  },

  country: (value) => {
    if (!value) return "Please select a country";
    return null;
  },

  state: (value) => {
    if (!value) return "Please select a state";
    return null;
  },

  city: (value) => {
    if (!value) return "Please select a city";
    return null;
  },

  pincode: (value) => {
    if (!value.trim()) return "Pincode is required";
    if (!/^\d{6}$/.test(value)) return "Pincode must be exactly 6 digits";
    return null;
  },

  gstNo: (value) => {
    if (!value.trim()) return null; // optional
    // GST format: 2 digits + 10 char PAN + 1 digit + 1 char + 1 char
    if (!/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/.test(value.toUpperCase())) {
      return "Enter a valid GST number (e.g. 27ABCDE1234F1Z5)";
    }
    return null;
  },

  referral: () => null, // always optional, no validation
};

// Validates the entire form — returns errors object
export const validateForm = (formData) => {
  const errors = {};
  Object.keys(VALIDATORS).forEach((field) => {
    const error = VALIDATORS[field](formData[field] ?? (field === "logo" ? null : "" ));
    if (error) errors[field] = error;
  });
  return errors;
};

// Checks if form is ready to submit (no errors)
export const isFormValid = (formData) => {
  return Object.keys(validateForm(formData)).length === 0;
};