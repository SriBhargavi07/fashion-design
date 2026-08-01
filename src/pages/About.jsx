function About({ onBookAppointment }) {
  return (
    <div className="section-padding">
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div className="section-header">
          <span className="section-subtitle">About Us</span>
          <h2 className="section-title">Our Fashion & Tailoring Studio</h2>
          <p style={{ color: "var(--text-secondary)", marginTop: "16px", fontSize: "1.05rem" }}>
            We create modern fashion and custom outfits with high quality materials and elegant designs.
          </p>
        </div>

        {/* Banner */}
        <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", height: "420px", marginBottom: "60px", boxShadow: "var(--shadow-hover)" }}>
          <img src="/images/craft.jpg" alt="Tailoring Studio" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>

        {/* Story */}
        <div className="craft-grid" style={{ marginBottom: "80px" }}>
          <div>
            <span className="section-subtitle">Our Mission</span>
            <h3 className="font-serif" style={{ fontSize: "2.2rem", marginBottom: "20px" }}>
              Quality Craftsmanship & Timeless Design
            </h3>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", marginBottom: "16px" }}>
              Our studio focuses on making stylish, comfortable, and well-fitted clothes for every occasion. Each piece is crafted with care using quality fabrics.
            </p>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.8" }}>
              We offer both ready-to-wear collections and custom fitting services tailored to your exact preferences.
            </p>
          </div>

          <div style={{ background: "var(--bg-secondary)", padding: "36px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-gold)" }}>
            <h4 className="font-serif" style={{ fontSize: "1.6rem", color: "var(--accent-gold)", marginBottom: "20px" }}>
              Why Choose Us
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div>
                <h5 style={{ fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", fontSize: "0.85rem" }}>
                  1. High Quality Fabrics
                </h5>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                  We select soft silk, lace, velvet, and cashmere for durable and comfortable wear.
                </p>
              </div>

              <div>
                <h5 style={{ fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", fontSize: "0.85rem" }}>
                  2. Custom Body Fitting
                </h5>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                  Every custom outfit is tailored to match your body measurements and style.
                </p>
              </div>

              <div>
                <h5 style={{ fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", fontSize: "0.85rem" }}>
                  3. Friendly Service
                </h5>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                  Our team helps you pick the right colors, fabrics, and designs for your event.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Locations */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="section-subtitle">Locations</span>
          <h3 className="font-serif" style={{ fontSize: "2.2rem" }}>
            Our Studio Locations
          </h3>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
          <div style={{ background: "var(--bg-card)", padding: "28px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-light)", textAlign: "center" }}>
            <h4 className="font-serif" style={{ fontSize: "1.5rem", color: "var(--accent-gold)" }}>Paris Studio</h4>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "8px" }}>22 Rue Saint-Honoré, Paris, France</p>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>Tel: +33 1 42 68 00 00</p>
          </div>

          <div style={{ background: "var(--bg-card)", padding: "28px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-light)", textAlign: "center" }}>
            <h4 className="font-serif" style={{ fontSize: "1.5rem", color: "var(--accent-gold)" }}>New York Studio</h4>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "8px" }}>740 Fifth Avenue, New York, NY</p>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>Tel: +1 212 555 0192</p>
          </div>

          <div style={{ background: "var(--bg-card)", padding: "28px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-light)", textAlign: "center" }}>
            <h4 className="font-serif" style={{ fontSize: "1.5rem", color: "var(--accent-gold)" }}>Tokyo Studio</h4>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "8px" }}>Ginza 6-Chome, Tokyo, Japan</p>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>Tel: +81 3 5555 0148</p>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <button className="btn-primary-luxury" onClick={onBookAppointment}>
            Book a Fitting Appointment
          </button>
        </div>
      </div>
    </div>
  );
}

export default About;