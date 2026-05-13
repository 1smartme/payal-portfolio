import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { useTheme } from "./hooks/useTheme";
import Navbar from "./layouts/Navbar";
import Footer from "./layouts/Footer";
import LoadingScreen from "./components/LoadingScreen";
import CursorGlow from "./components/CursorGlow";
import Chatbot from "./components/Chatbot";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Research from "./sections/Research";
import Achievements from "./sections/Achievements";
import Certifications from "./sections/Certifications";
import CodingProfiles from "./sections/CodingProfiles";
import Contact from "./sections/Contact";

/* Thin divider between sections */
function Divider() {
  return <div className="section-divider mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" />;
}

export default function App() {
  const { dark, toggle } = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 900 ms — enough for fonts + first paint, not punishing
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      {!loading && (
        <>
          <CursorGlow />
          <Navbar dark={dark} toggleTheme={toggle} />

          <motion.main
            aria-label="Portfolio content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Hero />
            <Divider />
            <About />
            <Divider />
            <Skills />
            <Divider />
            <Projects />
            <Divider />
            <Research />
            <Divider />
            <Achievements />
            <Divider />
            <Certifications />
            <Divider />
            <CodingProfiles />
            <Divider />
            <Contact />
          </motion.main>

          <Footer />
          <Chatbot />
        </>
      )}
    </>
  );
}
