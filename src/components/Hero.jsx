import React, { Suspense, lazy, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { styles } from "../styles";
import { useLang, LINKS } from "../i18n";

const ComputersCanvas = lazy(() => import("./canvas/Computers"));

const Hero = () => {
  const { t } = useLang();
  const [show3d, setShow3d] = useState(false);
  const reduce = useReducedMotion();
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 90, damping: 16 } },
  };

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
      <div className="animated-bg" aria-hidden="true" />
      <div className={`absolute inset-0 top-[110px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-10 pointer-events-none`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#e0b45c]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <motion.div className="pointer-events-auto" variants={container} initial="hidden" animate="show">
          <motion.h1 variants={item} className={`${styles.heroHeadText} text-white`}>
            {t.heroHi} <span className="text-[#e0b45c]">{t.heroName}</span>
          </motion.h1>
          <motion.p variants={item} className="mt-3 text-[#67e8f9] font-semibold lg:text-[26px] sm:text-[22px] text-[18px]">
            {t.heroRole}
          </motion.p>
          <motion.p variants={item} className={`${styles.heroSubText} mt-2 text-white-100 max-w-2xl`}>
            {t.heroSub}
          </motion.p>
          <motion.p variants={item} className="mt-3 text-secondary text-[15px]">📍 {t.heroLocation}</motion.p>
          <motion.div variants={item} className="mt-6 flex flex-wrap gap-4">
            <a href="#projects" className="bg-[#e0b45c] hover:bg-[#c99a3f] text-[#04101f] font-bold py-3 px-6 rounded-xl">
              {t.ctaProjects}
            </a>
            <a href="#contact" className="border border-[#e0b45c] text-white font-bold py-3 px-6 rounded-xl">
              {t.ctaContact}
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="text-secondary hover:text-white font-semibold py-3 px-2">
              LinkedIn ↗
            </a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="text-secondary hover:text-white font-semibold py-3 px-2">
              GitHub ↗
            </a>
          </motion.div>
          <motion.div variants={item} className="mt-4 flex flex-wrap gap-4">
            <a href={LINKS.cvProcurement} download className="border border-secondary/60 hover:border-[#e0b45c] text-white font-semibold py-3 px-5 rounded-xl">
              ⬇ {t.cvProcurement}
            </a>
            <a href={LINKS.cvSoftware} download className="border border-secondary/60 hover:border-[#e0b45c] text-white font-semibold py-3 px-5 rounded-xl">
              ⬇ {t.cvSoftware}
            </a>
          </motion.div>
        </motion.div>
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
              animate={reduce ? { y: 0 } : { y: [0, 24, 0] }}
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
