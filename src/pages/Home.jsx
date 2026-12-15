import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero, { Stats } from "../sections/Hero";
import Marquee from "../sections/Marquee";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import Education from "../sections/Education";
import Testimonial from "../sections/Testimonial";
import Contact, { Footer } from "../sections/Contact";

export default function Home() {
  const { hash } = useLocation();

  // Scroll to #section when arriving from another route (e.g. /projects -> /#contact)
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 80);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <main>
      <Hero />
      <Stats />
      <Marquee />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Testimonial />
      <Contact />
      <Footer />
    </main>
  );
}
