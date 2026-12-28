import React from "react";
import { technologies } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { useLang } from "../i18n";

const Tech = () => {
  const { t } = useLang();
  return (
    <>
      <h2 className={`${styles.sectionHeadText} text-center mb-12`}>{t.techHead}</h2>
      <div className="flex flex-row flex-wrap justify-center gap-5">
        {technologies.map((tech) => (
          <div key={tech.name} className="bg-tertiary rounded-2xl w-28 h-28 flex flex-col items-center justify-center gap-2 p-2 hover:scale-105 transition-transform">
            {tech.icon ? (
              <img src={tech.icon} alt={tech.name} loading="lazy" className="w-12 h-12 object-contain" />
            ) : (
              <span className="text-[#915EFF] font-black text-[20px]">{tech.name.split(" ")[0][0]}</span>
            )}
            <span className="text-white text-[13px] font-medium text-center">{tech.name}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "");
