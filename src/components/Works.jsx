import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { useLang } from "../i18n";

const tagColors = ["blue-text-gradient", "green-text-gradient", "gold-text-gradient", "orange-text-gradient"];
const STORY_MS = 6500;

// Story-style project viewer: segmented progress bars auto-advance through
// the projects (pausable), with a thumbnail dock below for direct picks.
// Every project name stays visible in the dock; the featured panel swaps
// sides per project. Reduced motion disables auto-advance entirely.
const Works = () => {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || paused || !inView) return undefined;
    const step = 100 / (STORY_MS / 100);
    const id = setInterval(() => {
      setProgress((p) => {
        if (p + step >= 100) {
          setIndex((i) => (i + 1) % projects.length);
          return 0;
        }
        return p + step;
      });
    }, 100);
    return () => clearInterval(id);
  }, [reduce, paused, inView]);

  const go = (i) => {
    setIndex(((i % projects.length) + projects.length) % projects.length);
    setProgress(0);
  };

  const project = projects[index];
  const flip = index % 2 === 1;

  return (
    <div ref={ref}>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} section-kicker`}>{t.worksSub}</p>
        <h2 className={styles.sectionHeadText}>{t.worksHead}</h2>
      </motion.div>
      <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]">
        {t.worksBody}
      </motion.p>

      {/* progress segments */}
      <div className="mt-12 flex items-center gap-2" role="tablist" aria-label={t.worksHead}>
        {projects.map((p, i) => (
          <button
            key={p.name.en}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={p.name[lang]}
            onClick={() => go(i)}
            className="flex-1 h-6 flex items-center group"
          >
            <span className="relative block w-full h-[4px] rounded-full bg-white/15 overflow-hidden">
              <span
                className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-[#38d6e8] to-[#e0b45c]"
                style={{
                  width: i < index ? "100%" : i === index ? `${reduce ? 100 : progress}%` : "0%",
                }}
              />
            </span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? t.storyPlay : t.storyPause}
          className="glass-pill shrink-0 w-10 h-10 rounded-full text-white text-[13px] font-bold ms-2"
        >
          {paused ? "▶" : "❚❚"}
        </button>
      </div>

      {/* featured project */}
      <motion.article
        key={project.name.en}
        initial={{ opacity: 0.35, x: reduce ? 0 : 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mt-4 bg-tertiary/90 border border-white/10 rounded-3xl overflow-hidden grid lg:grid-cols-2"
      >
        <div className={`relative h-[240px] sm:h-[320px] lg:h-auto lg:min-h-[420px] ${flip ? "lg:order-2" : ""}`}>
          <img
            src={project.image}
            alt={project.name[lang]}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04101f]/70 via-transparent to-transparent" aria-hidden="true" />
          {project.source_code_link ? (
            <a
              href={project.source_code_link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.viewProject}: ${project.name[lang]}`}
              className="absolute top-4 end-4 black-gradient w-11 h-11 rounded-full flex justify-center items-center border border-white/20"
            >
              <img src={github} alt="" loading="lazy" className="w-1/2 h-1/2 object-contain" />
            </a>
          ) : (
            <span className="absolute top-4 end-4 bg-[#e0b45c] text-[#04101f] text-[12px] font-bold px-3 py-1 rounded-full">
              {t.caseStudy}
            </span>
          )}
        </div>

        <div className={`p-6 sm:p-10 flex flex-col ${flip ? "lg:order-1" : ""}`}>
          <p dir="ltr" className="text-[#67e8f9] font-bold text-[14px] tracking-widest">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
          <h3 className="mt-3 text-white font-black text-[26px] sm:text-[34px] leading-tight">{project.name[lang]}</h3>
          <p className="mt-4 text-secondary text-[16px] leading-[27px]">{project.description[lang]}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span key={tag} className={`text-[14px] font-medium ${tagColors[i % tagColors.length]}`}>
                #{tag}
              </span>
            ))}
          </div>
          <div className="mt-auto pt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={t.storyPrev}
              className="glass-pill w-11 h-11 rounded-full text-white text-[18px] font-bold"
            >
              {lang === "ar" ? "→" : "←"}
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={t.storyNext}
              className="glass-pill w-11 h-11 rounded-full text-white text-[18px] font-bold"
            >
              {lang === "ar" ? "←" : "→"}
            </button>
            {project.source_code_link && (
              <a
                href={project.source_code_link}
                target="_blank"
                rel="noreferrer"
                className="ms-auto bg-[#e0b45c] hover:bg-[#c99a3f] text-[#04101f] font-bold py-2.5 px-5 rounded-full text-[14px]"
              >
                {t.viewProject} ↗
              </a>
            )}
          </div>
        </div>
      </motion.article>

      {/* thumbnail dock */}
      <div className="mt-5 flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
        {projects.map((p, i) => (
          <button
            key={p.name.en}
            type="button"
            onClick={() => go(i)}
            aria-pressed={i === index}
            className={`shrink-0 w-[132px] text-start rounded-2xl overflow-hidden border-2 transition-colors ${
              i === index ? "border-[#e0b45c]" : "border-white/10 hover:border-[#38d6e8]/50"
            } bg-tertiary`}
          >
            <img src={p.image} alt="" loading="lazy" decoding="async" className="w-full h-[68px] object-cover" />
            <span className={`block px-2.5 py-2 text-[11px] font-semibold leading-[14px] h-[42px] overflow-hidden ${i === index ? "text-white" : "text-secondary"}`}>
              {p.name[lang]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Works, "projects", "#f0d08a");
