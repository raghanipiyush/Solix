import { Sun, Wrench, FileCheck, Activity, ShieldCheck, Headphones } from "lucide-react";

function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <div className="section-header">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">Complete Solar Solutions</h2>
          <p className="section-subtitle">
            From free rooftop survey to lifetime support, we handle everything for you.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <Sun size={22} />
            </div>
            <h3 className="service-title">Free Site Survey</h3>
            <p className="service-text">
              Our engineers inspect your roof and suggest the best solar setup.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Wrench size={22} />
            </div>
            <h3 className="service-title">Solar Installation</h3>
            <p className="service-text">
              Safe and fast installation by trained and certified technicians.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <FileCheck size={22} />
            </div>
            <h3 className="service-title">Subsidy Assistance</h3>
            <p className="service-text">
              Full help with government subsidy paperwork and approvals.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Activity size={22} />
            </div>
            <h3 className="service-title">Net Metering</h3>
            <p className="service-text">
              Complete support for net meter setup to reduce electricity bills.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <ShieldCheck size={22} />
            </div>
            <h3 className="service-title">Maintenance & Cleaning</h3>
            <p className="service-text">
              Regular checkups and cleaning to keep panels working at peak power.
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Headphones size={22} />
            </div>
            <h3 className="service-title">24/7 Support</h3>
            <p className="service-text">
              Quick customer support whenever you need help with your system.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
