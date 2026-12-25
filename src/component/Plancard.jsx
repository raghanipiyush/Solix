import { Link } from "react-router-dom";
import { Check, ArrowRight, Zap, Building2, Sparkles } from "lucide-react";

const Plancard = ({ plan }) => {
  const renderIcon = () => {
    if (plan.category === "Commercial") return <Building2 size={20} />;
    if (plan.popular) return <Sparkles size={20} />;
    return <Zap size={20} />;
  };

  return (
    <div className={`solix-plan-card ${plan.popular ? "popular" : ""}`}>
      {plan.badge && (
        <span
          className={`solix-plan-badge ${plan.popular ? "badge-popular" : ""}`}
        >
          {plan.badge}
        </span>
      )}

      <div className="solix-plan-top">
        <div className="solix-plan-icon">{renderIcon()}</div>
        <div>
          <p className="solix-plan-category">{plan.category}</p>
          <h3 className="solix-plan-name">{plan.name}</h3>
        </div>
      </div>

      <div className="solix-plan-capacity">{plan.systemSize} Solar System</div>

      <div className="solix-plan-price-wrap">
        <div className="solix-plan-price">{plan.effectivePrice}</div>
        <p className="solix-plan-subsidy">
          {plan.id === "commercial-pro"
            ? "*Eligible for business tax depreciation"
            : `After ${plan.subsidy} Govt. Subsidy (Total ${plan.price})`}
        </p>
      </div>

      <div className="solix-plan-saving">Est. Saving: {plan.monthlySaving}</div>

      <p className="solix-plan-short">{plan.shortDesc}</p>

      <ul className="solix-plan-features">
        {plan.features.slice(0, 4).map((feature, index) => (
          <li key={index}>
            <span className="solix-check-icon">
              <Check size={14} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link to={`/plans/${plan.id}`} className="solix-plan-btn">
        View Plan
        <ArrowRight size={17} />
      </Link>
    </div>
  );
};

export default Plancard;