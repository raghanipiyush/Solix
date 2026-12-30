import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3 className="footer-brand">☀ Solix</h3>
          <p className="footer-desc">
            Switch to clean and affordable solar power for your home or business
            with trusted installation and full subsidy support.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/#home">Home</Link></li>
            <li><Link to="/#about">About</Link></li>
            <li><Link to="/#plans">Solar Plans</Link></li>
            <li><Link to="/#services">Services</Link></li>
            <li><Link to="/#contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/#services">Free Site Survey</Link></li>
            <li><Link to="/#services">Solar Installation</Link></li>
            <li><Link to="/#services">Subsidy Assistance</Link></li>
            <li><Link to="/#services">Net Metering</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p className="footer-contact"><Phone size={15} /> +91 9724983943</p>
          <p className="footer-contact"><Mail size={15} /> info@solixsolar.in</p>
          <p className="footer-contact"><MapPin size={15} /> Surat, Gujarat</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Solix Solar. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
