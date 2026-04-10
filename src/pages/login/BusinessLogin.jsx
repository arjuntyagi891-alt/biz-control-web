// import { useNavigate } from "react-router-dom";
// import indiaFlag from "../../assets/india.png";

// function BusinessLogin() {
//   const navigate = useNavigate();

//   return (
//     <div className="container">
//       <div className="overlay"></div>
//       <div className="login-content">
//         <p className="login-welcome">
//           Welcome to <span className="brand">Biz Control</span>
//         </p>
//         <p className="login-tagline">World's First & Fastest Property Selling App</p>

//         <h2 className="login-heading">Login</h2>

//         <div className="phone-input-box">
//           <img src={indiaFlag} alt="India" className="flag" />
//           <span className="dropdown-arrow">▾</span>
//           <input type="tel" placeholder="Mobile number" maxLength={10} />
//         </div>

//         <button onClick={() => navigate("/business/otp")}>Request OTP</button>

//         <p className="signup-text">
//           Don't have an Account?{" "}
//           <span className="signup-link" onClick={() => navigate("/business/signup")}>
//             Sign Up
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default BusinessLogin;