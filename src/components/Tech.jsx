import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { technologies } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { useLang } from "../i18n";

// Orbiting skills selector: tools sit on a slowly rotating ring around the
// selected skill. Hover/focus or a manual pick pauses the orbit and the
// auto-advance; reduced-motion users get a static ring. A chip list beside
// it keeps every skill name visible and tappable without chasing the orbit.
const Tech = () => {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [held, setHeld] = useState(false); // hover/focus/manual hold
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
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || held || !inView) return undefined;
    const id = setInterval(
      () => setSelected((s) => (s + 1) % technologies.length),
      3000
    );
    return () => clearInterval(id);
  }, [reduce, held, inView]);

  const pick = (i) => {
    setSelected(i);
    setHeld(true);
  };
  const current = technologies[selected];
  const paused = reduce || held;

  return (
    <div ref={ref}>
      <p className={`${styles.sectionSubText} section-kicker text-center`}>{t.techSub}</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>{t.techHead}</h2>
      <p className="mt-3 text-secondary text-[15px] text-center">{t.techHint}</p>

      <div className="mt-12 grid lg:grid-cols-[1fr_340px] gap-10 items-center max-w-5xl mx-auto">
        <div
          className={`orbit relative overflow-hidden mx-auto w-[min(88vw,520px)] aspect-square ${paused ? "orbit-paused" : ""}`}
          onMouseEnter={() => setHeld(true)}
          onFocus={() => setHeld(true)}
        >
          <div className="absolute inset-0 rounded-full border border-[#38d6e8]/20" aria-hidden="true" />
          <div className="absolute inset-[13%] rounded-full border border-dashed border-[#e0b45c]/25" aria-hidden="true" />
          <div className="absolute inset-[26%] rounded-full border border-[#38d6e8]/15" aria-hidden="true" />

          {/* centre stage: the selected skill */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[46%] aspect-square rounded-full glass-pill flex flex-col items-center justify-center gap-2 p-4 text-center z-10">
            {current.icon ? (
              <img src={current.icon} alt="" loading="lazy" className="w-12 h-12 sm:w-16 sm:h-16 object-contain" />
            ) : (
              <span className="text-[#e0b45c] font-black text-[34px] leading-none">{current.name.split(" ")[0][0]}</span>
            )}
            <span className="text-white font-bold text-[15px] sm:text-[18px] leading-tight">{current.name}</span>
          </div>

          <div className="orbit-rotor absolute inset-0">
            {technologies.map((tech, i) => {
              const angle = (i / technologies.length) * Math.PI * 2 - Math.PI / 2;
              const left = 50 + Math.cos(angle) * 43;
              const top = 50 + Math.sin(angle) * 43;
              const isSel = i === selected;
              return (
                <button
                  key={tech.name}
                  type="button"
                  aria-label={tech.name}
                  aria-pressed={isSel}
                  onClick={() => pick(i)}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-shadow ${
                    isSel
                      ? "bg-[#e0b45c] shadow-[0_0_24px_rgba(224,180,92,0.55)]"
                      : "glass-pill hover:border-[#38d6e8]/60"
                  }`}
                >
                  <span className="orbit-counter flex items-center justify-center">
                    {tech.icon ? (
                      <img src={tech.icon} alt="" loading="lazy" className="w-6 h-6 sm:w-8 sm:h-8 object-contain pointer-events-none" />
                    ) : (
                      <span className={`font-black text-[15px] sm:text-[17px] ${isSel ? "text-[#04101f]" : "text-[#67e8f9]"}`}>
                        {tech.name.split(" ")[0][0]}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-pill rounded-3xl p-6">
          <h3 className="text-white font-bold text-[22px]">{current.name}</h3>
          <p className="mt-2 text-secondary text-[15px] leading-[24px] min-h-[48px]">{current.use[lang]}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {technologies.map((tech, i) => (
              <button
                key={tech.name}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={i === selected}
                className={`px-3 py-1.5 rounded-full text-[13px] font-medium border transition-colors ${
                  i === selected
                    ? "bg-[#38d6e8] text-[#04101f] border-[#38d6e8] font-bold"
                    : "text-secondary border-white/15 hover:text-white hover:border-[#e0b45c]/60"
                }`}
              >
                {tech.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, "skills", "#67e8f9");
