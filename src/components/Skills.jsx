import { motion } from "framer-motion";
import "./skills.css";

const SKILL_GROUPS = [
  {
    title: "Frontend & Programming",
    icon: "💻",
    bars: [
      { name: "HTML5 & Semantic Markup", level: 96 },
      { name: "CSS3 & Responsive Web Design", level: 94 },
      { name: "JavaScript (ES6+)", level: 86 },
      { name: "React (React.js)", level: 82 },
      { name: "C++ (Data Structures)", level: 76 },
    ],
    pills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Responsive Web Design", "C++ (DSA)"],
  },
  {
    title: "UI/UX & Project Management",
    icon: "🎨",
    bars: [
      { name: "Figma (Wireframing & Prototyping)", level: 90 },
      { name: "Design Systems & Visual UI", level: 86 },
      { name: "Project Coordination", level: 90 },
      { name: "Team & Intern Mentoring", level: 88 },
    ],
    pills: ["Figma", "Wireframing", "UI/UX Prototyping", "Design Systems", "Project Coordination", "Intern Mentoring"],
  },
  {
    title: "Developer & Version Control Tools",
    icon: "🛠️",
    bars: [
      { name: "Visual Studio Code", level: 94 },
      { name: "Git & GitHub", level: 85 },
      { name: "Canva & Presentation Design", level: 88 },
    ],
    pills: ["Visual Studio Code", "Git", "GitHub", "Canva", "Editing"],
  },
  {
    title: "Data, Office & AI Tools",
    icon: "🤖",
    bars: [
      { name: "Microsoft Word, Excel & PowerPoint", level: 94 },
      { name: "ChatGPT, Gemini & Microsoft Copilot", level: 92 },
      { name: "Power BI & Tableau (Basics)", level: 72 },
      { name: "Microsoft Access", level: 82 },
    ],
    pills: ["MS Word", "MS Excel", "PowerPoint", "Access", "Power BI (Basics)", "Tableau (Basics)", "ChatGPT", "Gemini", "Microsoft Copilot"],
  },
];

function Skills() {
  return (
    <section id="skills" className="portfolio-section skills-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">Technical Toolkit</span>
        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>
        <p className="section-subtitle">
          Core engineering, UI/UX design, project management, data analytics, and
          AI-assisted workflow tools I use every day.
        </p>
      </motion.div>

      <div className="skills-grid">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.title}
            className="skill-category glass-card scroll-reveal-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <div className="skill-cat-header">
              <span className="skill-cat-icon" aria-hidden="true">
                {group.icon}
              </span>
              <h3>{group.title}</h3>
            </div>

            <div className="skill-bars-list">
              {group.bars.map((skill, barIdx) => (
                <div key={skill.name} className="skill-bar-row">
                  <div className="skill-bar-meta">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-pct">{skill.level}%</span>
                  </div>
                  <div className="progress-track">
                    <motion.div
                      className="progress-fill"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.1 + barIdx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="skill-pills">
              {group.pills.map((pill) => (
                <span key={pill} className="skill-pill">
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
