// Navigation page

import { NavLink, Link } from "react-router-dom";
import brandlogo from "../assets/images/brandlogo.png"; 
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg custom-navbar px-4">

            {/* Brand */}
            <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
                <img
                    src={brandlogo}
                    alt="ClientFeedback"
                    height="50"
                />
                <span className="fw-bold text-white fst-italic">ClientFeedback</span>
            </Link>

            {/* Hamburger Button */}
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            {/* Nav Links */}
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto gap-lg-3 text-center">

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/">Home</NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/about">About</NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/testimonials">Testimonials</NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/pricing">Pricing</NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/feedback">Feedback</NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/contact">Contact</NavLink>
                    </li>

                    {/* Login with Icon */}
                    <li className="nav-item">
                        <NavLink className="nav-link login-btn" to="/login">
                            <i className="bi bi-person-circle me-1"></i>
                            Login
                        </NavLink>
                    </li>

                </ul>
            </div>
        </nav>
    );
}
