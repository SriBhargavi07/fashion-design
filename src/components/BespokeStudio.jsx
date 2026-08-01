import { useState } from "react";

const GARMENTS = [
  { id: "gown", name: "Evening Gown", basePrice: 2800, leadTime: "3 Weeks" },
  { id: "tuxedo", name: "Men Tuxedo", basePrice: 2400, leadTime: "2 Weeks" },
  { id: "bridal", name: "Bridal Dress", basePrice: 4200, leadTime: "6 Weeks" },
  { id: "coat", name: "Winter Coat", basePrice: 3200, leadTime: "2 Weeks" }
];

const FABRICS = [
  { id: "silk", name: "Silk Satin", multiplier: 1.0, desc: "Smooth fabric with a natural shine" },
  { id: "lace", name: "French Lace", multiplier: 1.25, desc: "Detailed lace material" },
  { id: "velvet", name: "Soft Velvet", multiplier: 1.15, desc: "Rich texture with soft feel" },
  { id: "cashmere", name: "Warm Cashmere", multiplier: 1.35, desc: "Soft and lightweight material" }
];

const COLORS = [
  { id: "black", name: "Classic Black", hex: "#171717" },
  { id: "white", name: "Soft White", hex: "#F5F2EC" },
  { id: "green", name: "Emerald Green", hex: "#0E4B31" },
  { id: "gold", name: "Gold", hex: "#C5A059" },
  { id: "red", name: "Deep Red", hex: "#5C131D" }
];

const EMBELLISHMENTS = [
  { id: "gold_leaf", name: "Gold Embroidery", price: 650 },
  { id: "pearls", name: "Pearl Accents", price: 800 },
  { id: "monogram", name: "Custom Initials", price: 250 }
];

function BespokeStudio({ onBookConsultation }) {
  const [selectedGarment, setSelectedGarment] = useState(GARMENTS[0]);
  const [selectedFabric, setSelectedFabric] = useState(FABRICS[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedAddons, setSelectedAddons] = useState(["gold_leaf"]);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculateTotal = () => {
    const base = selectedGarment.basePrice * selectedFabric.multiplier;
    const addonsTotal = selectedAddons.reduce((sum, addonId) => {
      const found = EMBELLISHMENTS.find((e) => e.id === addonId);
      return sum + (found ? found.price : 0);
    }, 0);
    return Math.round(base + addonsTotal);
  };

  return (
    <section className="section-padding studio-section" id="bespoke-studio">
      <div className="section-header">
        <span className="section-subtitle">Custom Tailoring</span>
        <h2 className="section-title">Design Your Outfit</h2>
        <p style={{ color: "var(--text-secondary)", marginTop: "12px" }}>
          Customize your outfit by selecting your favorite style, fabric, and color.
        </p>
      </div>

      <div className="studio-container">
        {/* Preview Canvas */}
        <div className="studio-canvas-wrapper">
          <div className="canvas-preview-box">
            <svg
              className="silhouette-svg"
              viewBox="0 0 200 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 20 C110 20 120 30 120 45 C120 55 112 60 100 60 C88 60 80 55 80 45 C80 30 90 20 100 20 Z"
                fill="#E0D7C6"
                opacity="0.6"
              />
              <path
                d="M70 70 L130 70 L145 110 L130 180 L140 300 L60 300 L70 180 L55 110 Z"
                fill={selectedColor.hex}
                stroke="#C5A059"
                strokeWidth="2"
              />
              <path
                d="M70 70 C85 85 115 85 130 70 C125 110 75 110 70 70 Z"
                fill="rgba(197, 160, 89, 0.3)"
              />
              {selectedAddons.includes("gold_leaf") && (
                <path
                  d="M75 120 Q100 140 125 120 Q100 180 75 220"
                  stroke="#D4AF37"
                  strokeWidth="3"
                  strokeDasharray="4 2"
                />
              )}
            </svg>
          </div>
          <div className="canvas-tag">
            {selectedGarment.name} • {selectedColor.name}
          </div>
        </div>

        {/* Options */}
        <div className="studio-controls">
          <div className="control-group">
            <label>1. Select Outfit Style</label>
            <div className="option-pills">
              {GARMENTS.map((g) => (
                <button
                  key={g.id}
                  className={`pill-option ${selectedGarment.id === g.id ? "selected" : ""}`}
                  onClick={() => setSelectedGarment(g)}
                >
                  {g.name}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>2. Choose Fabric</label>
            <div className="option-pills">
              {FABRICS.map((f) => (
                <button
                  key={f.id}
                  className={`pill-option ${selectedFabric.id === f.id ? "selected" : ""}`}
                  onClick={() => setSelectedFabric(f)}
                >
                  {f.name}
                </button>
              ))}
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "6px" }}>
              {selectedFabric.desc}
            </p>
          </div>

          <div className="control-group">
            <label>3. Color</label>
            <div className="color-swatches">
              {COLORS.map((c) => (
                <button
                  key={c.id}
                  className={`swatch-btn ${selectedColor.id === c.id ? "selected" : ""}`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  onClick={() => setSelectedColor(c)}
                />
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>4. Add Extra Details</label>
            <div className="option-pills">
              {EMBELLISHMENTS.map((e) => (
                <button
                  key={e.id}
                  className={`pill-option ${selectedAddons.includes(e.id) ? "selected" : ""}`}
                  onClick={() => toggleAddon(e.id)}
                >
                  {e.name} (+${e.price})
                </button>
              ))}
            </div>
          </div>

          <div className="studio-price-box">
            <div>
              <span>Estimated Price</span>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                Ready in ~{selectedGarment.leadTime}
              </p>
            </div>
            <span>${calculateTotal().toLocaleString()}</span>
          </div>

          <button
            className="btn-primary-luxury"
            style={{ width: "100%", justifyContent: "center" }}
            onClick={() =>
              onBookConsultation({
                garment: selectedGarment.name,
                fabric: selectedFabric.name,
                color: selectedColor.name,
                price: `$${calculateTotal().toLocaleString()}`
              })
            }
          >
            Book Fitting for This Outfit
          </button>
        </div>
      </div>
    </section>
  );
}

export default BespokeStudio;
