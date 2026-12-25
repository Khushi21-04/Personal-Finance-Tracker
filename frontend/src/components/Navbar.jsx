
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../ThemeContext";
import { Wallet } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="app-navbar">
      <Link to="/dashboard" className="navbar-brand">
        <span className="navbar-brand-icon"><div className="brand-icon">
  <Wallet size={23} strokeWidth={2} />
</div></span>
        <span>Personal Finance Manager</span>
      </Link>

      <div className="navbar-actions">
        <Link to="/dashboard" className="navbar-link">
          Dashboard
        </Link>

        <Link to="/transactions" className="navbar-link">
          Transactions
        </Link>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <button className="navbar-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
