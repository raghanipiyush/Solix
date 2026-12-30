import { Link } from "react-router-dom";
import { Check, ArrowRight, Zap, Building2, Sparkles } from "lucide-react";

function Plancard({ plan }) {
  let icon = <Zap size={20} />;
  if (plan.category === "Commercial") {
    icon = <Building2 size={20} />;
  } else if (plan.popular) {
    icon = <Sparkles size={20} />;
  }

  return (
    <div className={plan.popular ? "plan-card popular-plan" : "plan-card"}>
      <div className="plan-top">
        <div className="plan-icon">{icon}</div>
        <div>
          <p className="plan-category">{plan.category}</p>
          <h3 className="plan-name">{plan.name}</h3>
        </div>
      </div>

      <div className="plan-size">{plan.systemSize} Solar System</div>

      <div className="plan-price-box">
        <div className="plan-price">{plan.effectivePrice}</div>
        <p className="plan-subsidy">
          {plan.id === "commercial-pro"
            ? "*Eligible for business tax depreciation"
            : `After ${plan.subsidy} Govt. Subsidy (Total ${plan.price})`}
        </p>
      </div>

      <div className="plan-saving">Est. Saving: {plan.monthlySaving}</div>

      <p className="plan-short">{plan.shortDesc}</p>

      <ul className="plan-features">
        {plan.features.slice(0, 4).map((feature, index) => (
          <li key={index}>
            <span className="check-icon">
              <Check size={14} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link to={`/plans/${plan.id}`} className="plan-btn">
        View Plan
        <ArrowRight size={17} />
      </Link>
    </div>
  );
}

export default Plancard;
