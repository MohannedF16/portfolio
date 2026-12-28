import React, { Suspense, lazy } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { LanguageProvider, useLang } from "./i18n";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Tech from "./components/Tech";

const Experience = lazy(() => import("./components/Experience"));
const Works = lazy(() => import("./components/Works"));
const Contact = lazy(() => import("./components/Contact"));

const ScrollProgress = () => {
  const { lang } = useLang();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: lang === "ar" ? "right" : "left" }}
      className="fixed top-0 inset-x-0 h-[3px] z-[60] bg-gradient-to-r from-[#38d6e8] via-[#e0b45c] to-[#f0d08a]"
    />
  );
};

const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="py-8 text-center text-secondary text-[14px] border-t border-white/10">
      {t.footer}
    </footer>
  );
};

const App = () => (
  <LanguageProvider>
    <MotionConfig reducedMotion="user">
    <div className="relative z-0 bg-primary">
      <ScrollProgress />
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Suspense fallback={null}>
        <Experience />
      </Suspense>
      <Tech />
      <Suspense fallback={null}>
        <Works />
      </Suspense>
      <Suspense fallback={null}>
        <Contact />
      </Suspense>
      <Footer />
    </div>
    </MotionConfig>
  </LanguageProvider>
);

export default App;
