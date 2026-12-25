import heroImage from "../assets/HeroImage.png";

const Home = () => {
  return (
    <main id="home">
      <section
        className="solix-hero"
        style={{ backgroundImage: `url(${heroImage})` }} >
        <div className="solix-hero-overlay" />

        <div className="solix-hero-container">
          <div className="solix-hero-content">
            <h1 className="solix-hero-title">
              Switch to Smarter Solar Power for Your Home </h1>

            <p className="solix-hero-desc">
              Save up to 80% on monthly electricity bills with reliable rooftop
              solar panels, easy installation, and full subsidy assistance. </p>

            <div className="solix-hero-buttons">
              <a href="#plans" className="solix-btn-primary">
                View Solar Plans </a>

              <a href="#contact" className="solix-btn-secondary">
                Request Free Survey</a> 
            </div>

            <div className="solix-hero-stats">
              <div className="solix-stat-item">
                <div className="solix-stat-value">1000+</div>
                <p className="solix-stat-label">Installations</p>
              </div>

              <div className="solix-stat-item">
                <div className="solix-stat-value">25 Years</div>
                <p className="solix-stat-label">Panel Warranty</p>  
              </div>

              <div className="solix-stat-item">
                <div className="solix-stat-value">80%</div>
                <p className="solix-stat-label">Bill Reduction</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;