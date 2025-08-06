import React from 'react';
import './Footer.css';

const Footer = () => (
  <footer className="footer-root">
    <div className="footer-about">
      <div className="footer-title">About Us</div>
      <div className="footer-desc">
        We provide an easy-to-use platform for students in Nigeria to find the perfect place to live, whether on or off campus. Discover the ideal home for your student journey with <span className="footer-highlight">APARTMATE</span>.
      </div>
      <div className="footer-copyright">© 2023 Apartmate. All Rights Reserved.</div>
    </div>
    <div className="footer-contact">
      <div className="footer-title">Contact Us</div>
      <div className="footer-contact-list">
        <div className="footer-contact-item">123 Student Avenue, Lagos, Nigeria</div>
        <div className="footer-contact-item">+234 (0) 123 456 789</div>
        <div className="footer-contact-item">info@apartmate.com</div>
      </div>
    </div>
    <div className="footer-links">
      <div className="footer-link">Home</div>
      <div className="footer-link">How It Works</div>
      <div className="footer-link">Partnerships</div>
      <div className="footer-link">Privacy Policy</div>
      <div className="footer-link">Terms of Use</div>
    </div>
    <div className="footer-social">
      <div className="footer-title">Connect With Us</div>
      <div className="footer-social-icons">
        <a href="#" className="footer-social-icon fb" aria-label="Facebook">
          {/* Facebook SVG */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="none" stroke="#FBFFFE" opacity="0.58"/>
            <rect x="9" y="6" width="6" height="12" rx="3" stroke="#FBFFFE" strokeWidth="1.5"/>
          </svg>
        </a>
        <a href="#" className="footer-social-icon ig" aria-label="Instagram">
          {/* Instagram SVG */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="5" stroke="#FBFFFE" strokeWidth="1.5"/>
            <circle cx="12" cy="12" r="3.5" stroke="#FBFFFE" strokeWidth="1.5"/>
            <circle cx="17" cy="7" r="1" stroke="#FBFFFE" strokeWidth="2"/>
          </svg>
        </a>
        <a href="#" className="footer-social-icon wa" aria-label="WhatsApp">
          {/* WhatsApp SVG */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="none" stroke="#FBFFFE" opacity="0.58"/>
            <circle cx="12" cy="12" r="4.5" stroke="#FBFFFE" strokeWidth="1.5"/>
          </svg>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;