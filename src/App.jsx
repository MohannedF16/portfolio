import React, { Suspense, lazy } from "react";
import { LanguageProvider, useLang } from "./i18n";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Tech from "./components/Tech";

const Experience = lazy(() => import("./components/Experience"));
const Works = lazy(() => import("./components/Works"));
const Contact = lazy(() => import("./components/Contact"));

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
    <div className="relative z-0 bg-primary">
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
  </LanguageProvider>
);

export default App;
