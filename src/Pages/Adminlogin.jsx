import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, ArrowLeft } from "lucide-react";

function Adminlogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (username === "admin@123" && password === "12345678") {
      setError("");
      navigate("/admin-dashboard");
    } else {
      setError("Invalid username or password!");
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="login-icon">
          <Lock size={24} />
        </div>

        <h2 className="login-title">Admin Login</h2>
        <p className="login-subtitle">
          Sign in to access the Solix admin panel
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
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

          {error && <p className="error-msg">{error}</p>}

          <button type="submit" className="green-btn login-submit">
            Login
          </button>
        </form>

        <Link to="/" className="back-home-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </section>
  );
}

export default Adminlogin;
