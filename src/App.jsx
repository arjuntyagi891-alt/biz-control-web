import "./App.css";
import { Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Business from "./pages/Business";
import Property from "./pages/Property";
import Builder from "./pages/Builder";
import LoginPage from "./pages/login/LoginPage";
import OtpVerify from "./pages/login/OtpVerify";
import SignUpPage from "./pages/signup/SignUpPage";
import Dashboard from "./pages/dashboard/Dashboard";

function App() {
  return (
     <Routes>
        <Route path="/" element={<Welcome />} />

        <Route path="/business" element={<Business />} />
        <Route path="/business/login" element={<LoginPage />} />
        <Route path="/business/staff-login" element={<LoginPage />} />
        <Route path="/business/otp" element={<OtpVerify />} />
        <Route path="/business/staff-otp" element={<OtpVerify />} />

        <Route path="/property" element={<Property />} />
        <Route path="/property/login" element={<LoginPage />} />
        <Route path="/property/staff-login" element={<LoginPage />} />
        <Route path="/property/otp" element={<OtpVerify />} />
        <Route path="/property/staff-otp" element={<OtpVerify />} /> 

        <Route path="/builder" element={<Builder />} />
        <Route path="/builder/login" element={<LoginPage />} />
        <Route path="/builder/staff-login" element={<LoginPage />} />
        <Route path="/builder/otp" element={<OtpVerify />} />
        <Route path="/builder/staff-otp" element={<OtpVerify />} /> 
        <Route path="/business/signup" element={<SignUpPage />} />
        <Route path="/property/signup" element={<SignUpPage />} />
        <Route path="/builder/signup" element={<SignUpPage />} />  

        <Route path="/:panel/dashboard" element={<Dashboard />} />
     </Routes>
  );
}

export default App;