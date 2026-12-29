import React, { createContext, useContext, useEffect, useState } from "react";

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/mohanned-fathelrhman-9247b7240/",
  github: "https://github.com/MohannedF16",
  email: "mohanned.fathy1998@gmail.com",
  cvProcurement: `${import.meta.env.BASE_URL}Mohanned-Fathelrhman-Procurement-CV.pdf`,
  cvSoftware: `${import.meta.env.BASE_URL}Mohanned-Fathelrhman-Software-CV.pdf`,
};

const dict = {
  en: {
    title: "Mohannad Fathelrahman | Software Engineer, Procurement & ERP Specialist",
    brandRole: "Software · Procurement · ERP",
    nav: { about: "About", work: "Experience", projects: "Projects", contact: "Contact" },
    heroHi: "Hi, I'm",
    heroName: "Mohannad",
    heroSurname: "Fathelrahman",
    clockCity: "Riyadh",
    heroRole: "Software Engineer · Procurement Engineer · ERP Specialist",
    heroSub:
      "I practise procurement myself — two years in Saudi contracting and fire-systems, running quotation comparison, negotiation and purchase orders in ERP — and I build the software for it: Laravel and React applications, Odoo workflows and quotation-comparison automation.",
    heroLocation: "Riyadh, Saudi Arabia",
    ctaProjects: "View projects",
    ctaContact: "Get in touch",
    cvProcurement: "Download Procurement CV",
    cvSoftware: "Download Software CV",
    aboutSub: "Introduction",
    aboutHead: "Overview.",
    aboutBody:
      "I'm a software engineer (B.Sc., Sudan University of Science and Technology, 2022) with freelance and project-based development experience since 2019, and a procurement engineer with two years in Saudi contracting and fire-fighting / fire-alarm systems. As Purchase Manager and ERP Operations Developer, I ran the full procurement cycle — purchase requests, quotation comparison, negotiation, purchase orders and delivery follow-up — inside ERP systems. That dual background is my edge: I understand the business process first, then I build the software that serves it.",
    statYears: "Years in procurement & ERP",
    statApps: "Web applications built",
    statLangs: "Languages — Arabic & English",
    statCvs: "CVs — procurement & software",
    expSub: "What I have done so far",
    expHead: "Work Experience.",
    techHead: "Tools & Technologies",
    techSub: "What I reach for",
    techHint: "Tap a tool on the orbit — or pick from the list.",
    worksSub: "My work",
    worksHead: "Projects.",
    worksBody:
      "Selected projects across procurement systems, ERP and web applications. Each one solves a real operational problem — comparing supplier quotations, managing medical training, or giving a company a credible online presence.",
    caseStudy: "Case study",
    storyPause: "Pause",
    storyPlay: "Play",
    storyPrev: "Previous project",
    storyNext: "Next project",
    viewProject: "View project",
    contactSub: "Get in touch",
    contactHead: "Contact.",
    contactInfo: "Prefer email or LinkedIn? Reach me directly:",
    location: "Location",
    formName: "Your Name",
    formNamePh: "What's your name?",
    formEmail: "Your Email",
    formEmailPh: "What's your email address?",
    formMsg: "Your Message",
    formMsgPh: "What do you want to say?",
    send: "Send",
    sending: "Sending...",
    errName: "Please enter your full name.",
    errEmail: "Please enter a valid email address.",
    errMsg: "Your message must be at least 10 characters.",
    errCaptcha: "Please verify that you are not a robot.",
    sentOk: "Your message has been sent successfully! I will get back to you soon.",
    sentErr: "Something went wrong while sending your message. Please try again later.",
    footer: "Mohannad Fathelrahman — Software Engineer, Procurement Engineer & ERP Specialist, Riyadh.",
    backTop: "Back to the start",
    langBtn: "العربية",
    menuAlt: "menu",
  },
  ar: {
    title: "مهند فتح الرحمن | مهندس برمجيات ومشتريات ومتخصص أنظمة ERP",
    brandRole: "برمجيات · مشتريات · ERP",
    nav: { about: "نبذة", work: "الخبرة", projects: "المشاريع", contact: "تواصل" },
    heroHi: "مرحبًا، أنا",
    heroName: "مهند",
    heroSurname: "فتح الرحمن",
    clockCity: "الرياض",
    heroRole: "مهندس برمجيات · مهندس مشتريات · متخصص أنظمة ERP",
    heroSub:
      "أمارس المشتريات بنفسي — سنتان في المقاولات السعودية وأنظمة الحريق، أدير مقارنة العروض والتفاوض وأوامر الشراء داخل ERP — وأبني البرمجيات التي تخدمها: تطبيقات Laravel وReact وسير عمل Odoo وأتمتة مقارنة عروض الأسعار.",
    heroLocation: "الرياض، السعودية",
    ctaProjects: "عرض المشاريع",
    ctaContact: "تواصل معي",
    cvProcurement: "تحميل سيرة المشتريات",
    cvSoftware: "تحميل سيرة البرمجيات",
    aboutSub: "مقدمة",
    aboutHead: "نظرة عامة.",
    aboutBody:
      "أنا مهندس برمجيات (بكالوريوس، جامعة السودان للعلوم والتكنولوجيا، 2022) بخبرة تطوير حر ومشاريع منذ 2019، ومهندس مشتريات بخبرة سنتين في المقاولات السعودية وأنظمة مكافحة الحريق والإنذار. عملت مدير مشتريات ومطوّر عمليات ERP، وأدرت دورة المشتريات كاملة — طلبات الشراء ومقارنة العروض والتفاوض وأوامر الشراء ومتابعة التسليم — داخل أنظمة ERP. هذه الخلفية المزدوجة هي ميزتي: أفهم عملية العمل أولًا، ثم أبني البرمجيات التي تخدمها.",
    statYears: "سنوات في المشتريات وERP",
    statApps: "تطبيق ويب تم بناؤه",
    statLangs: "لغتان — العربية والإنجليزية",
    statCvs: "سيرتان — مشتريات وبرمجيات",
    expSub: "ما أنجزته حتى الآن",
    expHead: "الخبرة العملية.",
    techHead: "الأدوات والتقنيات",
    techSub: "ما أعتمد عليه",
    techHint: "اضغط أداة على المدار — أو اختر من القائمة.",
    worksSub: "أعمالي",
    worksHead: "المشاريع.",
    worksBody:
      "مشاريع مختارة في أنظمة المشتريات وERP وتطبيقات الويب. كل مشروع يحل مشكلة تشغيلية حقيقية — مقارنة عروض الموردين، أو إدارة تدريب طبي، أو منح شركة حضورًا موثوقًا على الإنترنت.",
    caseStudy: "دراسة حالة",
    storyPause: "إيقاف مؤقت",
    storyPlay: "تشغيل",
    storyPrev: "المشروع السابق",
    storyNext: "المشروع التالي",
    viewProject: "عرض المشروع",
    contactSub: "تواصل",
    contactHead: "اتصل بي.",
    contactInfo: "تفضّل البريد أو LinkedIn؟ تواصل معي مباشرة:",
    location: "الموقع",
    formName: "الاسم",
    formNamePh: "ما اسمك؟",
    formEmail: "البريد الإلكتروني",
    formEmailPh: "ما بريدك الإلكتروني؟",
    formMsg: "رسالتك",
    formMsgPh: "ماذا تريد أن تقول؟",
    send: "إرسال",
    sending: "جارٍ الإرسال...",
    errName: "يرجى إدخال الاسم الكامل.",
    errEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    errMsg: "يجب ألا تقل الرسالة عن 10 أحرف.",
    errCaptcha: "يرجى التحقق من أنك لست روبوتًا.",
    sentOk: "أُرسلت رسالتك بنجاح! سأرد عليك قريبًا.",
    sentErr: "حدث خطأ أثناء الإرسال. حاول مرة أخرى لاحقًا.",
    footer: "مهند فتح الرحمن — مهندس برمجيات ومشتريات ومتخصص أنظمة ERP، الرياض.",
    backTop: "العودة إلى البداية",
    langBtn: "English",
    menuAlt: "القائمة",
  },
};

const LangContext = createContext({ lang: "en", t: dict.en, toggle: () => {} });

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q === "ar" || q === "en") return q;
      return localStorage.getItem("portfolio-lang") || "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict[lang].title;
    try {
      localStorage.setItem("portfolio-lang", lang);
    } catch {}
  }, [lang]);

  const toggle = () => setLang((l) => (l === "en" ? "ar" : "en"));
  return (
    <LangContext.Provider value={{ lang, t: dict[lang], toggle }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
