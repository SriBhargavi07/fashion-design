import { useState } from "react";

function AppointmentModal({ isOpen, onClose, initialData = null }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: initialData ? initialData.garment : "Gown Fitting",
    location: "Paris Studio",
    date: "",
    time: "14:00",
    name: "",
    email: "",
    phone: "",
    notes: initialData ? `Order: ${initialData.fabric} in ${initialData.color} (${initialData.price})` : ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        {!isSubmitted ? (
          <>
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <span className="section-subtitle">Fitting Appointment</span>
              <h3 className="font-serif" style={{ fontSize: "2rem" }}>
                Book a Fitting
              </h3>
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div>
                    <label style={{ fontSize: "0.8rem", letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600" }}>
                      Select Service
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "8px",
                        border: "1px solid var(--border-light)",
                        background: "var(--bg-primary)",
                        color: "var(--text-primary)",
                        marginTop: "8px"
                      }}
                    >
                      <option value="Gown Fitting">Evening Gown Fitting</option>
                      <option value="Bridal Fitting">Bridal Dress Fitting</option>
                      <option value="Suit Fitting">Men Suit Fitting</option>
                      <option value="Styling Consultation">General Styling Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: "0.8rem", letterSpacing: "1px", textTransform: "uppercase", fontWeight: "600" }}>
                      Choose Studio Location
                    </label>
                    <select
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "8px",
                        border: "1px solid var(--border-light)",
                        background: "var(--bg-primary)",
                        color: "var(--text-primary)",
                        marginTop: "8px"
                      }}
                    >
                      <option value="Paris Studio">Paris Studio</option>
                      <option value="New York Studio">New York Studio</option>
                      <option value="Tokyo Studio">Tokyo Studio</option>
                      <option value="Online Video Call">Online Video Call</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    className="btn-primary-luxury"
                    style={{ justifyContent: "center", marginTop: "10px" }}
                    onClick={() => setStep(2)}
                  >
                    Next &rarr;
                  </button>
                </div>
              )}

              {step === 2 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>
                        Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid var(--border-light)",
                          background: "var(--bg-primary)",
                          color: "var(--text-primary)"
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>
                        Time
                      </label>
                      <input
                        type="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid var(--border-light)",
                          background: "var(--bg-primary)",
                          color: "var(--text-primary)"
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="e.g. Eleanor Vance"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "8px",
                        border: "1px solid var(--border-light)",
                        background: "var(--bg-primary)",
                        color: "var(--text-primary)"
                      }}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid var(--border-light)",
                          background: "var(--bg-primary)",
                          color: "var(--text-primary)"
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+1 234 567 890"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid var(--border-light)",
                          background: "var(--bg-primary)",
                          color: "var(--text-primary)"
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px" }}>
                      Notes or Special Requests
                    </label>
                    <textarea
                      name="notes"
                      rows="3"
                      placeholder="Enter any preferences or fitting notes..."
                      value={formData.notes}
                      onChange={handleChange}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "8px",
                        border: "1px solid var(--border-light)",
                        background: "var(--bg-primary)",
                        color: "var(--text-primary)"
                      }}
                    />
                  </div>

                  <div style={{ display: "flex", gap: "12px", marginTop: "10px" }}>
                    <button
                      type="button"
                      className="btn-outline-luxury"
                      onClick={() => setStep(1)}
                    >
                      &larr; Back
                    </button>
                    <button
                      type="submit"
                      className="btn-primary-luxury"
                      style={{ flexGrow: 1, justifyContent: "center" }}
                    >
                      Confirm Booking
                    </button>
                  </div>
                </div>
              )}
            </form>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: "3rem", color: "var(--accent-gold)", marginBottom: "16px" }}>
              ✓
            </div>
            <h3 className="font-serif" style={{ fontSize: "2rem", marginBottom: "12px" }}>
              Appointment Booked
            </h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "20px" }}>
              Thank you, <strong>{formData.name}</strong>. Your fitting appointment at our{" "}
              <strong>{formData.location}</strong> has been booked for{" "}
              <strong>{formData.date || "your date"}</strong> at <strong>{formData.time}</strong>.
            </p>
            <button className="btn-primary-luxury" onClick={onClose}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AppointmentModal;
