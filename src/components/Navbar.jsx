import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar({ favoritesCount = 0, currentUser, onOpenFavorites, onOpenAppointment, onOpenAuth, onLogout }) {
  const location = useLocation();
  const [theme, setTheme] = useState("light");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <div className="announcement-bar">
        <span>Fitting Appointments Open for Fall / Winter Collection</span>
      </div>

      <header className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            className="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>

          <Link to="/" className="logo-container">
            <span className="logo">FASHION STUDIO</span>
            <span className="logo-sub">DESIGN & TAILORING</span>
          </Link>
        </div>

        <nav className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
          <Link to="/collections" className={location.pathname.startsWith("/collections") ? "active" : ""}>
            Collections
          </Link>
          <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>
            About Us
          </Link>
          <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>
            Contact
          </Link>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button className="icon-btn" onClick={onOpenFavorites} title="Saved Items">
            <span>♡</span>
            {favoritesCount > 0 && <span className="badge-count">{favoritesCount}</span>}
          </button>

          {currentUser ? (
            <div className="user-nav-badge">
              <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--accent-gold)" }}>
                {currentUser.name.split(" ")[0]}
              </span>
              <button
                className="btn-outline-luxury"
                onClick={onLogout}
                style={{ padding: "6px 14px", fontSize: "0.75rem" }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              className="btn-outline-luxury auth-nav-btn"
              onClick={onOpenAuth}
              style={{ padding: "10px 18px", fontSize: "0.8rem" }}
            >
              Sign In
            </button>
          )}

          <button className="btn-primary-luxury nav-fitting-btn" onClick={onOpenAppointment}>
            <span>Book Fitting</span>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <Link to="/">Home</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>

          {!currentUser ? (
            <button
              className="btn-outline-luxury"
              style={{ width: "100%", justifyContent: "center", marginTop: "12px" }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
            >
              Sign In / Register
            </button>
          ) : (
            <button
              className="btn-outline-luxury"
              style={{ width: "100%", justifyContent: "center", marginTop: "12px" }}
              onClick={() => {
                setMobileMenuOpen(false);
                onLogout();
              }}
            >
              Sign Out ({currentUser.name})
            </button>
          )}
        </div>
      )}
    </>
  );
}

export default Navbar;
