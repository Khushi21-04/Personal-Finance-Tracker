
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/Register.css";
import { Wallet } from "lucide-react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://personal-finance-tracker-ah3k.onrender.com/api/auth/register",
        formData
      );

      console.log(response.data);
      alert("Registration Successful!");

      setFormData({
        name: "",
        email: "",
        password: "",
      });

      setShowPassword(false);
    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server not reachable");
      }
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">

        <div className="register-brand">
          <div className="brand-icon"><Wallet size={23} strokeWidth={2} /></div>
          <span>Personal Finance Manager</span>
        </div>

        <div className="register-heading">
          <h1>Create your account</h1>
          <p>Start managing your income and expenses today.</p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="register-email">Email address</label>
            <input
              id="register-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="register-password">Password</label>

            <div className="password-wrapper">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <div className="login-link">
          Already have an account? <Link to="/">Sign in</Link>
        </div>

        <div className="register-footer">
          Personal Finance Tracker
        </div>

      </div>
    </div>
  );
}

export default Register;
