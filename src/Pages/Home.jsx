import heroImage from "../assets/HeroImage.png";

function Home() {
  return (
    <main id="home">
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-overlay" />

        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Switch to Smarter Solar Power for Your Home
            </h1>

            <p className="hero-text">
              Save up to 80% on monthly electricity bills with reliable rooftop
              solar panels, easy installation, and full subsidy assistance.
            </p>

            <div className="hero-buttons">
              <a href="#plans" className="green-btn">
                View Solar Plans
              </a>
              <a href="#contact" className="white-btn">
                Request Free Survey
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-box">
                <div className="stat-number">1000+</div>
                <p className="stat-label">Installations</p>
              </div>

              <div className="stat-box">
                <div className="stat-number">25 Years</div>
                <p className="stat-label">Panel Warranty</p>
              </div>

              <div className="stat-box">
                <div className="stat-number">80%</div>
                <p className="stat-label">Bill Reduction</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
