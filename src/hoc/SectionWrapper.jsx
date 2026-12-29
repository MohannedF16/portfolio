import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

// Reveal fail-safe: the old `whileInView` + `viewport={{ amount: 0.25 }}`
// never fired for sections taller than ~4x the viewport (Works on mobile:
// 7 stacked cards ≈ 3500px vs a ~700px viewport, so at most ~20% is ever
// visible) and every child stayed at opacity 0 forever — a blank dark
// section. Now any of these paths flips the section to "show":
//   1. IntersectionObserver with threshold 0 (any pixel visible),
//   2. scroll/resize listener checking the rect (anchor jumps, restored
//      scroll position after reload),
//   3. timed re-checks after mount (lazy chunk mounting late, slow phones).
// If IntersectionObserver is unavailable, content shows immediately.
// Animation is preserved; it just can no longer leave content invisible.
// accent: a subtle tint from the navy/gold/cyan identity only — it colours
// the section kicker and a faint background glow, never a new dominant hue.
const StarWrapper = (Component, idName, accent = "#38d6e8") =>
  function HOC() {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
      if (shown) return undefined;
      const el = ref.current;
      if (!el || typeof IntersectionObserver === "undefined") {
        setShown(true);
        return undefined;
      }
      const checkRect = () => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) setShown(true);
      };
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) setShown(true);
        },
        { threshold: 0, rootMargin: "0px 0px -8% 0px" }
      );
      io.observe(el);
      checkRect();
      const timers = [300, 1000, 2500].map((ms) => setTimeout(checkRect, ms));
      window.addEventListener("scroll", checkRect, { passive: true });
      window.addEventListener("resize", checkRect);
      return () => {
        io.disconnect();
        timers.forEach(clearTimeout);
        window.removeEventListener("scroll", checkRect);
        window.removeEventListener("resize", checkRect);
      };
    }, [shown]);

    return (
      <motion.section
        ref={ref}
        variants={staggerContainer()}
        initial='hidden'
        animate={shown ? "show" : "hidden"}
        style={{ "--section-accent": accent }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0 section-accent`}
      >
        <span className='hash-span' id={idName}>
          &nbsp;
        </span>

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;
