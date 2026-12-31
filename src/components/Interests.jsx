import { motion } from "framer-motion";
import "./interest.css";

const INTERESTS = [
  {
    icon: "🎙️",
    label: "Public Speaking & Stage Presence",
    caption: "Seminars, talks & audience engagement",
  },
  {
    icon: "🚀",
    label: "Curiosity-Driven Learning",
    caption: "Exploring emerging tools & ideas",
  },
  {
    icon: "📊",
    label: "Visual Storytelling & Pitch Decks",
    caption: "Designing crisp, persuasive slides",
  },
  {
    icon: "✨",
    label: "Live Event Anchoring",
    caption: "Confident emceeing & stage hosting",
  },
  {
    icon: "🎨",
    label: "Artisanal Handcrafting",
    caption: "Detail-focused creative DIY craft",
  },
  {
    icon: "🎬",
    label: "Visual & Media Editing",
    caption: "Refining graphics, video & content",
  },
  {
    icon: "⚡",
    label: "Agile Adaptability",
    caption: "Thriving across fast-moving teams",
  },
  {
    icon: "💡",
    label: "Creative Ideation",
    caption: "Turning fresh concepts into reality",
  },
];

const LANGUAGES = [
  { name: "English", proficiency: "Professional Fluency" },
  { name: "Tamil", proficiency: "Native Fluency" },
];

function Interests() {
  return (
    <section id="interests" className="portfolio-section interests-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">Core Qualities</span>
        <h2 className="section-title">
          Passions, Strengths &amp; <span>Languages</span>
        </h2>
      </motion.div>

      <div className="interests-container">
        {INTERESTS.map((item, index) => (
          <motion.div
            key={item.label}
            className="interest-box glass-card"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -5, scale: 1.02 }}
          >
            <span className="interest-emoji" aria-hidden="true">
              {item.icon}
            </span>
            <span className="interest-text">{item.label}</span>
            <span className="interest-caption">{item.caption}</span>
          </motion.div>
        ))}
      </div>

      {/* Languages Known from Resume */}
      <motion.div
        className="languages-card glass-card"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <div className="languages-title">
          <span aria-hidden="true">🌐</span>
          <h3>Languages Spoken</h3>
        </div>
        <div className="languages-pills">
          {LANGUAGES.map((lang) => (
            <div key={lang.name} className="language-pill">
              <span className="lang-name">{lang.name}</span>
              <span className="lang-level">{lang.proficiency}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Interests;
