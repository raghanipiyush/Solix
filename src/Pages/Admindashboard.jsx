import { Link } from "react-router-dom";
import { LogOut } from "lucide-react";

function Admindashboard() {
  return (
    <section className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h2 className="dashboard-title">Welcome, Admin</h2>
            <p className="dashboard-subtitle">
              Solix Solar Frontend Dashboard (Demo)
            </p>
          </div>

          <Link to="/admin-login" className="outline-btn">
            <LogOut size={16} /> Logout
          </Link>
        </div>

        <div className="dashboard-stats">
          <div className="dashboard-card">
            <h3>12</h3>
            <p>New Inquiries</p>
          </div>
          <div className="dashboard-card">
            <h3>3</h3>
            <p>Active Solar Plans</p>
          </div>
          <div className="dashboard-card">
            <h3>1000+</h3>
            <p>Total Installations</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Admindashboard;
