import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Business from "./pages/Business";
import Property from "./pages/Property";
import Builder from "./pages/Builder";
import LoginPage from "./pages/login/LoginPage";
// import BusinessLogin from "./pages/login/BusinessLogin";
// import BusinessStaffLogin from "./pages/login/BusinessStaffLogin";
// import PropertyLogin from "./pages/login/PropertyLogin";
// import PropertyStaffLogin from "./pages/login/PropertyStaffLogin";
// import BuilderLogin from "./pages/login/BuilderLogin";
// import BuilderStaffLogin from "./pages/login/BuilderStaffLogin";


function App() {
  return (
     <Routes>
        <Route path="/" element={<Welcome />} />

        <Route path="/business" element={<Business />} />
        <Route path="/business/login" element={<LoginPage />} />
        <Route path="/business/staff-login" element={<LoginPage />} />

        <Route path="/property" element={<Property />} />
        <Route path="/property/login" element={<LoginPage />} />
        <Route path="/property/staff-login" element={<LoginPage />} />

        <Route path="/builder" element={<Builder />} />
        <Route path="/builder/login" element={<LoginPage />} />
        <Route path="/builder/staff-login" element={<LoginPage />} />
     </Routes>
  );
}

export default App;