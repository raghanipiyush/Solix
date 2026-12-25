import { Sun, Wrench, FileCheck, Activity, ShieldCheck, Headphones } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Sun size={22} />,
      title: "Free Site Survey",
      desc: "Our engineers inspect your roof and suggest the best solar setup.",
    },
    {
      icon: <Wrench size={22} />,
      title: "Solar Installation",
      desc: "Safe and fast installation by trained and certified technicians.",
    },
    {
      icon: <FileCheck size={22} />,
      title: "Subsidy Assistance",
      desc: "Full help with government subsidy paperwork and approvals.",
    },
    {
      icon: <Activity size={22} />,
      title: "Net Metering",
      desc: "Complete support for net meter setup to reduce electricity bills.",
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "Maintenance & Cleaning",
      desc: "Regular checkups and cleaning to keep panels working at peak power.",
    },
    {
      icon: <Headphones size={22} />,
      title: "24/7 Support",
      desc: "Quick customer support whenever you need help with your system.",
    },
  ];

  return (
    <section id="services" className="solix-services">
      <div className="solix-services-container">
        <div className="solix-plans-header">
          <span className="solix-plans-eyebrow">Our Services</span>
          <h2 className="solix-plans-title">Complete Solar Solutions</h2>
          <p className="solix-plans-subtitle">
            From free rooftop survey to lifetime support, we handle everything for you.
          </p>
        </div>

        <div className="solix-services-grid">
          {services.map((item, index) => (
            <div className="solix-service-card" key={index}>
              <div className="solix-service-icon">{item.icon}</div>
              <h3 className="solix-service-title">{item.title}</h3>
              <p className="solix-service-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;