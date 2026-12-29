import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { useLang } from "../i18n";
import TiltCard from "./TiltCard";
import Stats from "./Stats";

const ServiceCard = ({ index, title, desc, icon, lang }) => (
  <TiltCard variants={fadeIn("up", "spring", index * 0.15, 0.6)} className="xs:w-[250px] w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card">
    <div className="bg-tertiary rounded-[20px] py-6 px-6 min-h-[280px] flex justify-evenly items-center flex-col gap-3">
      <img src={icon} alt="" loading="lazy" className="w-16 h-16 object-contain" />
      <h3 className="text-white text-[19px] font-bold text-center">{title[lang]}</h3>
      <p className="text-secondary text-[14px] text-center leading-[22px]">{desc[lang]}</p>
    </div>
  </TiltCard>
);

const About = () => {
  const { lang, t } = useLang();
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} section-kicker`}>{t.aboutSub}</p>
        <h2 className={styles.sectionHeadText}>{t.aboutHead}</h2>
      </motion.div>
      <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]">
        {t.aboutBody}
      </motion.p>
      <Stats />
      <div className="mt-16 flex flex-wrap gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.title.en} index={index} lang={lang} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about", "#38d6e8");
