import React from "react";
import { technologies } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { useLang } from "../i18n";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const Tech = () => {
  const { t } = useLang();
  return (
    <>
      <h2 className={`${styles.sectionHeadText} text-center mb-12`}>{t.techHead}</h2>
      <div className="flex flex-row flex-wrap justify-center gap-5">
        {technologies.map((tech, i) => (
          <motion.div key={tech.name} variants={fadeIn("up", "spring", i * 0.06, 0.5)} whileHover={{ y: -6, scale: 1.05 }} className="glow-card bg-tertiary rounded-2xl w-28 h-28 flex flex-col items-center justify-center gap-2 p-2 border border-white/5">
            {tech.icon ? (
              <img src={tech.icon} alt={tech.name} loading="lazy" className="w-12 h-12 object-contain" />
            ) : (
              <span className="text-[#67e8f9] font-black text-[20px]">{tech.name.split(" ")[0][0]}</span>
            )}
            <span className="text-white text-[13px] font-medium text-center">{tech.name}</span>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "");
