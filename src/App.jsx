import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Academics from "./components/Academics";
import Certifications from "./components/Certifications";
import Interests from "./components/Interests";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <MotionConfig reducedMotion={motionPaused ? "always" : "user"}>
      <div className={`app-shell ${motionPaused ? "motion-paused" : ""}`}>
        {/* Ambient Animated Aurora Background */}
        <div className="aurora-bg" aria-hidden="true">
          <div className="aurora-orb aurora-orb-1" />
          <div className="aurora-orb aurora-orb-2" />
          <div className="aurora-orb aurora-orb-3" />
        </div>

        <Navbar
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((prev) => !prev)}
        />

        <Home motionPaused={motionPaused} />

        <main className="main-content">
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Academics />
          <Certifications />
          <Interests />
          <Contact />
          <Footer />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
