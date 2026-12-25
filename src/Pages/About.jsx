import { ShieldCheck, Wrench, BadgeIndianRupee, Headphones } from "lucide-react";
import aboutImg from "../assets/Aboutimg.png";

const About = () => {
  const highlights = [
    {
      icon: <ShieldCheck size={20} />,
      title: "25+ Years Warranty",
      desc: "Long-lasting, Tier-1 solar panels built for Indian weather.",
    },
    {
      icon: <BadgeIndianRupee size={20} />,
      title: "Subsidy Assistance",
      desc: "Complete paperwork & government subsidy support.",
    },
    {
      icon: <Wrench size={20} />,
      title: "Fast Installation",
      desc: "Clean, hassle-free setup by certified solar engineers.",
    },
    {
      icon: <Headphones size={20} />,
      title: "After-Sales Support",
      desc: "Dedicated monitoring & quick maintenance service.",
    },
  ];

  return (
    <section id="about" className="solix-about">
      <div className="solix-about-container">
  
        <div className="solix-about-image-wrap">
          <img
            src={aboutImg}
            alt="Clean Solar Power by Solix"
            className="solix-about-image"/></div>

        <div className="solix-about-content">
          <span className="solix-about-eyebrow">About Solix</span>

          <h2 className="solix-about-title">
            Powering Homes & Businesses with Clean Solar Energy</h2>

          <p className="solix-about-desc">
            At Solix, we make switching to solar simple, affordable, and
            stress-free. From free rooftop surveys and custom system design to
            certified installation and subsidy documentation, our team handles
            everything end to end.
          </p>

          <div className="solix-about-features">
            {highlights.map((item, index) => (
              <div className="solix-about-feature" key={index}>
                <div className="solix-about-icon">{item.icon}</div>
                <div>
                  <h3 className="solix-about-feature-title">{item.title}</h3>
                  <p className="solix-about-feature-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="solix-about-actions">
            <a href="#plans" className="solix-btn-primary">
              Explore Solar Plans
            </a>
            <a href="#contact" className="solix-about-btn-outline">
              Book Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;