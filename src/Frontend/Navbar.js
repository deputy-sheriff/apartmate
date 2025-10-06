import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const getActive = (path) => {
    return location.pathname === path ? "navbar-link active" : "navbar-link";
  };

  return (
    <div className="navbar">
      <div className="navbar-logo-area">
        <div className="navbar-svg">
          <svg xmlns="http://www.w3.org/2000/svg" width="45" height="24" display="flex-start" viewBox="0 0 75 34" fill="none">
            <path d="M63.2705 33.4961H74.4359L37.2179 0L0 33.4961H11.1654L37.2179 10.0116L63.2705 33.4961ZM18.609 6.73645V0H7.44359V16.7481L18.609 6.73645Z" fill="#FCA311"/>
          </svg>
        </div>
        <div className="navbar-logo">
          <span className="apart">Apart</span>
          <span className="mate">Mate</span>
        </div>
      </div>
      {/* Hamburger menu for mobile */}
      <div className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
      {/* Desktop links */}
      <div className="navbar-links">
        <div className={getActive("/LandingPage")} onClick={() => navigate("/LandingPage")}>Home</div>
        <div className={getActive("/Searchpage")} onClick={() => navigate("/Searchpage")}>Apartments</div>
        <div className={getActive("/Roommate")} onClick={() => navigate("/Roommate")}>Find Roommate</div>
        <div className={getActive("/agent/listing")} onClick={() => navigate("/agent/listing")}>Add Listing</div>
      </div>
      <div className="navbar-get-started">
        <div className="get-started-text">Get Started</div>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar-mobile-menu">
          <div className={getActive("/LandingPage")} onClick={() => {navigate("/LandingPage"); setMenuOpen(false);}}>Home</div>
          <div className={getActive("/Searchpage")} onClick={() => {navigate("/Searchpage"); setMenuOpen(false);}}>Apartments</div>
          <div className={getActive("/Roommate")} onClick={() => {navigate("/Roommate"); setMenuOpen(false);}}>Find Roommate</div>
          <div className={getActive("/agent/listing")} onClick={() => {navigate("/agent/listing"); setMenuOpen(false);}}>Add Listing</div>
        </div>
      )}
    </div>
  );
};

export default Navbar;