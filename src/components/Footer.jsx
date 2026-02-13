// Footer page

import { Link } from "react-router-dom";
import brandlogo from "../assets/images/brandlogo.png"; 

export default function Footer() {
  return (
    <footer className="text-white mt-5" style={{ background: "linear-gradient(90deg, #2d2d68, #050524)" }}>
      <div className="container py-4">
        <div className="row">

          {/* Brand with Logo */}
          <div className="col-md-4 mb-3">
            <div className="d-flex align-items-center gap-2 mb-2">
              <img
                src={brandlogo}
                alt="ClientFeedback"
                width="45"
                height="45"
                className="rounded"
              />
              <h5 className="mb-0 fst-italic">ClientFeedback</h5>
            </div>
            <p className="small">
              Collect and showcase real customer feedback to grow your business.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h5 className="text-warning">Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link className="text-white text-decoration-none" to="/">Home</Link></li>
              <li><Link className="text-white text-decoration-none" to="/about">About</Link></li>
              <li><Link className="text-white text-decoration-none" to="/pricing">Pricing</Link></li>
              <li><Link className="text-white text-decoration-none" to="/feedback">Feedback</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-3">
            <h5 className="text-warning">Contact</h5>
            <p className="small mb-1">
              <i className="bi bi-envelope-fill me-2"></i>
              support@clientfeedback.com
            </p>
            <p className="small">
              <i className="bi bi-telephone-fill me-2"></i>
              +91 98765 43210
            </p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center small">
          © {new Date().getFullYear()} ClientFeedback. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
