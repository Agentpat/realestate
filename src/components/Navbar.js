import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-container">
        
        <NavLink to="/" className="logo">
          Van Morrison Homes
        </NavLink>

        <div className="links">
          <NavLink to="/" className="link">
            Home
          </NavLink>
          <NavLink to="/listings" className="link">
            Listings
          </NavLink>
          <NavLink to="/about" className="link">
            About
          </NavLink>
          <NavLink to="/contact" className="link">
            Contact
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;