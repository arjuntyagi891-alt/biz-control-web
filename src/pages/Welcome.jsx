import { useNavigate } from "react-router-dom";
import indiaFlag from "../assets/india.png";
import logo  from "../assets/logo_image.png";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="overlay"></div>

      <div className="content">
        <div className="made-in">
          <img src={indiaFlag} alt="India Flag" />
          <span>Made in Bharat</span>
        </div>
        <div className="logo-box">
        <img src={logo} alt="logo" />
        </div>
        <h1 className="title">Biz Control</h1>
        <p className="subtitle">One Stop Solution</p>

        <h2 className="welcome-text">WELCOME</h2>

        <button onClick={() => navigate("/business")}>
          Business Panel
        </button>

        <button onClick={() => navigate("/property")}>
          Property Dealer Panel
        </button>

        <button onClick={() => navigate("/builder")}>
          Builder Panel
        </button>
      </div>
    </div>
  );
}

export default Welcome;