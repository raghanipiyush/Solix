import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setPhone("");
    setCity("");
    setMessage("");
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="section-header">
          <span className="section-label">Contact Us</span>
          <h2 className="section-title">Request a Free Solar Survey</h2>
          <p className="section-subtitle">
            Fill out the form below and our team will contact you shortly.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-heading">Get in Touch</h3>
            <p className="contact-text">
              Have questions about solar plans, pricing, or subsidy? Reach out to us.
            </p>

            <div className="contact-item">
              <div className="service-icon">
                <Phone size={20} />
              </div>
              <div>
                <h4>Phone</h4>
                <p>+91 9724983943</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="service-icon">
                <Mail size={20} />
              </div>
              <div>
                <h4>Email</h4>
                <p>info@solixsolar.in</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="service-icon">
                <MapPin size={20} />
              </div>
              <div>
                <h4>Office</h4>
                <p>Surat, Gujarat, India</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Your City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
            <textarea
              rows="4"
              placeholder="Your Message (optional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit" className="green-btn">
              Send Request <Send size={16} />
            </button>

            {submitted && (
              <p className="success-msg">
                Thank you! Our team will contact you soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
