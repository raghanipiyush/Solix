import Plancard from "../component/Plancard";
import { solarPlans } from "../data/Plans";

const Plans = () => {
  return (
    <section id="plans" className="solix-plans"> 
      <div className="solix-plans-container">
        <div className="solix-plans-header">
          <span className="solix-plans-eyebrow">Solar Plans</span>
          <h2 className="solix-plans-title">
            Choose the Right Solar Plan for Your Needs
          </h2>
          <p className="solix-plans-subtitle">
            Transparent pricing, Tier-1 panels, and complete subsidy support for
            homes and businesses.
          </p>
        </div>

        <div className="solix-plans-grid">
          {solarPlans.map((plan) => (
            <Plancard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;