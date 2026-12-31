import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./project.css";

const PROJECTS = [
  {
    id: "doneright",
    icon: "✅",
    title: "DoneRight — Smart Checklist & Task Planner",
    period: "Jun 2026 – Present",
    category: "UI/UX & Web Apps",
    featured: true,
    shortDesc:
      "Designed and built a task management application featuring streamlined onboarding, category-based organization, and priority filters for daily planning.",
    tech: ["UI/UX Design", "Figma", "AI-Assisted Web App", "React", "Responsive UI"],
    highlights: [
      "Crafted a friction-free onboarding flow and visual task hierarchy in Figma before development.",
      "Implemented category-based organization and dynamic priority filters to simplify daily planning.",
      "Built using modern frontend tooling and AI-assisted development workflows for rapid iteration.",
    ],
  },
  {
    id: "portfolio",
    icon: "✨",
    title: "Personal Portfolio Website",
    period: "2026",
    category: "UI/UX & Web Apps",
    featured: true,
    shortDesc:
      "Designed and built a responsive personal portfolio featuring a sticky glassmorphism header, structured education timeline, project filtering, and interactive case-study modals.",
    tech: ["HTML5", "CSS3", "JavaScript", "React", "Figma"],
    highlights: [
      "Sticky glassmorphism header with scroll-progress indicator and smooth section tracking.",
      "Structured career and education timelines with animated scroll reveals.",
      "Interactive project category filtering and accessible case-study modals.",
    ],
  },
  {
    id: "heart-disease",
    icon: "❤️",
    title: "Heart Disease Impact Analysis",
    period: "Academic Project",
    category: "Data & ML",
    featured: false,
    shortDesc:
      "Developed an interactive heart disease risk assessment web application featuring dynamic dashboards and organ-level health insights.",
    tech: ["JavaScript", "HTML5", "CSS3", "Data Visualization", "ML (Python)"],
    highlights: [
      "Built an interactive risk assessment flow translating health indicators into clear visual insights.",
      "Designed dynamic dashboards highlighting organ-level risk impacts for improved readability.",
      "Paired a responsive frontend interface with a Python machine learning backend model.",
    ],
  },
  {
    id: "ecommerce",
    icon: "🛒",
    title: "E-Commerce Web Application",
    period: "Undergraduate Project",
    category: "Frontend",
    featured: false,
    shortDesc:
      "Designed and developed an undergraduate e-commerce storefront with product browsing, responsive layouts, and interactive cart features.",
    tech: ["HTML5", "CSS3", "JavaScript", "SQL"],
    highlights: [
      "Created clean product browsing cards and responsive layouts across desktop and mobile viewports.",
      "Implemented interactive shopping cart flows to streamline item selection and checkout.",
      "Backed product and order data with structured SQL schemas.",
    ],
  },
  {
    id: "expense-tracker",
    icon: "💰",
    title: "Expense Tracker Application",
    period: "Team Project",
    category: "Frontend",
    featured: false,
    shortDesc:
      "Collaborated on a team project to prototype and build responsive UI layouts and core frontend views for tracking daily expenses.",
    tech: ["HTML5", "CSS3", "JavaScript", "Flask (Python)"],
    highlights: [
      "Collaborated across design and engineering to prototype clear daily budget views.",
      "Built responsive expense entry and summary interfaces for everyday financial tracking.",
      "Integrated frontend templates cleanly with Flask backend routes.",
    ],
  },
  {
    id: "feedback-system",
    icon: "💬",
    title: "Customer Feedback System",
    period: "Web Project",
    category: "Frontend",
    featured: false,
    shortDesc:
      "Customized and developed responsive, user-friendly feedback collection interfaces focused on clarity and ease of submission.",
    tech: ["HTML5", "CSS3", "JavaScript", "SQL"],
    highlights: [
      "Focused on form clarity, accessibility, and effortless submission for end users.",
      "Designed structured feedback capture views to help teams act on customer responses.",
      "Connected responses cleanly with relational SQL storage.",
    ],
  },
];

const CATEGORIES = ["All", "UI/UX & Web Apps", "Frontend", "Data & ML"];

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((proj) => proj.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="portfolio-section projects-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-eyebrow">Selected Work</span>
        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>
        <p className="section-subtitle">
          Filter by category or select any project card to open its interactive
          case-study overview.
        </p>
      </motion.div>

      {/* Animated Filter Tabs */}
      <div className="project-filters" role="tablist" aria-label="Filter projects by category">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`filter-btn ${isSelected ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {isSelected && (
                <motion.span
                  layoutId="activeProjectFilter"
                  className="filter-pill-bg"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                />
              )}
              <span className="filter-label">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Project Grid */}
      <motion.div layout className="projects-container">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj) => (
            <motion.article
              layout
              key={proj.id}
              className={`project-card glass-card ${proj.featured ? "is-featured" : ""}`}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35 }}
              whileHover={{ y: -7 }}
              onClick={() => setActiveProject(proj)}
            >
              <div className="project-card-top">
                <span className="project-icon" aria-hidden="true">
                  {proj.icon}
                </span>
                <span className="project-period">{proj.period}</span>
              </div>

              <h3>{proj.title}</h3>
              <p className="project-desc">{proj.shortDesc}</p>

              <div className="project-tech-list">
                {proj.tech.map((t) => (
                  <span key={t} className="tech-badge">
                    {t}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="case-study-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveProject(proj);
                }}
              >
                View Case Study <span aria-hidden="true">→</span>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="project-modal-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
              >
                ✕
              </button>

              <div className="modal-header-row">
                <span className="modal-icon" aria-hidden="true">
                  {activeProject.icon}
                </span>
                <div>
                  <span className="modal-meta-badge">
                    {activeProject.category} • {activeProject.period}
                  </span>
                  <h3 id="modal-project-title">{activeProject.title}</h3>
                </div>
              </div>

              <p className="modal-summary">{activeProject.shortDesc}</p>

              <div className="modal-section">
                <h4>Key Highlights</h4>
                <ul className="modal-highlights">
                  {activeProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h4>Technologies &amp; Skills Used</h4>
                <div className="project-tech-list">
                  {activeProject.tech.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
