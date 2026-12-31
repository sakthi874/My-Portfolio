import { motion } from "framer-motion";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-tagline">
          Sakthi S — Frontend Developer, UI/UX Designer &amp; Project Coordinator
        </p>

        <nav className="footer-links" aria-label="Footer Navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#Academics">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#interests">Interests</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Sakthi S. All Rights Reserved.</p>
          <motion.a
            href="#home"
            className="back-to-top"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Back to Top ↑
          </motion.a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
