import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Hero from "./components/hero/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Statement from "./components/Statement.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Stack from "./components/Stack.jsx";
import Projects from "./components/Projects.jsx";
import Services from "./components/Services.jsx";
import SideQuests from "./components/SideQuests.jsx";
import Languages from "./components/Languages.jsx";
import WebsiteInvite from "./components/WebsiteInvite.jsx";
import References from "./components/References.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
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
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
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
  }, []);

  return (
    <>
      <ScrollProgress />
      <Nav />

      <main>
        <Hero />
        <Marquee />
        <Statement />
        <Experience />
        <Education />
        <Stack />
        <Projects />
        <Services />
        <SideQuests />
        <Languages />
        <WebsiteInvite />
        <References />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
