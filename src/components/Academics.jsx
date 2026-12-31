import { motion } from "framer-motion";
import "./academics.css";

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Kalasalingam Academy of Research and Education, Krishnankoil",
    period: "2024 – 2026",
    score: "CGPA: 9.07",
    level: "Postgraduate",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Kalasalingam Academy of Research and Education, Krishnankoil",
    period: "2020 – 2023",
    score: "CGPA: 8.59",
    level: "Undergraduate",
  },
  {
    degree: "Higher Secondary Certificate (H.S.C)",
    institution: "Kshatriya Girls' Higher Secondary School, Virudhunagar",
    period: "2020",
    score: "61%",
    level: "Higher Secondary",
  },
  {
    degree: "Secondary School Leaving Certificate (S.S.L.C)",
    institution: "Kshatriya Girls' Higher Secondary School, Virudhunagar",
    period: "2018",
    score: "70%",
    level: "Secondary",
  },
];

function Academics() {
  return (
    <section id="Academics" className="portfolio-section academics-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">Academic Background</span>
        <h2 className="section-title">
          Education <span>Timeline</span>
        </h2>
        <p className="section-subtitle">
          A strong computer applications foundation combining academic excellence
          with practical software and design projects.
        </p>
      </motion.div>

      <div className="education-timeline">
        {EDUCATION.map((item, idx) => (
          <motion.article
            key={item.degree}
            className="education-row"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="edu-node" aria-hidden="true">
              <span className="edu-dot" />
            </div>

            <motion.div
              className="Academics-item glass-card scroll-reveal-card"
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
            >
              <div className="edu-top">
                <div>
                  <span className="edu-level">{item.level}</span>
                  <h3>{item.degree}</h3>
                  <p className="edu-inst">{item.institution}</p>
                </div>

                <div className="edu-badges">
                  <span className="edu-score">{item.score}</span>
                  <span className="edu-period">{item.period}</span>
                </div>
              </div>
            </motion.div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Academics;
