import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Navbar({ setIsLoggedIn }) {
    const navigate = useNavigate();
    

  const handleLogout = () => {
    localStorage.removeItem("token");
     setIsLoggedIn(false);
    navigate("/"); 
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid">

        <a className="navbar-brand brand-wrapper" href="#">
          {/* <span className="brand-logo">$</span> */}
          <span className="brand-title">Expense Tracker</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink to="/dashboard" className="nav-link">
                Dashboard
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/report" className="nav-link">
                Reports
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/settings" className="nav-link">
                Settings
              </NavLink>
            </li>

            <li className="nav-item">
              <button
                className="nav-link logout-btn"
                onClick={handleLogout}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "#fff"
                }}
              >
                Logout
              </button>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
