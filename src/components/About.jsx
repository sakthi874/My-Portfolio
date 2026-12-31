import { motion } from "framer-motion";
import "./about.css";

const PILLARS = [
  {
    icon: "🎨",
    title: "UI/UX & Design Systems",
    text: "Designing responsive, user-centric interfaces, wireframes, and interactive prototypes in Figma.",
  },
  {
    icon: "⚡",
    title: "Modern Frontend & AI Dev",
    text: "Building full-stack web apps with HTML5, CSS3, JavaScript (ES6+), React, and AI-assisted development workflows.",
  },
  {
    icon: "🧭",
    title: "Project Coordination",
    text: "Coordinating end-to-end delivery, tracking operational reports, and mentoring interns across daily tasks.",
  },
];

function About() {
  return (
    <section id="about" className="portfolio-section about-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">Profile Summary</span>
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
      </motion.div>

      <motion.div
        className="about-summary-card glass-card scroll-reveal-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <p className="about-lead">
          Frontend Developer, UI/UX Designer, and Project Coordinator with{" "}
          <strong>8+ months of industry experience at APS Infotech Solutions</strong>{" "}
          and a <strong>Master of Computer Applications (MCA — 9.07 CGPA)</strong>.
        </p>
        <p className="about-body">
          Skilled in designing user-centric interfaces in Figma, building full-stack
          web applications using HTML5, CSS3, JavaScript (ES6+), React, and
          AI-assisted development workflows, as well as mentoring interns and
          managing end-to-end project delivery. I believe in turning thoughtful ideas
          into clean design, reliable code, and meaningful digital impact.
        </p>
      </motion.div>

      <div className="about-pillars-grid">
        {PILLARS.map((item, idx) => (
          <motion.article
            key={item.title}
            className="pillar-card glass-card scroll-reveal-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <div className="pillar-icon" aria-hidden="true">
              {item.icon}
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default About;
