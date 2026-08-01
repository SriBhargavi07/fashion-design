import { useState } from "react";

function AuthModal({ isOpen, onClose, onLogin, onRegister }) {
  const [tab, setTab] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tab === "login") {
      if (!formData.email || !formData.password) {
        setError("Please enter your email and password.");
        return;
      }
      onLogin(formData.email, formData.password);
    } else {
      if (!formData.name || !formData.email || !formData.password) {
        setError("Please fill in all fields.");
        return;
      }
      onRegister(formData.name, formData.email, formData.password);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "440px" }}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <span className="section-subtitle">Account</span>
          <h3 className="font-serif" style={{ fontSize: "2rem", marginTop: "4px" }}>
            {tab === "login" ? "Sign In" : "Create Account"}
          </h3>
        </div>

        {/* Tabs */}
        <div className="filter-tabs" style={{ marginBottom: "24px", justifyContent: "center" }}>
          <button
            type="button"
            className={`filter-btn ${tab === "login" ? "active" : ""}`}
            onClick={() => {
              setTab("login");
              setError("");
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`filter-btn ${tab === "register" ? "active" : ""}`}
            onClick={() => {
              setTab("register");
              setError("");
            }}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div
            style={{
              background: "rgba(230, 57, 70, 0.1)",
              border: "1px solid #e63946",
              color: "#e63946",
              padding: "10px 16px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              marginBottom: "16px",
              textAlign: "center"
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {tab === "register" && (
            <div>
              <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "600" }}>
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Eleanor Vance"
                value={formData.name}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid var(--border-light)",
                  background: "var(--bg-primary)",
                  color: "var(--text-primary)",
                  marginTop: "6px"
                }}
              />
            </div>
          )}

          <div>
            <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "600" }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="name@email.com"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid var(--border-light)",
                background: "var(--bg-primary)",
                color: "var(--text-primary)",
                marginTop: "6px"
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "600" }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid var(--border-light)",
                background: "var(--bg-primary)",
                color: "var(--text-primary)",
                marginTop: "6px"
              }}
            />
          </div>

          <button
            type="submit"
            className="btn-primary-luxury"
            style={{ width: "100%", justifyContent: "center", marginTop: "10px" }}
          >
            {tab === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthModal;
