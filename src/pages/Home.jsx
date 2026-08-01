import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFashionItems } from "../services/api";
import { ATELIER_STATS, REVIEWS } from "../services/fashionData";
import FashionCard from "../components/FashionCard";
import BespokeStudio from "../components/BespokeStudio";

function Home({ favorites, onToggleFavorite, onBookAppointment }) {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    getFashionItems().then((data) => setItems(data));
  }, []);

  const categories = ["All", "Gowns", "Bridal", "Menswear", "Dresses", "Coats"];

  const filteredItems = activeCategory === "All"
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-text">
            <div className="hero-tag">
              <span>✦</span> Fall / Winter Collection
            </div>
            <h1>
              Modern Fashion & <span>Elegant</span> Tailoring
            </h1>
            <p>
              Explore custom evening gowns, tailored tuxedos, and bridal dresses crafted with high quality materials.
            </p>
            <div className="hero-actions">
              <Link to="/collections" className="btn-primary-luxury">
                Explore Collection &rarr;
              </Link>
              <a href="#bespoke-studio" className="btn-outline-luxury">
                Design Outfit
              </a>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img src="/images/hero.jpg" alt="Silk Evening Gown" />
            <div className="hero-badge-overlay">
              <p>Silk Evening Gown</p>
              <p>New Season Look</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stats-grid">
          {ATELIER_STATS.map((stat, idx) => (
            <div className="stat-item" key={idx}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Collection Grid */}
      <section className="section-padding">
        <div className="section-header">
          <span className="section-subtitle">Featured Items</span>
          <h2 className="section-title">Our Collections</h2>
        </div>

        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {filteredItems.map((item) => (
            <FashionCard
              key={item.id}
              collection={item}
              isFavorite={favorites.some((f) => f.id === item.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      {/* Custom Outfit Studio */}
      <BespokeStudio onBookConsultation={onBookAppointment} />

      {/* Craftsmanship Section */}
      <section className="section-padding">
        <div className="craft-grid">
          <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-hover)" }}>
            <img src="/images/craft.jpg" alt="Tailoring Craft" style={{ width: "100%", height: "480px", objectFit: "cover" }} />
          </div>

          <div className="craft-content">
            <span className="section-subtitle">Craftsmanship</span>
            <h2>Made with Quality & Care</h2>
            <p>
              Every garment is designed and tailored with attention to detail. We use fine fabrics and hand-stitching techniques to ensure comfortable fit and long-lasting quality.
            </p>

            <div className="craft-list">
              <div className="craft-item">
                <span className="craft-icon">✦</span>
                <div>
                  <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}>Pure Silk & Quality Lace</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Sourced from trusted fabric suppliers.</p>
                </div>
              </div>

              <div className="craft-item">
                <span className="craft-icon">✦</span>
                <div>
                  <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}>Custom Fitting for Every Size</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Tailored to fit your body measurements perfectly.</p>
                </div>
              </div>
            </div>

            <button className="btn-primary-luxury" onClick={onBookAppointment}>
              Book a Fitting Appointment
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-padding reviews-section">
        <div className="section-header">
          <span className="section-subtitle" style={{ color: "var(--accent-gold-bright)" }}>Customer Feedback</span>
          <h2 className="section-title" style={{ color: "#FFF" }}>What Customers Say</h2>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((rev, idx) => (
            <div className="review-card" key={idx}>
              <p className="review-quote">"{rev.quote}"</p>
              <div>
                <p className="review-author">{rev.client}</p>
                <p className="review-role">{rev.role} — {rev.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding">
        <div className="newsletter-box">
          <span className="section-subtitle" style={{ color: "var(--accent-gold-bright)" }}>Newsletter</span>
          <h2 className="section-title" style={{ fontFamily: "var(--font-serif)", fontSize: "2.2rem" }}>
            Subscribe for Updates
          </h2>
          <p style={{ color: "#AAA", marginTop: "8px" }}>
            Get notified about new collections and fitting appointments.
          </p>

          {!subscribed ? (
            <form
              className="newsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="newsletter-input"
              />
              <button type="submit" className="btn-primary-luxury">
                Subscribe
              </button>
            </form>
          ) : (
            <p style={{ marginTop: "20px", color: "var(--accent-gold-bright)", letterSpacing: "1px" }}>
              ✓ Thank you for subscribing!
            </p>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
