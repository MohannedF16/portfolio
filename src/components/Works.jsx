import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { useLang } from "../i18n";
import TiltCard from "./TiltCard";

const tagColors = ["blue-text-gradient", "green-text-gradient", "gold-text-gradient", "orange-text-gradient"];

const ProjectCard = ({ index, name, description, tags, image, source_code_link, lang, t }) => (
  <TiltCard variants={fadeIn("up", "spring", index * 0.12, 0.6)} className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full border border-white/5">
    <div className="relative w-full h-[230px]">
      <img src={image} alt={name[lang]} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-2xl" />
      {source_code_link ? (
        <a href={source_code_link} target="_blank" rel="noreferrer" aria-label={`${t.viewProject}: ${name[lang]}`} className="absolute top-3 end-3 black-gradient w-10 h-10 rounded-full flex justify-center items-center">
          <img src={github} alt="" loading="lazy" className="w-1/2 h-1/2 object-contain" />
        </a>
      ) : (
        <span className="absolute top-3 end-3 bg-[#e0b45c] text-[#04101f] text-[12px] font-bold px-3 py-1 rounded-full">{t.caseStudy}</span>
      )}
    </div>
    <div className="mt-5">
      <h3 className="text-white font-bold text-[22px]">{name[lang]}</h3>
      <p className="mt-2 text-secondary text-[14px] leading-[22px]">{description[lang]}</p>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag, i) => (
        <p key={tag} className={`text-[14px] ${tagColors[i % tagColors.length]}`}>#{tag}</p>
      ))}
    </div>
  </TiltCard>
);

const Works = () => {
  const { lang, t } = useLang();
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{t.worksSub}</p>
        <h2 className={styles.sectionHeadText}>{t.worksHead}</h2>
      </motion.div>
      <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]">
        {t.worksBody}
      </motion.p>
      <div className="mt-16 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={project.name.en} index={index} lang={lang} t={t} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
