import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getFashionItemById } from "../services/api";

function CollectionDetails({ favorites, onToggleFavorite, onBookAppointment }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    getFashionItemById(id).then((res) => setItem(res));
  }, [id]);

  if (!item) return <div style={{ padding: "100px", textAlign: "center" }}>Loading item...</div>;

  const isFavorite = favorites.some((f) => f.id === item.id);

  return (
    <div className="section-padding">
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <Link to="/collections" style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-muted)", marginBottom: "30px" }}>
          &larr; Back to Collections
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start" }}>
          {/* Image */}
          <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-hover)", border: "1px solid var(--border-light)" }}>
            <img src={item.image} alt={item.name} style={{ width: "100%", height: "620px", objectFit: "cover" }} />
          </div>

          {/* Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div>
              <span className="card-badge" style={{ position: "static", display: "inline-block", marginBottom: "12px" }}>
                {item.category}
              </span>
              <h1 className="font-serif" style={{ fontSize: "2.8rem", fontWeight: "400", lineHeight: "1.1" }}>
                {item.name}
              </h1>
              <p style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", color: "var(--accent-gold)", fontWeight: "600", marginTop: "8px" }}>
                {item.price}
              </p>
            </div>

            <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: "1.7" }}>
              {item.description}
            </p>

            {item.designerNote && (
              <div style={{ background: "var(--accent-gold-soft)", borderLeft: "3px solid var(--accent-gold)", padding: "16px 20px", borderRadius: "0 8px 8px 0" }}>
                <p style={{ fontSize: "0.75rem", letterSpacing: "1px", textTransform: "uppercase", color: "var(--accent-gold)", fontWeight: "600" }}>
                  Designer Note
                </p>
                <p style={{ fontStyle: "italic", fontFamily: "var(--font-serif)", fontSize: "1.05rem", marginTop: "4px" }}>
                  "{item.designerNote}"
                </p>
              </div>
            )}

            {/* Specs */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", padding: "20px 0", borderTop: "1px solid var(--border-light)", borderBottom: "1px solid var(--border-light)" }}>
              <div>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-muted)" }}>Material</span>
                <p style={{ fontWeight: "500", marginTop: "2px" }}>{item.material || "Silk Satin"}</p>
              </div>

              <div>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-muted)" }}>Care</span>
                <p style={{ fontWeight: "500", marginTop: "2px" }}>{item.care || "Dry Clean Only"}</p>
              </div>

              <div>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-muted)" }}>Fitting Time</span>
                <p style={{ fontWeight: "500", marginTop: "2px" }}>{item.leadTime || "2 Weeks"}</p>
              </div>

              <div>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-muted)" }}>Guarantee</span>
                <p style={{ fontWeight: "500", marginTop: "2px" }}>Custom Fit Guarantee</p>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <button
                className="btn-primary-luxury"
                style={{ flexGrow: 1, justifyContent: "center" }}
                onClick={() => onBookAppointment(item)}
              >
                Book Fitting for This Outfit
              </button>

              <button
                className={`btn-outline-luxury ${isFavorite ? "active" : ""}`}
                onClick={() => onToggleFavorite(item)}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                {isFavorite ? "♥ Saved" : "♡ Save Item"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CollectionDetails;