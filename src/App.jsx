import Skills from "./components/sections/Skills";
import About from "./components/sections/About";
import { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Certifications from "./components/sections/Certifications";
import CV from "./components/sections/CV";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  }

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <section id="home" className="section hero">
          <div className="container">
            <p className="hero-eyebrow">
              IT SUPPORT <span className="accent">·</span> WEB DEVELOPMENT
            </p>

            <h1 className="hero-title">
              Building reliable systems.
              <br />
              <span className="accent">Solving real problems.</span>
            </h1>

            <p className="hero-description">
              I'm Darwin, a Computer Science diploma graduate interested in
              IT support, web development, and creating useful digital
              experiences.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button-primary">
                Explore my work
              </a>

              <a href="#contact" className="button-secondary">
                Get in touch
              </a>
            </div>
          </div>
        </section>
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Education />
                <Certifications />
                <CV />
                <Certifications />
                <CV />
                <Contact />
      </main>
       <Footer />
    </>
  );
}

export default App;
