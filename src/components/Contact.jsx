import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { useLang, LINKS } from "../i18n";

const SITE_KEY = import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY;

const Contact = () => {
  const { t } = useLang();
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [captchaToken, setCaptchaToken] = useState(null);

  const validate = () => {
    if (!form.name || form.name.length < 2) return t.errName;
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return t.errEmail;
    if (!form.message || form.message.length < 10) return t.errMsg;
    if (SITE_KEY && !captchaToken) return t.errCaptcha;
    return null;
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return setFeedback({ type: "error", message: err });
    if (!SITE_KEY || !import.meta.env.VITE_APP_EMAILJS_SERVICE_ID) {
      window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent("Portfolio contact — " + form.name)}&body=${encodeURIComponent(form.message + "\n\n" + form.email)}`;
      return;
    }
    setLoading(true);
    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        { from_name: form.name, to_name: "Mohannad Fathelrahman", from_email: form.email, to_email: LINKS.email, message: form.message },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setLoading(false);
        setFeedback({ type: "success", message: t.sentOk });
        setForm({ name: "", email: "", message: "" });
        setCaptchaToken(null);
      })
      .catch((error) => {
        setLoading(false);
        console.error("EMAILJS ERROR:", error);
        setFeedback({ type: "error", message: t.sentErr });
      });
  };

  const inputCls = "bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium";

  return (
    <div className="xl:mt-12 flex xl:flex-row flex-col gap-10 overflow-hidden">
      <motion.div variants={slideIn("left", "tween", 0.2, 1)} className="flex-[0.75] bg-black-100 p-8 rounded-2xl">
        <p className={`${styles.sectionSubText} section-kicker`}>{t.contactSub}</p>
        <h3 className={styles.sectionHeadText}>{t.contactHead}</h3>
        {feedback.message && (
          <div className={`p-4 mt-6 rounded-lg flex justify-between items-start text-white ${feedback.type === "success" ? "bg-green-600" : "bg-red-600"}`}>
            <span>{feedback.message}</span>
            <button onClick={() => setFeedback({ type: "", message: "" })} className="ms-4 font-bold">✕</button>
          </div>
        )}
        <form ref={formRef} onSubmit={handleSubmit} className="mt-10 flex flex-col gap-8">
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">{t.formName}</span>
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder={t.formNamePh} className={inputCls} />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">{t.formEmail}</span>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder={t.formEmailPh} className={inputCls} />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">{t.formMsg}</span>
            <textarea rows={7} name="message" value={form.message} onChange={handleChange} placeholder={t.formMsgPh} className={inputCls} />
          </label>
          {SITE_KEY && <ReCAPTCHA sitekey={SITE_KEY} onChange={setCaptchaToken} className="mt-2" />}
          <button type="submit" className="bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary">
            {loading ? t.sending : t.send}
          </button>
        </form>
      </motion.div>
      <motion.div variants={slideIn("right", "tween", 0.2, 1)} className="xl:flex-1 bg-black-100 p-8 rounded-2xl flex flex-col gap-6 justify-center">
        <p className="text-secondary text-[17px]">{t.contactInfo}</p>
        <a href={`mailto:${LINKS.email}`} className="text-white text-[18px] font-semibold hover:text-[#e0b45c] break-all" dir="ltr">✉ {LINKS.email}</a>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="text-white text-[18px] font-semibold hover:text-[#e0b45c]">LinkedIn ↗</a>
        <a href={LINKS.github} target="_blank" rel="noreferrer" className="text-white text-[18px] font-semibold hover:text-[#e0b45c]">GitHub ↗</a>
        <div className="flex flex-wrap gap-4">
          <a href={LINKS.cvProcurement} download className="bg-[#e0b45c] hover:bg-[#c99a3f] text-[#04101f] font-bold py-3 px-5 rounded-xl">
            ⬇ {t.cvProcurement}
          </a>
          <a href={LINKS.cvSoftware} download className="border border-[#e0b45c] text-white font-bold py-3 px-5 rounded-xl">
            ⬇ {t.cvSoftware}
          </a>
        </div>
        <p className="text-secondary text-[16px]">📍 {t.location}: {t.heroLocation}</p>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact", "#38d6e8");
