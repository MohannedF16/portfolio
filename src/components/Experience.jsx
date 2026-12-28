import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { useLang } from "../i18n";

const Experience = () => {
  const { lang, t } = useLang();
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>{t.expSub}</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>{t.expHead}</h2>
      </motion.div>
      <div className="mt-16 max-w-4xl mx-auto border-s-2 border-[#915EFF]/40 ps-6 sm:ps-10 space-y-12">
        {experiences.map((exp) => (
          <div key={exp.title.en} className="relative">
            <span className="absolute -start-[37px] sm:-start-[53px] top-1 w-6 h-6 rounded-full bg-[#915EFF] border-4 border-primary" />
            <div className="bg-tertiary rounded-2xl p-6">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: exp.iconBg }}>
                  <img src={exp.icon} alt="" loading="lazy" className="w-[70%] h-[70%] object-contain" />
                </span>
                <div>
                  <h3 className="text-white text-[22px] font-bold">{exp.title[lang]}</h3>
                  <p className="text-secondary text-[15px] font-semibold">{exp.company[lang]}</p>
                  <p className="text-[#915EFF] text-[14px] font-medium">{exp.date[lang]}</p>
                </div>
              </div>
              <ul className="mt-4 list-disc ms-5 space-y-2">
                {exp.points[lang].map((point, i) => (
                  <li key={i} className="text-white-100 text-[14px] leading-[22px]">{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
