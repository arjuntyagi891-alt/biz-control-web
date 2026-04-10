import { useNavigate } from "react-router-dom";
import logo from "../assets/logo_image.png";

function Property() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="overlay"></div>

      <div className="content">
        <div className="logo-box">
          <img src={logo} alt="logo" />
        </div>
        <h1 className="title">Biz Control</h1>
        <p className="subtitle">One Stop Solution</p>

        <h2 className="welcome-text">WELCOME</h2>

        <button onClick={() => navigate("/property/login", { state: { panel: "property", isStaff: false } })}>
          Dealer Login
        </button>

        <button onClick={() => navigate("/property/staff-login", { state: { panel: "property", isStaff: true } })}>
          Staff Login
        </button>
      </div>
    </div>
  );
}

export default Property;