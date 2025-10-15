import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <i className="fas fa-heartbeat"></i> GramArogya
            </div>
            <p className="footer-tagline">Your AI-powered mental wellness companion</p>
          </div>
          
          <div className="footer-section">
            <h3>Developers</h3>
            <div className="developers-info">
              <a href="http://linkedin.com/in/mourya-s" target="_blank" rel="noopener noreferrer">
                MOURYA S
              </a>
              <a href="https://www.linkedin.com/in/suraksha-ks" target="_blank" rel="noopener noreferrer">
                Suraksha KS
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Contact</h3>
            <p className="contact-info">
              <i className="fas fa-phone"></i> 7795009361
            </p>
            <p className="contact-info address">
              <i className="fas fa-map-marker-alt"></i> Bengaluru 560110
            </p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="copyright">
            &copy; {currentYear} GramArogya. All rights reserved.
          </div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer; 