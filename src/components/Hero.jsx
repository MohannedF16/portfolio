import React, { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { useLang, LINKS } from "../i18n";

const ComputersCanvas = lazy(() => import("./canvas/Computers"));

const Hero = () => {
  const { t } = useLang();
  const [show3d, setShow3d] = useState(false);

  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !(navigator.connection && navigator.connection.saveData);
    if (!ok) return;
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 600));
    const id = idle(() => setShow3d(true), { timeout: 2500 });
    return () => window.cancelIdleCallback && window.cancelIdleCallback(id);
  }, []);

  return (
    <section className="relative w-full min-h-screen mx-auto">
      <div className={`absolute inset-0 top-[110px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-10 pointer-events-none`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <div className="pointer-events-auto">
          <h1 className={`${styles.heroHeadText} text-white`}>
            {t.heroHi} <span className="text-[#915EFF]">{t.heroName}</span>
          </h1>
          <p className="mt-3 text-[#915EFF] font-semibold lg:text-[26px] sm:text-[22px] text-[18px]">
            {t.heroRole}
          </p>
          <p className={`${styles.heroSubText} mt-2 text-white-100 max-w-2xl`}>
            {t.heroSub}
          </p>
          <p className="mt-3 text-secondary text-[15px]">📍 {t.heroLocation}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="#projects" className="bg-[#915EFF] hover:bg-[#7c4dff] text-white font-bold py-3 px-6 rounded-xl">
              {t.ctaProjects}
            </a>
            <a href="#contact" className="border border-[#915EFF] text-white font-bold py-3 px-6 rounded-xl">
              {t.ctaContact}
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="text-secondary hover:text-white font-semibold py-3 px-2">
              LinkedIn ↗
            </a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="text-secondary hover:text-white font-semibold py-3 px-2">
              GitHub ↗
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-4">
            <a href={LINKS.cvProcurement} download className="border border-secondary/60 hover:border-[#915EFF] text-white font-semibold py-3 px-5 rounded-xl">
              ⬇ {t.cvProcurement}
            </a>
            <a href={LINKS.cvSoftware} download className="border border-secondary/60 hover:border-[#915EFF] text-white font-semibold py-3 px-5 rounded-xl">
              ⬇ {t.cvSoftware}
            </a>
          </div>
        </div>
      </div>
      {show3d && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Suspense fallback={null}>
            <ComputersCanvas />
          </Suspense>
        </div>
      )}
      <div className="absolute xs:bottom-10 bottom-10 w-full flex justify-center items-center z-10">
        <a href="#about" aria-label="about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
