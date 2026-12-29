import React, { Suspense, lazy, useEffect } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { LanguageProvider, useLang } from "./i18n";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Tech from "./components/Tech";
// Works/Experience are tiny (~2 kB each): eager, so a slow phone never
// stares at a blank section waiting for a lazy chunk. Contact stays lazy
// (EmailJS/reCAPTCHA) but is preloaded on idle below.
import Experience from "./components/Experience";
import Works from "./components/Works";

const loadContact = () => import("./components/Contact");
const Contact = lazy(loadContact);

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
    <footer className="relative overflow-hidden pt-14 pb-8 text-center border-t border-white/10">
      <div className="hero-arc" aria-hidden="true" />
      <p className="relative font-black leading-[1.05] text-[clamp(2rem,6vw,4rem)]">
        <span className="text-white">{t.heroName} </span>
        <span className="hero-surname">{t.heroSurname}</span>
      </p>
      <p className="relative mt-4 text-secondary text-[14px] px-6">{t.footer}</p>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="relative glass-pill mt-6 rounded-full px-5 py-2 text-white text-[13px] font-semibold"
      >
        ↑ {t.backTop}
      </button>
    </footer>
  );
};

const App = () => {
  useEffect(() => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
    const id = idle(() => loadContact());
    return () => window.cancelIdleCallback && window.cancelIdleCallback(id);
  }, []);
  return (
  <LanguageProvider>
    <MotionConfig reducedMotion="user">
    <div className="relative z-0 bg-primary">
      <ScrollProgress />
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <Suspense fallback={<div className="min-h-[480px]" aria-hidden="true" />}>
        <Contact />
      </Suspense>
      <Footer />
    </div>
    </MotionConfig>
  </LanguageProvider>
  );
};

export default App;
