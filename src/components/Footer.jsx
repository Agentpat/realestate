import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div>
          <h2>Van Morrison Homes</h2>
          <p>
            Find modern, affordable, and luxury homes in top locations.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/listings">Listings</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* CONTACT (UPDATED) */}
        <div>
          <h4>Contact</h4>
          <p>Phone: 403-555-1234</p>
          <p>Email: travis@tvrealty.cs</p>
          <p>Location: Medicine Hat, Alberta, Canada</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Van Morrison Homes. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;