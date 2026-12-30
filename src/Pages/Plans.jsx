import Plancard from "../component/Plancard";
import { solarPlans } from "../data/Plans";

function Plans() {
  return (
    <section id="plans" className="plans-section">
      <div className="plans-container">
        <div className="section-header">
          <span className="section-label">Solar Plans</span>
          <h2 className="section-title">
            Choose the Right Solar Plan for Your Needs
          </h2>
          <p className="section-subtitle">
            Transparent pricing, Tier-1 panels, and complete subsidy support for
            homes and businesses.
          </p>
        </div>

        <div className="plans-grid">
          {solarPlans.map((plan) => (
            <Plancard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Plans;
