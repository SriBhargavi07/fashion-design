import { Link } from "react-router-dom";

function FavoritesDrawer({ isOpen, onClose, favorites, onRemoveFavorite, onBookAppointment }) {
  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            borderBottom: "1px solid var(--border-light)",
            paddingBottom: "16px"
          }}
        >
          <div>
            <h3 className="font-serif" style={{ fontSize: "1.6rem" }}>
              Saved Items
            </h3>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              {favorites.length} {favorites.length === 1 ? "Item Saved" : "Items Saved"}
            </span>
          </div>
          <button className="modal-close" onClick={onClose} style={{ position: "static" }}>
            ✕
          </button>
        </div>

        <div style={{ flexGrow: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "20px" }}>
          {favorites.length === 0 ? (
            <div style={{ textAlign: "center", margin: "auto 0", color: "var(--text-muted)" }}>
              <p style={{ fontSize: "2rem", marginBottom: "12px" }}>♡</p>
              <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}>
                Your saved list is empty.
              </p>
              <p style={{ fontSize: "0.85rem", marginTop: "8px" }}>
                Click the heart on any outfit to save it here.
              </p>
            </div>
          ) : (
            favorites.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: "16px",
                  background: "var(--bg-primary)",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "1px solid var(--border-light)",
                  position: "relative"
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "70px", height: "90px", objectFit: "cover", borderRadius: "6px" }}
                />
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flexGrow: 1 }}>
                  <span style={{ fontSize: "0.7rem", color: "var(--accent-gold)", textTransform: "uppercase", letterSpacing: "1px" }}>
                    {item.category}
                  </span>
                  <h4 className="font-serif" style={{ fontSize: "1.1rem", margin: "2px 0" }}>
                    {item.name}
                  </h4>
                  <span style={{ fontSize: "1rem", fontWeight: "600", color: "var(--text-primary)" }}>
                    {item.price}
                  </span>
                </div>
                <button
                  onClick={() => onRemoveFavorite(item.id)}
                  style={{ color: "var(--text-muted)", alignSelf: "flex-start", padding: "4px" }}
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {favorites.length > 0 && (
          <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid var(--border-light)" }}>
            <button
              className="btn-primary-luxury"
              style={{ width: "100%", justifyContent: "center" }}
              onClick={() => {
                onClose();
                onBookAppointment();
              }}
            >
              Book Fitting for Saved Items
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritesDrawer;
