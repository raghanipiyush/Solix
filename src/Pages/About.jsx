import { ShieldCheck, Wrench, BadgeIndianRupee, Headphones } from "lucide-react";
import aboutImg from "../assets/Aboutimg.png";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-img-box">
          <img
            src={aboutImg}
            alt="Clean Solar Power by Solix"
            className="about-img"
          />
        </div>

        <div className="about-content">
          <span className="about-label">About Solix</span>

          <h2 className="about-title">
            Powering Homes & Businesses with Clean Solar Energy
          </h2>

          <p className="about-text">
            At Solix, we make switching to solar simple, affordable, and
            stress-free. From free rooftop surveys and custom system design to
            certified installation and subsidy documentation, our team handles
            everything end to end.
          </p>

          <div className="about-features">
            <div className="feature-box">
              <div className="feature-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className="feature-title">25+ Years Warranty</h3>
                <p className="feature-text">
                  Long-lasting, Tier-1 solar panels built for Indian weather.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon">
                <BadgeIndianRupee size={20} />
              </div>
              <div>
                <h3 className="feature-title">Subsidy Assistance</h3>
                <p className="feature-text">
                  Complete paperwork & government subsidy support.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon">
                <Wrench size={20} />
              </div>
              <div>
                <h3 className="feature-title">Fast Installation</h3>
                <p className="feature-text">
                  Clean, hassle-free setup by certified solar engineers.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon">
                <Headphones size={20} />
              </div>
              <div>
                <h3 className="feature-title">After-Sales Support</h3>
                <p className="feature-text">
                  Dedicated monitoring & quick maintenance service.
                </p>
              </div>
            </div>
          </div>

          <div className="about-buttons">
            <a href="#plans" className="green-btn">
              Explore Solar Plans
            </a>
            <a href="#contact" className="outline-btn">
              Book Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
