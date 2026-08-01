import { useState } from "react";

function Contact({ onBookAppointment }) {
  const [submitted, setSubmitted] = useState(false);
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    subject: "Fitting Inquiry",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="section-padding">
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="section-header">
          <span className="section-subtitle">Get in Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <p style={{ color: "var(--text-secondary)", marginTop: "12px" }}>
            Have questions about custom orders or fitting appointments? Reach out to us below.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "50px", alignItems: "start" }}>
          {/* Info Card */}
          <div style={{ background: "var(--bg-secondary)", padding: "36px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-gold)" }}>
            <h3 className="font-serif" style={{ fontSize: "1.8rem", marginBottom: "20px" }}>
              Contact Information
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--accent-gold)", fontWeight: "600" }}>
                  Phone Number
                </span>
                <p style={{ fontWeight: "500", marginTop: "4px" }}>+33 1 42 68 00 00</p>
              </div>

              <div>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--accent-gold)", fontWeight: "600" }}>
                  Email Address
                </span>
                <p style={{ fontWeight: "500", marginTop: "4px" }}>info@fashionstudio.com</p>
              </div>

              <div>
                <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--accent-gold)", fontWeight: "600" }}>
                  Opening Hours
                </span>
                <p style={{ fontSize: "0.9rem", marginTop: "4px" }}>Monday – Saturday: 10:00 AM – 7:00 PM</p>
              </div>
            </div>

            <div style={{ marginTop: "32px", paddingTop: "20px", borderTop: "1px solid var(--border-light)" }}>
              <button
                className="btn-primary-luxury"
                style={{ width: "100%", justifyContent: "center" }}
                onClick={onBookAppointment}
              >
                Book a Fitting &rarr;
              </button>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: "var(--bg-card)", padding: "36px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-light)", boxShadow: "var(--shadow-soft)" }}>
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <h3 className="font-serif" style={{ fontSize: "1.8rem" }}>
                  Send a Message
                </h3>

                <div>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "600" }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Eleanor Vance"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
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
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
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
                    Subject
                  </label>
                  <select
                    value={contactData.subject}
                    onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "8px",
                      border: "1px solid var(--border-light)",
                      background: "var(--bg-primary)",
                      color: "var(--text-primary)",
                      marginTop: "6px"
                    }}
                  >
                    <option value="Fitting Inquiry">Fitting Inquiry</option>
                    <option value="Order Status">Order Status</option>
                    <option value="Styling Request">Styling Request</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", fontWeight: "600" }}>
                    Your Message
                  </label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Enter your message or questions here..."
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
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

                <button type="submit" className="btn-primary-luxury" style={{ justifyContent: "center", marginTop: "10px" }}>
                  Send Message
                </button>
              </form>
            ) : (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: "3rem", color: "var(--accent-gold)", marginBottom: "16px" }}>
                  ✓
                </div>
                <h3 className="font-serif" style={{ fontSize: "2rem", marginBottom: "12px" }}>
                  Message Sent
                </h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: "1.7" }}>
                  Thank you, <strong>{contactData.name}</strong>. We have received your message and will reply soon.
                </p>
                <button
                  className="btn-outline-luxury"
                  style={{ marginTop: "24px" }}
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
