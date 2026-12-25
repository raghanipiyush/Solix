import { Link } from "react-router-dom";
import { LogOut } from "lucide-react";

const Admindashboard = () => {
  return (
    <section className="solix-dashboard">
      <div className="solix-dashboard-container">
        <div className="solix-dashboard-header">
          <div>
            <h2 className="solix-dashboard-title">Welcome, Admin</h2>
            <p className="solix-dashboard-subtitle">
              Solix Solar Frontend Dashboard (Demo)
            </p>
          </div>

          <Link to="/admin-login" className="solix-about-btn-outline">
            <LogOut size={16} /> Logout
          </Link>
        </div>

        <div className="solix-dashboard-stats">
          <div className="solix-dashboard-card">
            <h3>12</h3>
            <p>New Inquiries</p>
          </div>
          <div className="solix-dashboard-card">
            <h3>3</h3>
            <p>Active Solar Plans</p>
          </div>
          <div className="solix-dashboard-card">
            <h3>1000+</h3>
            <p>Total Installations</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admindashboard;