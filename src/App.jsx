import { MotionConfig } from 'framer-motion';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './sections/About/AboutSection';
import Skills from './sections/Skills/SkillsSection';
import Experience from './sections/Experience/ExperienceSection';
import Projects from './sections/Projects/ProjectsSection';
import Education from './sections/Education/EducationSection';
import Contact from './sections/Contact/ContactSection';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <ErrorBoundary>
      {/* "user" = honour the OS prefers-reduced-motion setting for every motion component */}
      <MotionConfig reducedMotion="user">
        <div className="app">
          <a href="#main" className="skip-link">Skip to content</a>
          <Navbar />
          <main id="main">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
