import React, { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useReducedMotion, useTransform } from "framer-motion";
import { useLang } from "../i18n";
import { fadeIn } from "../utils/motion";

const Counter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? value : 0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18 });
  const text = useTransform(spring, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  return (
    <span ref={ref} dir="ltr" className="text-[42px] sm:text-[52px] font-black leading-none gold-text-gradient">
      <motion.span>{text}</motion.span>
    </span>
  );
};

const Stats = () => {
  const { t } = useLang();
  const stats = [
    { value: 2, suffix: "", label: t.statYears },
    { value: 15, suffix: "+", label: t.statApps },
    { value: 2, suffix: "", label: t.statLangs },
    { value: 2, suffix: "", label: t.statCvs },
  ];
  return (
    <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          variants={fadeIn("up", "spring", i * 0.12, 0.6)}
          className="glow-card bg-tertiary/80 border border-white/10 rounded-2xl px-5 py-6 text-center"
        >
          <Counter value={s.value} suffix={s.suffix} />
          <p className="mt-2 text-secondary text-[14px] font-medium leading-[20px]">{s.label}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default Stats;
