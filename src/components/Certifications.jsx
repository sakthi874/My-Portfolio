import { motion } from "framer-motion";
import "./certification.css";

const CERTIFICATIONS = [
  {
    title: "Front End Development (90 Hours)",
    org: "LeSuccess",
    details: "HTML5, CSS3, JavaScript ES6, React, Responsive UI/UX Design",
    icon: "⚛️",
    pdf: null,
  },
  {
    title: "Figma UI/UX Design",
    org: "Great Learning",
    details: "Wireframing & Prototyping",
    icon: "🎨",
    pdf: "/certificates/figma.pdf",
  },
  {
    title: "Web Development - HTML",
    org: "Great Learning",
    details: "Frontend Fundamentals",
    icon: "🌐",
    pdf: "/certificates/basics.pdf",
  },
  {
    title: "Data Analytics Internship (15 Days)",
    org: "Virudhunagar DSP Office (Offline)",
    details: "Structured Data Handling & Analytical Workflows",
    icon: "📊",
    pdf: "/certificates/data.pdf",
  },
  {
    title: "Computer Office Automation (COA)",
    org: "Govt. Certification",
    details: "Office Productivity & Automation Tools",
    icon: "🖥️",
    pdf: "/certificates/COA.pdf",
  },
  {
    title: "Typewriting (Lower & Higher)",
    org: "Govt. Certification",
    details: "English & Tamil Proficiency",
    icon: "⌨️",
    pdf: "/certificates/Typewriting.pdf",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="portfolio-section certifications-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">Verified Learning</span>
        <h2 className="section-title">
          Certifications &amp; <span>Credentials</span>
        </h2>
        <p className="section-subtitle">
          Formal training, government certifications, and intensive coursework earned
          while growing across frontend engineering, UI/UX, and analytics.
        </p>
      </motion.div>

      <div className="cert-grid">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.article
            className="cert-card glass-card scroll-reveal-card"
            key={cert.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
            whileHover={{ y: -6 }}
          >
            <div className="cert-icon-wrap" aria-hidden="true">
              {cert.icon}
            </div>
            <h3>{cert.title}</h3>
            <p className="cert-org">{cert.org}</p>
            <p className="cert-details">{cert.details}</p>

            <div className="cert-action">
              {cert.pdf ? (
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-btn"
                >
                  View Certificate <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="cert-verified-pill">✓ 90 Hours Completed</span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
