import React, { Suspense, lazy, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { styles } from "../styles";
import { useLang, LINKS } from "../i18n";

const ComputersCanvas = lazy(() => import("./canvas/Computers"));


// Live Riyadh clock (Asia/Riyadh), updates every second.
const RiyadhClock = ({ label }) => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Riyadh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(now);
  return (
    <div className="glass-pill absolute bottom-6 end-4 sm:end-8 z-10 rounded-full px-4 py-2 flex items-center gap-2 text-[12px] sm:text-[13px]">
      <span className="w-2 h-2 rounded-full bg-[#38d6e8]" aria-hidden="true" />
      <span className="text-secondary font-medium">{label}</span>
      <span dir="ltr" className="text-white font-semibold tabular-nums">{time}</span>
    </div>
  );
};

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
    <section className="relative w-full min-h-[980px] md:min-h-screen mx-auto overflow-hidden">
      <div className="animated-bg" aria-hidden="true" />
      <div className="hero-arc" aria-hidden="true" />
      <div className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-10 pointer-events-none`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#e0b45c]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <motion.div className="pointer-events-auto" variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="text-[#67e8f9] font-semibold tracking-wide text-[16px] sm:text-[18px]">
            {t.heroHi}
          </motion.p>
          <motion.h1 variants={item} className="font-black leading-[0.98] tracking-tight text-[clamp(2.9rem,9vw,7.25rem)]">
            <span className="block text-white">{t.heroName}</span>
            <span className="block hero-surname">{t.heroSurname}</span>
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
      <RiyadhClock label={t.clockCity} />
      <div className="absolute xs:bottom-10 bottom-10 w-full hidden lg:flex justify-center items-center z-10 pointer-events-none">
        <a href="#about" aria-label="about" className="pointer-events-auto">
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
