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

const Plandetails = () => {
  const { id } = useParams();
  const plan = solarPlans.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!plan) {
    return (
      <section className="solix-detail-page">
        <div className="solix-detail-container solix-detail-notfound">
          <h2>Plan Not Found</h2>
          <p>The solar plan you are looking for does not exist.</p>
          <Link to="/#plans" className="solix-btn-primary">
            <ArrowLeft size={17} />
            Back to Solar Plans
          </Link>
        </div>
      </section>
    );
  }

  const specItems = [
    {
      icon: <Sun size={20} />,
      label: "Daily Generation",
      value: plan.specs.dailyGeneration,
    },
    {
      icon: <Maximize2 size={20} />,
      label: "Roof Area Needed",
      value: plan.specs.roofArea,
    },
    {
      icon: <Zap size={20} />,
      label: "Panel Type",
      value: plan.specs.panelType,
    },
    {
      icon: <BatteryCharging size={20} />,
      label: "Inverter Type",
      value: plan.specs.inverterType,
    },
    {
      icon: <ShieldCheck size={20} />,
      label: "Warranty",
      value: plan.specs.warranty,
    },
    {
      icon: <Clock size={20} />,
      label: "Installation Time",
      value: plan.specs.installationTime,
    },
    {
      icon: <TrendingUp size={20} />,
      label: "Payback Period",
      value: plan.specs.paybackPeriod,
    },
    {
      icon: <BadgeIndianRupee size={20} />,
      label: "Best Suitable For",
      value: plan.specs.suitableFor,
    },
  ];

  return (
    <section className="solix-detail-page">
      <div className="solix-detail-container">
        <Link to="/#plans" className="solix-back-link">
          <ArrowLeft size={17} />
          Back to Solar Plans
        </Link>

        {/* Top Summary Card */}
        <div className="solix-detail-hero">
          <div className="solix-detail-info">
            <div className="solix-detail-tags">
              <span className="solix-detail-category">{plan.category}</span>
              <span className="solix-detail-size">{plan.systemSize}</span>
              {plan.popular && (
                <span className="solix-detail-popular">{plan.badge}</span>
              )}
            </div>

            <h1 className="solix-detail-title">{plan.name}</h1>
            <p className="solix-detail-desc">{plan.description}</p>

            <div className="solix-detail-actions">
              <Link to="/#contact" className="solix-btn-primary">
                <PhoneCall size={17} />
                Book Free Site Survey
              </Link>
              <Link to="/#plans" className="solix-about-btn-outline">
                Compare Other Plans
              </Link>
            </div>
          </div>

          <div className="solix-detail-pricing-card">
            <h3>Price Breakdown</h3>

            <div className="solix-price-row">
              <span>System Cost</span>
              <strong>{plan.price}</strong>
            </div>

            <div className="solix-price-row subsidy">
              <span>Govt. Subsidy / Benefit</span>
              <strong>{plan.subsidy}</strong>
            </div>

            <div className="solix-price-divider" />

            <div className="solix-price-row total">
              <span>Effective Price</span>
              <strong>{plan.effectivePrice}</strong>
            </div>

            <div className="solix-detail-saving-box">
              Estimated Bill Saving: <strong>{plan.monthlySaving}</strong>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="solix-detail-section">
          <h2 className="solix-detail-heading">Technical Specifications</h2>
          <div className="solix-specs-grid">
            {specItems.map((item, index) => (
              <div className="solix-spec-card" key={index}>
                <div className="solix-spec-icon">{item.icon}</div>
                <div>
                  <p className="solix-spec-label">{item.label}</p>
                  <h4 className="solix-spec-value">{item.value}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What's Included */}
        <div className="solix-detail-section solix-included-box">
          <h2 className="solix-detail-heading">What&apos;s Included in This Plan</h2>
          <ul className="solix-included-grid">
            {plan.features.map((feature, index) => (
              <li key={index}>
                <span className="solix-check-icon">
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
};

export default Plandetails;