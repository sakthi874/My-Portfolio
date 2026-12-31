import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./home.css";
import sakthiPhoto from "./sakthi-profile.jpg";

const ROLES = [
  "Frontend Developer",
  "UI/UX Designer",
  "Project Coordinator",
  "React & Figma Builder",
];

const BORDER_THEMES = [
  {
    id: "rose-gold",
    label: "Rose Gold & Cyan",
    swatch: "linear-gradient(135deg, #ff4d94, #ffbe3d, #22d3ee)",
  },
  {
    id: "sunset-coral",
    label: "Sunset Coral & Gold",
    swatch: "linear-gradient(135deg, #ff5f6d, #ffc371, #ff9966)",
  },
  {
    id: "electric-teal",
    label: "Electric Cyan & Mint",
    swatch: "linear-gradient(135deg, #00f5d4, #22d3ee, #3b82f6)",
  },
];

const STATS = [
  { value: "8+ Mos", label: "Industry Experience" },
  { value: "9.07", label: "MCA CGPA" },
  { value: "6+", label: "Web & UI Projects" },
  { value: "6", label: "Certifications" },
];

function Home({ motionPaused }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [borderTheme, setBorderTheme] = useState("rose-gold");

  useEffect(() => {
    if (motionPaused) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [motionPaused]);

  return (
    <>
      {/* Desktop Fixed Profile Sidebar */}
      <aside className="sidebar" aria-label="Profile Summary">
        <div className="sidebar-inner">
          <motion.div
            className={`profile-pic-ring theme-${borderTheme}`}
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <div className="profile-pic-inner">
              <img
                src={sakthiPhoto}
                alt="Sakthi S portrait"
                className="profile-pic"
              />
            </div>
          </motion.div>

          {/* Interactive Border Color Picker */}
          <div className="border-theme-picker" role="group" aria-label="Image border color theme">
            {BORDER_THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                className={`border-swatch ${borderTheme === theme.id ? "active" : ""}`}
                style={{ background: theme.swatch }}
                title={`Border color: ${theme.label}`}
                aria-label={`Set image border color to ${theme.label}`}
                onClick={() => setBorderTheme(theme.id)}
              />
            ))}
          </div>

          <h2 className="sidebar-name">SAKTHI S</h2>
          <p className="sidebar-role">Frontend Developer &amp; UI/UX Designer</p>

          <div className="sidebar-meta">
            <div className="meta-row">
              <span className="meta-icon" aria-hidden="true">📍</span>
              <span>Erichanatham, Virudhunagar, TN</span>
            </div>
            <a className="meta-row meta-link" href="tel:+917339283009">
              <span className="meta-icon" aria-hidden="true">📞</span>
              <span>+91 7339283009</span>
            </a>
            <a
              className="meta-row meta-link"
              href="mailto:srisakthidevi28@gmail.com"
            >
              <span className="meta-icon" aria-hidden="true">✉️</span>
              <span>srisakthidevi28@gmail.com</span>
            </a>
            <div className="meta-row">
              <span className="meta-icon" aria-hidden="true">🌐</span>
              <span>English, Tamil</span>
            </div>
          </div>

          <div className="social-links">
            <motion.a
              href="https://www.linkedin.com/in/sakthi-s-01711a248/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="LinkedIn Profile"
              whileHover={{ y: -4, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                alt="LinkedIn"
                className="social-icon"
              />
            </motion.a>

            <motion.a
              href="https://github.com/sakthi874"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="GitHub Profile"
              whileHover={{ y: -4, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <img src="/Github.png" alt="GitHub" className="social-icon" />
            </motion.a>

            <motion.a
              href="mailto:srisakthidevi28@gmail.com?subject=Portfolio%20Inquiry&body=Hello%20Sakthi,%20I%20would%20like%20to%20connect%20with%20you."
              className="social-btn"
              aria-label="Send Email"
              whileHover={{ y: -4, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
                alt="Email"
                className="social-icon"
              />
            </motion.a>
          </div>
        </div>
      </aside>

      {/* Main Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-inner">
          {/* Mobile Profile Card (shown only when sidebar collapses) */}
          <div className="mobile-profile-block">
            <div className={`profile-pic-ring theme-${borderTheme} mobile-ring`}>
              <div className="profile-pic-inner">
                <img
                  src={sakthiPhoto}
                  alt="Sakthi S portrait"
                  className="profile-pic"
                />
              </div>
            </div>
            <div className="border-theme-picker" role="group" aria-label="Image border color theme">
              {BORDER_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className={`border-swatch ${borderTheme === theme.id ? "active" : ""}`}
                  style={{ background: theme.swatch }}
                  title={`Border color: ${theme.label}`}
                  aria-label={`Set image border color to ${theme.label}`}
                  onClick={() => setBorderTheme(theme.id)}
                />
              ))}
            </div>
          </div>

          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="status-dot" aria-hidden="true" />
            <span>Project Coordinator &amp; UI/UX Frontend Developer @ APS Infotech Solutions</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            Hi, I&apos;m <span className="hero-name-gradient">Sakthi S</span>
          </motion.h1>

          <motion.div
            className="hero-role-rotator"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="role-prefix">Crafting experiences as a</span>
            <span className="role-pill-wrapper">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  className="role-pill"
                  initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
                  transition={{ duration: 0.35 }}
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            MCA graduate (9.07 CGPA) with 8+ months of industry experience designing
            user-centric Figma interfaces, building modern React &amp; AI-assisted web
            applications, mentoring interns, and leading end-to-end project delivery.
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
          >
            <motion.a
              href="/word resume(3).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-glow"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Download Resume</span>
              <span aria-hidden="true">↗</span>
            </motion.a>

            <motion.a
              href="#projects"
              className="btn-secondary-glass"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Explore Projects</span>
            </motion.a>

            <motion.a
              href="#contact"
              className="btn-ghost-link"
              whileHover={{ x: 4 }}
            >
              Let&apos;s Talk →
            </motion.a>
          </motion.div>

          {/* Animated Metric Strip */}
          <motion.div
            className="hero-stats-grid"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52 }}
          >
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                className="stat-card glass-card"
                whileHover={{ y: -5 }}
              >
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Home;
