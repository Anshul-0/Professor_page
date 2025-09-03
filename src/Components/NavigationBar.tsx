import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa"; // search icon

import "./NavigationBar.css";

export const NavigationBar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/academics">Academics</Link></li>
        <li><Link to="/research">Research</Link></li>
        <li><Link to="/students">Students</Link></li>
        <li><Link to="/examination">Examination</Link></li>
        <li><Link to="/campus-life">Campus Life</Link></li>
        <li><Link to="/notifications">Notifications</Link></li>
        <li><Link to="/jobs">Jobs</Link></li>
        <li><Link to="/downloads">Downloads</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/quick-links">Quick Links</Link></li>
        <li className="search-icon">
          <FaSearch />
        </li>
      </ul>
    </nav>
  );
};
