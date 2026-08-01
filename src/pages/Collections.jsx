import { useEffect, useState } from "react";
import { getFashionItems } from "../services/api";
import FashionCard from "../components/FashionCard";

function Collections({ favorites, onToggleFavorite }) {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    getFashionItems().then((data) => setItems(data));
  }, []);

  const categories = ["All", "Gowns", "Bridal", "Menswear", "Dresses", "Coats"];

  let processedItems = items.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (sortBy === "price-low") {
    processedItems.sort((a, b) => a.numericPrice - b.numericPrice);
  } else if (sortBy === "price-high") {
    processedItems.sort((a, b) => b.numericPrice - a.numericPrice);
  }

  return (
    <div className="section-padding">
      <div className="section-header">
        <span className="section-subtitle">Lookbook</span>
        <h2 className="section-title">All Collections</h2>
        <p style={{ color: "var(--text-secondary)", marginTop: "10px" }}>
          Browse our full collection of dresses, tuxedos, and coats.
        </p>
      </div>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "40px",
          maxWidth: "1400px",
          margin: "0 auto 40px"
        }}
      >
        <div className="filter-tabs" style={{ marginBottom: 0 }}>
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

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: "10px 20px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--border-light)",
              background: "var(--bg-card)",
              color: "var(--text-primary)",
              outline: "none",
              minWidth: "220px"
            }}
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: "10px 20px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--border-light)",
              background: "var(--bg-card)",
              color: "var(--text-primary)",
              outline: "none"
            }}
          >
            <option value="featured">Default Order</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid-3">
        {processedItems.map((item) => (
          <FashionCard
            key={item.id}
            collection={item}
            isFavorite={favorites.some((f) => f.id === item.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>

      {processedItems.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem" }}>
            No items found matching your search.
          </p>
          <button
            className="btn-outline-luxury"
            style={{ marginTop: "16px" }}
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default Collections;