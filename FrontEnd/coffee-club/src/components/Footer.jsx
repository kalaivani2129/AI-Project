import React from "react";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="section-content footer-content">

        <p className="copyright">
          © {new Date().getFullYear()} Coffee Shop | All Rights Reserved
        </p>

        <div className="social-link-list">
          <a href="#" className="social-link">
            <i className="fa-brands fa-facebook-f"></i>
          </a>

          <a href="#" className="social-link">
            <i className="fa-brands fa-instagram"></i>
          </a>

          <a href="#" className="social-link">
            <i className="fa-brands fa-twitter"></i>
          </a>
        </div>

        <p className="policy-text">
          Privacy Policy | Refund Policy
        </p>

      </div>
    </footer>
  );
}
