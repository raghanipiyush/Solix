import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="solix-footer">
      <div className="solix-footer-container">
        <div className="solix-footer-col">
          <h3 className="solix-footer-brand">☀ Solix</h3>
          <p className="solix-footer-desc">
            Switch to clean and affordable solar power for your home or business
            with trusted installation and full subsidy support.
          </p>
        </div>

        <div className="solix-footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/#home">Home</Link></li>
            <li><Link to="/#about">About</Link></li>
            <li><Link to="/#plans">Solar Plans</Link></li>
            <li><Link to="/#services">Services</Link></li>
            <li><Link to="/#contact">Contact</Link></li>
          </ul>
        </div>

        <div className="solix-footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/#services">Free Site Survey</Link></li>
            <li><Link to="/#services">Solar Installation</Link></li>
            <li><Link to="/#services">Subsidy Assistance</Link></li>
            <li><Link to="/#services">Net Metering</Link></li>
          </ul>
        </div>

        <div className="solix-footer-col">
          <h4>Contact</h4>
          <p className="solix-footer-contact"><Phone size={15} /> +91 9724983943</p>
          <p className="solix-footer-contact"><Mail size={15} /> info@solixsolar.in</p>
          <p className="solix-footer-contact"><MapPin size={15} /> Surat, Gujarat</p>
        </div>
      </div>

      <div className="solix-footer-bottom">
        <p>© {new Date().getFullYear()} Solix Solar. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;