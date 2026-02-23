import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>TeliCom Service</h4>
          <p>Your trusted telecommunications and customer service solution provider.</p>
        </div>
        
        <div className="footer-section">
          <h4>Contact Details</h4>
          <p><strong>Email:</strong> <a href="mailto:info@telicomservice.com">info@telicomservice.com</a></p>
          <p><strong>Phone:</strong> <a href="tel:+91123456789">+91 123456789</a></p>
          <p><strong>Address:</strong> New Delhi, India</p>
        </div>
        
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon facebook" title="Facebook">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon twitter" title="Twitter">
              <FaTwitter />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon linkedin" title="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon instagram" title="Instagram">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 TeliCom Service. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
