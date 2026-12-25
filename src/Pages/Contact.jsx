import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", phone: "", city: "", message: "" });
  };

  return (
    <section id="contact" className="solix-contact">
      <div className="solix-contact-container">
        <div className="solix-plans-header">
          <span className="solix-plans-eyebrow">Contact Us</span>
          <h2 className="solix-plans-title">Request a Free Solar Survey</h2>
          <p className="solix-plans-subtitle">
            Fill out the form below and our team will contact you shortly.
          </p>
        </div>

        <div className="solix-contact-grid">
          <div className="solix-contact-info">
            <h3 className="solix-contact-heading">Get in Touch</h3>
            <p className="solix-contact-text">
              Have questions about solar plans, pricing, or subsidy? Reach out to us.
            </p>

            <div className="solix-contact-item">
              <div className="solix-service-icon">
                <Phone size={20} />
              </div>
              <div>
                <h4>Phone</h4>
                <p>+91 9724983943</p>
              </div>
            </div>

            <div className="solix-contact-item">
              <div className="solix-service-icon">
                <Mail size={20} />
              </div>
              <div>
                <h4>Email</h4>
                <p>info@solixsolar.in</p>
              </div>
            </div>

            <div className="solix-contact-item">
              <div className="solix-service-icon">
                <MapPin size={20} />
              </div>
              <div>
                <h4>Office</h4>
                <p>Surat, Gujarat, India</p>
              </div>
            </div>
          </div>

          <form className="solix-contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="city"
              placeholder="Your City"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              rows="4"
              placeholder="Your Message (optional)"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit" className="solix-btn-primary">
              Send Request <Send size={16} />
            </button>

            {submitted && (
              <p className="solix-contact-success">
                Thank you! Our team will contact you soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;