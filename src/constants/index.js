import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  git,
  docker,
  royal,
  masar,
  medpash,
  pashmedical,
  voltforge,
  techwave,
  habib,
  kayanpcc,
  daftar,
} from "../assets";

export const navLinks = [
  { id: "about", key: "about" },
  { id: "work", key: "work" },
  { id: "projects", key: "projects" },
  { id: "contact", key: "contact" },
];

const services = [
  {
    title: { en: "Procurement & ERP / Odoo", ar: "المشتريات وERP / Odoo" },
    desc: {
      en: "Purchase cycles, supplier evaluation and Odoo purchase & inventory setup.",
      ar: "دورات الشراء وتقييم الموردين وإعداد وحدتي المشتريات والمخزون في Odoo.",
    },
    icon: creator,
  },
  {
    title: { en: "Quotation Automation", ar: "أتمتة مقارنة العروض" },
    desc: {
      en: "Weighted quotation-comparison tools with a documented, human-approved award decision.",
      ar: "أدوات مقارنة عروض موزونة بقرار ترسية موثّق واعتماد بشري.",
    },
    icon: backend,
  },
  {
    title: { en: "Web Apps — Laravel & React", ar: "تطبيقات ويب — Laravel وReact" },
    desc: {
      en: "Database-backed business applications, dashboards and company websites.",
      ar: "تطبيقات أعمال بقواعد بيانات ولوحات تحكم ومواقع شركات.",
    },
    icon: web,
  },
  {
    title: { en: "Databases, APIs & Data Cleanup", ar: "قواعد البيانات وواجهات API وتنظيف البيانات" },
    desc: {
      en: "SQL design, API integrations and supplier/item master-data cleanup for ERP.",
      ar: "تصميم SQL وتكامل API وتنظيف بيانات الموردين والأصناف لأنظمة ERP.",
    },
    icon: mobile,
  },
];

const technologies = [
  { name: "PHP / Laravel", use: { en: "My core backend: database-backed business apps, dashboards and APIs.", ar: "خلفيتي الأساسية: تطبيقات أعمال بقواعد بيانات ولوحات تحكم وواجهات API." } },
  { name: "Odoo ERP", use: { en: "Purchase & inventory workflows, master data and ERP operations.", ar: "سير عمل المشتريات والمخزون والبيانات الأساسية وتشغيل ERP." } },
  { name: "PostgreSQL", use: { en: "Relational design for procurement systems and reporting.", ar: "تصميم قواعد بيانات لأنظمة المشتريات والتقارير." } },
  { name: "MySQL", use: { en: "The database behind most of my Laravel applications.", ar: "قاعدة البيانات خلف معظم تطبيقات Laravel التي بنيتها." } },
  { name: "JavaScript", icon: javascript, use: { en: "Interactive interfaces and browser-side application logic.", ar: "واجهات تفاعلية ومنطق التطبيقات في المتصفح." } },
  { name: "TypeScript", icon: typescript, use: { en: "Typed front ends and Next.js procurement tooling.", ar: "واجهات مكتوبة الأنواع وأدوات مشتريات بـNext.js." } },
  { name: "React JS", icon: reactjs, use: { en: "Component-based UIs — including this portfolio.", ar: "واجهات بالمكونات — ومنها هذا البورتفوليو." } },
  { name: "Tailwind CSS", icon: tailwind, use: { en: "Fast, consistent styling with RTL support.", ar: "تنسيق سريع ومتسق مع دعم العربية RTL." } },
  { name: "Node JS", icon: nodejs, use: { en: "Tooling, build pipelines and diploma-project back ends.", ar: "أدوات وخطوط بناء وخلفيات مشاريع الدبلوم." } },
  { name: "HTML 5", icon: html, use: { en: "Semantic, accessible page structure.", ar: "بنية صفحات دلالية وسهلة الوصول." } },
  { name: "CSS 3", icon: css, use: { en: "Layout, animation and responsive design.", ar: "التخطيط والحركة والتصميم المتجاوب." } },
  { name: "Git", icon: git, use: { en: "Version control and GitHub-based deployment.", ar: "إدارة الإصدارات والنشر عبر GitHub." } },
  { name: "Docker", icon: docker, use: { en: "Containerised local environments and deployment basics.", ar: "بيئات محلية بالحاويات وأساسيات النشر." } },
  { name: "Excel / MS Office", use: { en: "Weighted quotation comparison, trackers and procurement reports.", ar: "مقارنة العروض الموزونة والمتابعات وتقارير المشتريات." } },
];

const experiences = [
  {
    title: {
      en: "Purchase Manager & ERP Operations Developer",
      ar: "مدير مشتريات ومطوّر عمليات ERP",
    },
    company: {
      en: "Masar Almotahidoon Contracting Company — Riyadh",
      ar: "شركة مسار المتحدون للمقاولات — الرياض",
    },
    icon: masar,
    iconBg: "#E6DEDD",
    date: { en: "September 2024 – September 2026", ar: "سبتمبر 2024 – سبتمبر 2026" },
    points: {
      en: [
        "Ran end-to-end procurement for contracting and fire-fighting / fire-alarm projects: purchase requests, RFQs, weighted quotation comparison, negotiation, purchase orders and delivery follow-up.",
        "Built a Riyadh supplier network across fire-alarm, fire-extinguishing and safety materials, and documented award decisions for audit.",
        "Operated and improved ERP procurement workflows, item/supplier master data and management reports.",
      ],
      ar: [
        "أدرت المشتريات من البداية إلى النهاية لمشاريع المقاولات وأنظمة مكافحة الحريق والإنذار: طلبات الشراء وطلبات العروض والمقارنة الموزونة والتفاوض وأوامر الشراء ومتابعة التسليم.",
        "بنيت شبكة موردين في الرياض لمواد إنذار ومكافحة الحريق والسلامة، ووثّقت قرارات الترسية للمراجعة.",
        "شغّلت وطوّرت سير عمل المشتريات في ERP وبيانات الأصناف والموردين وتقارير الإدارة.",
      ],
    },
  },
  {
    title: { en: "Freelance Software Developer", ar: "مطوّر برمجيات حر" },
    company: { en: "Freelance / project-based", ar: "عمل حر / مشاريع" },
    icon: web,
    iconBg: "#383E56",
    date: { en: "2019 – Present", ar: "2019 – الآن" },
    points: {
      en: [
        "Delivered 15+ database-backed web applications, mainly PHP/Laravel with MySQL, including MedPash, a medical-training platform.",
        "Built responsive company websites and e-commerce front ends with React, HTML/CSS and Tailwind.",
        "Designed REST APIs, admin dashboards and role-based access for small-business clients.",
      ],
      ar: [
        "سلّمت أكثر من 15 تطبيق ويب بقواعد بيانات، أساسًا PHP/Laravel مع MySQL، منها MedPash منصة التدريب الطبي.",
        "بنيت مواقع شركات وواجهات متاجر متجاوبة بـReact وHTML/CSS وTailwind.",
        "صممت واجهات REST API ولوحات تحكم وصلاحيات حسب الدور لعملاء شركات صغيرة.",
      ],
    },
  },
  {
    title: { en: "Teaching Assistant", ar: "مساعد تدريس" },
    company: {
      en: "Royal College of Science and Technology",
      ar: "كلية رويال للعلوم والتكنولوجيا",
    },
    icon: royal,
    iconBg: "#383E56",
    date: { en: "2022 – 2023", ar: "2022 – 2023" },
    points: {
      en: [
        "Assisted professors in computer-science laboratory sessions and practical exercises.",
        "Set up lab equipment and software, graded assignments and supported students during labs.",
      ],
      ar: [
        "ساعدت الأساتذة في جلسات معامل علوم الحاسب والتمارين العملية.",
        "جهزت معدات وبرمجيات المعمل وصححت الواجبات ودعمت الطلاب أثناء الجلسات.",
      ],
    },
  },
];

const projects = [
  {
    name: { en: "Daftar Altawreed — Procurement SaaS (Case Study)", ar: "دفتر التوريد — نظام مشتريات (دراسة حالة)" },
    description: {
      en: "Arabic-first procurement system for small and medium companies and contractors who don't need a full ERP: purchase requests, weighted quotation comparison with mandatory human approval before award, purchase orders, deliveries, payables, optional inventory and role-based notifications. Built with Next.js, TypeScript and PostgreSQL; validated with real procurement managers before launch.",
      ar: "نظام مشتريات عربي أولًا للشركات الصغيرة والمتوسطة والمقاولين الذين لا يحتاجون ERP كاملًا: طلبات شراء ومقارنة عروض موزونة باعتماد بشري إلزامي قبل الترسية وأوامر شراء وتسليمات ومستحقات ومخزون اختياري وإشعارات حسب الدور. مبني بـNext.js وTypeScript وPostgreSQL، ويُتحقق من الطلب مع مديري مشتريات حقيقيين قبل الإطلاق.",
    },
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Procurement"],
    image: daftar,
    source_code_link: null,
  },
  {
    name: { en: "MedPash", ar: "MedPash" },
    description: {
      en: "Web platform giving medical professionals easy access to courses and resources for certification.",
      ar: "منصة ويب تمنح الممارسين الصحيين وصولًا سهلًا إلى الدورات والموارد للحصول على الشهادات.",
    },
    tags: ["Laravel", "MySQL", "Tailwind"],
    image: medpash,
    source_code_link: "https://medpash.pashmedinnov.com/",
  },
  {
    name: { en: "PashMed", ar: "PashMed" },
    description: {
      en: "Corporate website for PashMed medical solutions company.",
      ar: "موقع شركة PashMed للحلول الطبية.",
    },
    tags: ["HTML5", "Bootstrap", "CSS"],
    image: pashmedical,
    source_code_link: "https://pashmedinnov.com/",
  },
  {
    name: { en: "VoltForge", ar: "VoltForge" },
    description: {
      en: "E-commerce web app to browse, search and buy a variety of electronic products online.",
      ar: "تطبيق متجر إلكتروني لتصفح وبحث وشراء منتجات إلكترونية متنوعة عبر الإنترنت.",
    },
    tags: ["React", "Browser Storage", "CSS"],
    image: voltforge,
    source_code_link: "https://mohannedf16.github.io/VoltForge-Website/",
  },
  {
    name: { en: "TechWave", ar: "TechWave" },
    description: {
      en: "Responsive tech-blog website for a company providing web development and IT services.",
      ar: "موقع مدونة تقنية متجاوب لشركة تقدم خدمات تطوير الويب وتقنية المعلومات.",
    },
    tags: ["HTML", "CSS"],
    image: techwave,
    source_code_link: "https://mohannedf16.github.io/SEF-Project-1/",
  },
  {
    name: { en: "Alhabieb Website", ar: "موقع الحبيب" },
    description: {
      en: "Website presenting Alhabieb fire-safety company and its services.",
      ar: "موقع يعرض شركة الحبيب لأنظمة السلامة من الحريق وخدماتها.",
    },
    tags: ["HTML", "CSS"],
    image: habib,
    source_code_link: "https://mohannedf16.github.io/Alhabieb-Website/",
  },
  {
    name: { en: "KayanPCC Website", ar: "موقع KayanPCC" },
    description: {
      en: "Corporate website for Kayan PCC company.",
      ar: "موقع شركة Kayan PCC.",
    },
    tags: ["HTML", "Bootstrap", "CSS"],
    image: kayanpcc,
    source_code_link: "https://github.com/MohannedF16/KayanPCC/",
  },
];

export { services, technologies, experiences, projects };
