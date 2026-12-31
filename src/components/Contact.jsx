import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "", text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", text: "Please fill in your name, email, and message." });
      return;
    }

    setStatus({ type: "success", text: "Message sent successfully! Thank you for reaching out." });
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => {
      setStatus({ type: "", text: "" });
    }, 3500);
  };

  return (
    <section id="contact" className="portfolio-section contact-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">Get In Touch</span>
        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>
        <p className="section-subtitle">
          I&apos;m open to exciting frontend &amp; UI/UX opportunities, collaborations,
          project coordination roles, or a friendly conversation.
        </p>
      </motion.div>

      <div className="contact-layout">
        {/* Direct Contact Details from Resume */}
        <motion.div
          className="contact-info-panel glass-card"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <h3>Direct Contact</h3>
          <p className="contact-panel-note">
            Reach out directly via phone, email, or connect on LinkedIn &amp; GitHub.
          </p>

          <div className="contact-details-list">
            <a href="tel:+917339283009" className="contact-detail-item">
              <span className="detail-icon" aria-hidden="true">📞</span>
              <div>
                <span className="detail-label">Phone</span>
                <span className="detail-value">+91 7339283009</span>
              </div>
            </a>

            <a href="mailto:srisakthidevi28@gmail.com" className="contact-detail-item">
              <span className="detail-icon" aria-hidden="true">✉️</span>
              <div>
                <span className="detail-label">Email</span>
                <span className="detail-value">srisakthidevi28@gmail.com</span>
              </div>
            </a>

            <div className="contact-detail-item">
              <span className="detail-icon" aria-hidden="true">📍</span>
              <div>
                <span className="detail-label">Location</span>
                <span className="detail-value">
                  2/126 Main Road, Erichanatham, Virudhunagar, Tamil Nadu – 626103
                </span>
              </div>
            </div>
          </div>

          <div className="contact-social-links">
            <a
              href="https://www.linkedin.com/in/sakthi-s-01711a248/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill-link"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/sakthi874/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill-link"
            >
              GitHub ↗
            </a>
            <a
              href="/word resume(3).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-pill-link"
            >
              Resume ↗
            </a>
          </div>
        </motion.div>

        {/* Interactive Contact Form */}
        <motion.form
          className="contact-form glass-card"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="form-field">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Enter your name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows="5"
              placeholder="Tell me about your project or opportunity..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          {status.type === "error" && (
            <p className="form-error" role="alert">
              {status.text}
            </p>
          )}

          <motion.button
            type="submit"
            className="submit-btn"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message ✦
          </motion.button>
        </motion.form>
      </div>

      {/* Animated Toast Notification */}
      <AnimatePresence>
        {status.type === "success" && (
          <motion.div
            className="popup-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ duration: 0.3 }}
          >
            <span>✅</span>
            <span>{status.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Contact;
