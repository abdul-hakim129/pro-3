import { Link } from "react-router-dom";
import "./css/Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-brand">
        <Link to="/">REACT</Link>
      </div>

      <div className="navbar-links">
        <div>
          <Link to="/homie" className="nav-link">
            Home
          </Link>
          <Link to="/home" className="nav-link">
            Movies
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
