import { motion } from "framer-motion";
import "./experience.css";

const EXPERIENCES = [
  {
    role: "Project Coordinator & UI/UX Frontend Developer",
    company: "APS Infotech Solutions, Erichanatham",
    period: "Jun 11, 2026 – Present",
    badge: "Current Role",
    highlights: [
      "Design responsive user interfaces, wireframes, and interactive prototypes in Figma and develop complete web applications leveraging modern frontend technologies and AI-assisted development workflows.",
      "Coordinate end-to-end project execution, track deliverables, and mentor/supervise interns across daily design and development tasks.",
      "Maintain project documentation, operational trackers, and structured reports using Microsoft Word and Excel.",
    ],
    tags: ["Figma", "React", "UI/UX Prototyping", "Project Coordination", "Intern Mentoring", "AI-Assisted Dev"],
  },
  {
    role: "Data Analytics Intern",
    company: "Virudhunagar DSP Office",
    period: "15 Days",
    badge: "Internship",
    highlights: [
      "Gained hands-on exposure to structured data handling, record organization, and analytical workflows within a law enforcement environment.",
    ],
    tags: ["Structured Data", "Record Organization", "Analytical Workflows"],
  },
];

function Experience() {
  return (
    <section id="experience" className="portfolio-section experience-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">Career Journey</span>
        <h2 className="section-title">
          Work <span>Experience</span>
        </h2>
        <p className="section-subtitle">
          Hands-on industry experience spanning UI/UX design, frontend engineering,
          project coordination, intern mentoring, and data workflows.
        </p>
      </motion.div>

      <div className="experience-timeline">
        {EXPERIENCES.map((exp, idx) => (
          <motion.article
            key={exp.role}
            className="experience-item"
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.14 }}
          >
            <div className="timeline-marker" aria-hidden="true">
              <span className="timeline-dot" />
            </div>

            <div className="experience-card glass-card scroll-reveal-card">
              <div className="exp-top-row">
                <div>
                  <span className="exp-badge">{exp.badge}</span>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <span className="exp-period">{exp.period}</span>
              </div>

              <ul className="exp-bullets">
                {exp.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="exp-tags">
                {exp.tags.map((tag) => (
                  <span key={tag} className="exp-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
