import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, ArrowLeft } from "lucide-react";

const Adminlogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Fixed static frontend login
    if (username === "admin@123" && password === "12345678") {
      setError("");
      navigate("/admin-dashboard");
    } else {
      setError("Invalid username or password!");
    }
  };

  return (
    <section className="solix-admin-page">
      <div className="solix-admin-card">
        <div className="solix-admin-icon">
          <Lock size={24} />
        </div>

        <h2 className="solix-admin-title">Admin Login</h2>
        <p className="solix-admin-subtitle">
          Sign in to access the Solix admin panel
        </p>

        <form className="solix-admin-form" onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="solix-admin-error">{error}</p>}

          <button type="submit" className="solix-btn-primary solix-admin-submit">
            Login
          </button>
        </form>

        <Link to="/" className="solix-admin-back" style={{ marginTop: "18px" }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </section>
  );
};

export default Adminlogin;