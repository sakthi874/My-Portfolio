import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import "./nav.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "Academics", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "interests", label: "Interests" },
  { id: "contact", label: "Contact" },
];

function Navbar({ motionPaused, onToggleMotion }) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header className={`top-navbar ${scrolled ? "is-scrolled" : ""}`}>
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <div className="nav-inner">
        <a
          href="#home"
          className="brand-logo"
          onClick={() => handleNavClick("home")}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">
            SAKTHI <span className="brand-accent">S</span>
          </span>
        </a>

        <nav
          className={`nav-links ${mobileOpen ? "open" : ""}`}
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isActive ? "active" : ""}`}
                onClick={() => handleNavClick(item.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="nav-link-label">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="motion-toggle-btn"
            onClick={onToggleMotion}
            title={motionPaused ? "Resume ambient animations" : "Pause ambient animations"}
          >
            {motionPaused ? "▶ Play Motion" : "⏸ Pause Motion"}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className={`hamburger-line ${mobileOpen ? "open" : ""}`} />
            <span className={`hamburger-line ${mobileOpen ? "open" : ""}`} />
            <span className={`hamburger-line ${mobileOpen ? "open" : ""}`} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
