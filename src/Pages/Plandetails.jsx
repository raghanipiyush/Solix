import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Sun,
  Maximize2,
  ShieldCheck,
  Clock,
  BadgeIndianRupee,
  BatteryCharging,
  TrendingUp,
  PhoneCall,
  Zap,
} from "lucide-react";
import { solarPlans } from "../data/Plans";

function Plandetails() {
  const { id } = useParams();
  const plan = solarPlans.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!plan) {
    return (
      <section className="details-page">
        <div className="details-container not-found-box">
          <h2>Plan Not Found</h2>
          <p>The solar plan you are looking for does not exist.</p>
          <Link to="/#plans" className="green-btn">
            <ArrowLeft size={17} />
            Back to Solar Plans
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="details-page">
      <div className="details-container">
        <Link to="/#plans" className="back-link">
          <ArrowLeft size={17} />
          Back to Solar Plans
        </Link>

        <div className="details-top">
          <div className="details-info">
            <div className="details-tags">
              <span className="tag-blue">{plan.category}</span>
              <span className="tag-green">{plan.systemSize}</span>
            </div>

            <h1 className="details-title">{plan.name}</h1>
            <p className="details-desc">{plan.description}</p>

            <div className="details-buttons">
              <Link to="/#contact" className="green-btn">
                <PhoneCall size={17} />
                Book Free Site Survey
              </Link>
              <Link to="/#plans" className="outline-btn">
                Compare Other Plans
              </Link>
            </div>
          </div>

          <div className="price-card">
            <h3>Price Breakdown</h3>

            <div className="price-row">
              <span>System Cost</span>
              <strong>{plan.price}</strong>
            </div>

            <div className="price-row subsidy-row">
              <span>Govt. Subsidy / Benefit</span>
              <strong>{plan.subsidy}</strong>
            </div>

            <div className="price-line" />

            <div className="price-row total-row">
              <span>Effective Price</span>
              <strong>{plan.effectivePrice}</strong>
            </div>

            <div className="saving-box">
              Estimated Bill Saving: <strong>{plan.monthlySaving}</strong>
            </div>
          </div>
        </div>

        <div className="details-block">
          <h2 className="details-heading">Technical Specifications</h2>
          <div className="specs-grid">
            <div className="spec-card">
              <div className="spec-icon">
                <Sun size={20} />
              </div>
              <div>
                <p className="spec-label">Daily Generation</p>
                <h4 className="spec-value">{plan.specs.dailyGeneration}</h4>
              </div>
            </div>

            <div className="spec-card">
              <div className="spec-icon">
                <Maximize2 size={20} />
              </div>
              <div>
                <p className="spec-label">Roof Area Needed</p>
                <h4 className="spec-value">{plan.specs.roofArea}</h4>
              </div>
            </div>

            <div className="spec-card">
              <div className="spec-icon">
                <Zap size={20} />
              </div>
              <div>
                <p className="spec-label">Panel Type</p>
                <h4 className="spec-value">{plan.specs.panelType}</h4>
              </div>
            </div>

            <div className="spec-card">
              <div className="spec-icon">
                <BatteryCharging size={20} />
              </div>
              <div>
                <p className="spec-label">Inverter Type</p>
                <h4 className="spec-value">{plan.specs.inverterType}</h4>
              </div>
            </div>

            <div className="spec-card">
              <div className="spec-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="spec-label">Warranty</p>
                <h4 className="spec-value">{plan.specs.warranty}</h4>
              </div>
            </div>

            <div className="spec-card">
              <div className="spec-icon">
                <Clock size={20} />
              </div>
              <div>
                <p className="spec-label">Installation Time</p>
                <h4 className="spec-value">{plan.specs.installationTime}</h4>
              </div>
            </div>

            <div className="spec-card">
              <div className="spec-icon">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="spec-label">Payback Period</p>
                <h4 className="spec-value">{plan.specs.paybackPeriod}</h4>
              </div>
            </div>

            <div className="spec-card">
              <div className="spec-icon">
                <BadgeIndianRupee size={20} />
              </div>
              <div>
                <p className="spec-label">Best Suitable For</p>
                <h4 className="spec-value">{plan.specs.suitableFor}</h4>
              </div>
            </div>
          </div>
        </div>

        <div className="details-block included-box">
          <h2 className="details-heading">What&apos;s Included in This Plan</h2>
          <ul className="included-list">
            {plan.features.map((feature, index) => (
              <li key={index}>
                <span className="check-icon">
                  <Check size={14} />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Plandetails;
