import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/hero/Hero.jsx";
import TechnologyTicker from "./components/TechnologyTicker.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Stack from "./components/Stack.jsx";
import Projects from "./components/Projects.jsx";
import Services from "./components/Services.jsx";
import SideQuests from "./components/SideQuests.jsx";
import Languages from "./components/Languages.jsx";
import References from "./components/References.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useMotionOff } from "./hooks/useMotionOff.js";

export default function App() {
  const [motionOff] = useMotionOff();

  // Scroll to in-page sections without writing the section id into the URL hash.
  useEffect(() => {
    const clearHash = () => {
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };

    clearHash();

    const handleClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const link = event.target.closest('a[href^="#"]');
      if (!link) {
        return;
      }

      const id = decodeURIComponent(link.getAttribute("href").slice(1));
      const target = id && document.getElementById(id);
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({
        behavior: motionOff ? "auto" : "smooth",
        block: "start",
      });
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("hashchange", clearHash);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("hashchange", clearHash);
    };
  }, [motionOff]);

  return (
    <MotionConfig reducedMotion={motionOff ? "always" : "never"}>
      <Nav />

      <main>
        <Hero />
        <TechnologyTicker />
        <Projects />
        <Experience />
        <Services />
        <Stack />
        <Education />
        <References />
        <SideQuests />
        <Languages />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
