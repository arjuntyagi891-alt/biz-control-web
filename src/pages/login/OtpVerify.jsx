import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const STATIC_OTP = "1234";
function OtpVerify() {
  const navigate = useNavigate();
  const location = useLocation();

  // Read panel and mobile from LoginPage via route state
  const { panel, isStaff, mobile ,isSignUp, signUpData} = location.state || {};

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputs = useRef([]);

  // Auto focus first box on load
  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  // Countdown timer
  useEffect(() => {
    if (timer === 0) {
      setCanResend(true);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return; // only digits allowed
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // auto jump to next box
    if (value && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // go back on backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleResend = () => {
    setOtp(["", "", "", ""]);
    setTimer(30);
    setCanResend(false);
    inputs.current[0].focus();

    // TODO: call resend OTP API here when backend is ready
    // await axios.post('/api/resend-otp', { mobile });
  };
  
  const handleVerify = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length < 4) {
      alert("Please enter the complete 4-digit OTP");
      return;
    }
   
    if (enteredOtp !== STATIC_OTP) {
    alert("Invalid OTP! Please enter correct OTP");
    setOtp(["", "", "", ""]);
    inputs.current[0].focus();
    return;
  }
    // TODO: when backend is ready:
    // const response = await authService.verifyOtp({ mobile, otp: enteredOtp });
    // if (isSignUp) {
    //   await signUpService.completeRegistration({ ...signUpData, otp: enteredOtp });
    // }
    // localStorage.setItem("token", response.data.token);


    // For now navigate to dashboard directly
    navigate(`/${panel}/dashboard`, {
        state: { mobile, panel, isStaff },
    });
}

  return (
    <div className="otp-page">
      <h2 className="otp-title">
        We have sent an OTP to<br />your Mobile
      </h2>

      <p className="otp-desc">
        Please check your mobile number{" "}
        <strong>{mobile || "XXXXXXXXXX"}</strong> to get OTP
      </p>

      {/* 4 OTP input boxes */}
      <div className="otp-boxes">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputs.current[index] = el)}
            type="tel"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="otp-box"
          />
        ))}
      </div>

      {/* Timer / Resend */}
      <div className="otp-timer">
        {canResend ? (
          <p className="resend-text">
            Didn't Receive?{" "}
            <span className="resend-link" onClick={handleResend}>
              Resend OTP
            </span>
          </p>
        ) : (
          <p className="resend-text">
            Didn't Receive?{" "}
            <span className="resend-inactive">
              Resend OTP in 00:{String(timer).padStart(2, "0")}
            </span>
          </p>
        )}
      </div>

      <button onClick={handleVerify}>Verify</button>

      <p className="change-number" onClick={() => navigate(-1)}>
        ← Change Number
      </p>
    </div>
  );
}

export default OtpVerify;