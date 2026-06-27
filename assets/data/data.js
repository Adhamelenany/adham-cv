/* ============================================
   DATA.JS — ملف البيانات الوحيد
   عدّل القيم هنا فقط، وسيظهر تلقائياً في الموقع
   ============================================ */

const CV_DATA = {

  /* ============================================
     1) الملف الشخصي الأساسي
     ============================================ */
  profile: {
    name: { ar: "ادهم سعيد فهمي شحاته محمد", en: "Adham Saeed Fahmy Shehata Mohamed" },
    shortName: { ar: "ادهم سعيد", en: "Adham Saeed" },
    title: { ar: "أخصائي تسويق رقمي", en: "Marketing Specialist" },
    avatar: "assets/img/profile.jpg",
    logoMark: "AD.",
    location: { ar: "المنوفية، مصر", en: "Menoufia, Egypt" },
    email: "",
    phone1: "+201117859884",
    phone2: "+201148618037",
    resumePdf: "assets/Adham-Saeed-CV.pdf",

    /* النبذة المدمجة من النسخ الثلاث (A+B+C) */
    bio: {
      ar: "شاب مصري شغوف بالتسويق الرقمي، اخترت الطريق العملي مبكراً. بدل انتظار الشهادات الورقية، تدربت مباشرة على يد مالكي وكالات تسويق ناجحة ومدربين محترفين يديرون حملات حقيقية بميزانيات كبيرة بالجنيه المصري. اليوم أعمل باحترافية في SEO وإعلانات Meta وGoogle Ads، وأتقن منظومة القياس الكاملة من GTM وGA4 وLooker Studio بالإضافة إلى CAPI لتتبع التحويلات من الخادم. أُكمل دراستي في كلية التجارة بجامعة المنوفية، وأبحث عن أول فرصة مهارية حقيقية where يجتمع العمل الشاق مع الفرصة.",
      en: "A young Egyptian marketer passionate about data-driven growth, who chose the practical route early. Rather than waiting for credentials, I trained directly under established agency owners and marketing practitioners running real campaigns with substantial EGP budgets. Today I work comfortably across SEO, Meta Ads, Google Ads, and the full Google measurement stack (GTM, GA4, Looker Studio) plus server-side tracking via CAPI. I'm completing my Commerce degree at Menoufia University, fluent in Arabic (native) and English (B1), and actively seeking my first professional role where hard work meets opportunity."
    },

    /* الأدوار المتبدلة في Hero (typed.js) */
    roles: {
      ar: ["أخصائي تسويق رقمي", "خبير SEO", "مدير حملات Meta Ads", "مدير حملات Google Ads", "محلل بيانات GA4 & Looker Studio", "متخصص CAPI"],
      en: ["Marketing Specialist", "SEO Specialist", "Meta Ads Manager", "Google Ads Manager", "GA4 & Looker Analyst", "CAPI Specialist"]
    }
  },

  /* ============================================
     2) روابط التواصل الاجتماعي
     ============================================ */
  social: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/adham-elanany-680abb388/",
      icon: "linkedin",
      handle: "adham-elanany"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/el__3anany/",
      icon: "instagram",
      handle: "@el__3anany"
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/+201117859884",
      icon: "whatsapp",
      handle: "+20 111 785 9884"
    },
    {
      name: "WhatsApp 2",
      url: "https://wa.me/+201148618037",
      icon: "whatsapp",
      handle: "+20 114 861 8037"
    }
  ],

  /* ============================================
     3) إعدادات نموذج التواصل
     استبدل YOUR_FORM_ID بمعرف النموذج من Formspree.io
     ============================================ */
  contact: {
    formspreeId: "YOUR_FORM_ID",
    showMap: false,
    mapEmbed: ""
  },

  /* ============================================
     4) إحصائيات الـHero (counters)
     ============================================ */
  stats: [
    { value: 6, suffix: "+", label: { ar: "مهارات تقنية", en: "Technical Skills" } },
    { value: 100, suffix: "%", label: { ar: "جاهزية للعمل", en: "Ready to Work" } },
    { value: 2, suffix: "", label: { ar: "لغات", en: "Languages" } },
    { value: 1, suffix: "", label: { ar: "محترف", en: "Professional" } }
  ],

  /* ============================================
     5) قسم "نبذة عني" — About
     ============================================ */
  about: {
    paragraphs: {
      ar: [
        "أنا ادهم سعيد، شاب مصري شغوف بالتسويق الرقمي ومنطق النمو القائم على البيانات. اختيار كان واضحاً منذ البداية: بدل انتظار شهادة ورقية تعتمد علي كأساس، تابعي الطريق العملي ودرت مباشرة تحت إشراف مالكي وكالات تسويق ناجحة فعملوا على ميزانيات حقيقية بالجنيه المصري.",
        "اليوم أعمل باحترافية في تحسين محركات البحث (SEO)، وإدارة حملات Meta Ads وGoogle Ads، مع إتقان كامل لمنظومة القياس: Google Tag Manager، Google Analytics 4، Looker Studio، Google Sheets، وConversions API (CAPI) لتتبع التحويلات من جهة الخادم.",
        "أُكمل حالياً دراستي الجامعية في كلية التجارة بجامعة المنوفية، والدي العربية لغة أم والإنجليزية في مستوى B1. لا أمتلك خبرة عمل رسمية بعد، لكنني جاهز لخوض التحدي وتطبيق كل ما تعلمته في بيئة احترافية حقيقية."
      ],
      en: [
        "I'm Adham Saeed — a young Egyptian marketer passionate about data-driven growth. My path was clear from the start: instead of waiting for paper credentials, I trained directly under successful agency owners running real campaigns with substantial EGP budgets.",
        "Today I work professionally across SEO, Meta Ads, and Google Ads, with complete mastery of the Google measurement stack — Google Tag Manager, GA4, Looker Studio, Google Sheets, plus server-side tracking via Conversions API (CAPI).",
        "I'm currently completing my Commerce degree at Menoufia University. My native language is Arabic, with English at B1 level. I don't have formal work experience yet — but I'm ready to take on the challenge and apply everything I've learned in a real professional environment."
      ]
    },

    highlights: [
      { icon: "target", title: { ar: "نتائج مبنية على البيانات", en: "Data-Driven Results" },
        desc: { ar: "كل قرار تسويقي مدعوم بتحليلات GA4 وLooker Studio", en: "Every decision backed by GA4 & Looker Studio analytics" } },
      { icon: "trending-up", title: { ar: "ميزانيات حقيقية", en: "Real Budgets" },
        desc: { ar: "تدربت على حملات بأرقام كبيرة بالجنيه المصري", en: "Trained on campaigns with substantial EGP budgets" } },
      { icon: "zap", title: { ar: "تتبع دقيق", en: "Precise Tracking" },
        desc: { ar: "CAPI + GTM لرؤية تحويلات حقيقية 100%", en: "CAPI + GTM for 100% accurate conversion tracking" } },
      { icon: "rocket", title: { ar: "جاهز للعمل الشاق", en: "Ready to Hustle" },
        desc: { ar: "أبحث عن أول فرصة لتطبيق مهاراتي", en: "Seeking my first role to apply my skills" } }
    ]
  },

  /* ============================================
     6) المهارات — Skills
     مستوى من 0 إلى 100
     ============================================ */
  skills: [
    { name: { ar: "تحسين محركات البحث (SEO)", en: "Search Engine Optimization (SEO)" }, level: 85, category: "marketing" },
    { name: { ar: "إعلانات Meta (Facebook/Instagram)", en: "Meta Ads (Facebook/Instagram)" }, level: 80, category: "marketing" },
    { name: { ar: "إعلانات Google", en: "Google Ads" }, level: 80, category: "marketing" },
    { name: { ar: "Google Tag Manager", en: "Google Tag Manager (GTM)" }, level: 85, category: "analytics" },
    { name: { ar: "Google Analytics 4", en: "Google Analytics 4 (GA4)" }, level: 85, category: "analytics" },
    { name: { ar: "Looker Studio", en: "Looker Studio" }, level: 80, category: "analytics" },
    { name: { ar: "Google Sheets", en: "Google Sheets" }, level: 90, category: "analytics" },
    { name: { ar: "Conversions API (CAPI)", en: "Conversions API (CAPI)" }, level: 75, category: "analytics" }
  ],

  skillCategories: [
    { id: "all", label: { ar: "الكل", en: "All" } },
    { id: "marketing", label: { ar: "تسويق", en: "Marketing" } },
    { id: "analytics", label: { ar: "تحليلات", en: "Analytics" } }
  ],

  /* ============================================
     7) الخبرات والتدريب — Experience / Training
     ============================================ */
  experience: [
    {
      date: { ar: "2023 — حتى الآن", en: "2023 — Present" },
      title: { ar: "تدريب عملي متقدم في التسويق الرقمي", en: "Advanced Practical Training in Digital Marketing" },
      org: { ar: "مع مدربين ومالكي وكالات تسويق", en: "Under Agency Owners & Marketing Trainers" },
      desc: {
        ar: "تدريب عملي مكثف على يد مالكي وكالات تسويق ناجحة (غير موثقة رسمياً لكن ناجحة فعلياً). إدارة حملات إعلانية حقيقية بميزانيات كبيرة بالجنيه المصري عبر Meta Ads وGoogle Ads، مع تطبيق كامل لمنظومة القياس.",
        en: "Intensive hands-on training under successful (though unofficially certified) marketing agency owners. Managing real advertising campaigns with substantial EGP budgets across Meta Ads and Google Ads, with full implementation of the measurement stack."
      },
      achievements: {
        ar: ["إدارة ميزانيات إعلانية حقيقية", "تطبيق CAPI لتتبع التحويلات", "بناء لوحات Looker Studio تحليلية"],
        en: ["Managed real advertising budgets", "Implemented CAPI for conversion tracking", "Built analytical Looker Studio dashboards"]
      }
    }
  ],

  /* ============================================
     8) المشاريع — Projects (قوالب مؤقتة قابلة للاستبدال)
     ============================================ */
  projects: [
    {
      title: { ar: "حملة Meta Ads — متجر إلكتروني", en: "Meta Ads Campaign — E-commerce Store" },
      category: "ads",
      desc: {
        ar: "إدارة حملة إعلانية على Facebook/Instagram مع تطبيق CAPI لتتبع التحويلات الفعلي. استهداف دقيق للجمهور وإعادة استهداف للزوار.",
        en: "Managed a Facebook/Instagram ad campaign with CAPI implementation for accurate conversion tracking. Precise audience targeting and retargeting setup."
      },
      tech: ["Meta Ads", "CAPI", "GTM", "GA4"],
      demo: "#",
      repo: "#"
    },
    {
      title: { ar: "تحسين SEO — موقع خدمي", en: "SEO Optimization — Service Website" },
      category: "seo",
      desc: {
        ar: "تحسين موقع لخدمة محلية لرفع ظهوره في نتائج البحث. بحث الكلمات المفتاحية، تحسين On-page، وبناء روابط.",
        en: "Optimized a local service website to boost organic search visibility. Keyword research, on-page optimization, and link building."
      },
      tech: ["SEO", "GA4", "Search Console", "Looker Studio"],
      demo: "#",
      repo: "#"
    },
    {
      title: { ar: "لوحة Looker Studio تحليلية", en: "Looker Studio Analytics Dashboard" },
      category: "analytics",
      desc: {
        ar: "بناء لوحة تحكم تفاعلية لتتبع أداء الحملات الإعلانية والموقع. ربط GA4 وGoogle Ads وMeta Ads في مصدر واحد.",
        en: "Built an interactive dashboard to track ad campaigns and website performance. Connected GA4, Google Ads, and Meta Ads in a single source."
      },
      tech: ["Looker Studio", "GA4", "Google Sheets", "Google Ads"],
      demo: "#",
      repo: "#"
    },
    {
      title: { ar: "إعداد Google Ads — حملة Search", en: "Google Ads Search Campaign Setup" },
      category: "ads",
      desc: {
        ar: "بناء حملة Search من الصفر: بحث الكلمات المفتاحية، كتابة الإعلانات، إعداد bidding، تتبع التحويلات عبر GTM.",
        en: "Built a Search campaign from scratch: keyword research, ad copy, bidding strategy, and conversion tracking via GTM."
      },
      tech: ["Google Ads", "GTM", "GA4", "CAPI"],
      demo: "#",
      repo: "#"
    },
    {
      title: { ar: "تتبع شامل بـ GTM + GA4", en: "Complete Tracking Setup — GTM + GA4" },
      category: "analytics",
      desc: {
        ar: "إعداد منظومة تتبع كاملة لموقع: events مخصصة، enhanced measurement، وربط بمنصات الإعلانات.",
        en: "Implemented a complete tracking system: custom events, enhanced measurement, and integration with ad platforms."
      },
      tech: ["GTM", "GA4", "Looker Studio", "CAPI"],
      demo: "#",
      repo: "#"
    },
    {
      title: { ar: "أتمتة التقارير بـ Google Sheets", en: "Automated Reporting with Google Sheets" },
      category: "analytics",
      desc: {
        ar: "بناء نظام تقارير تلقائي يجمع بيانات الحملات من مصادر متعددة في Google Sheets ويُحدّث يومياً.",
        en: "Built an automated reporting system aggregating campaign data from multiple sources into Google Sheets, refreshed daily."
      },
      tech: ["Google Sheets", "GA4", "Apps Script", "Looker Studio"],
      demo: "#",
      repo: "#"
    }
  ],

  projectCategories: [
    { id: "all", label: { ar: "الكل", en: "All" } },
    { id: "ads", label: { ar: "حملات إعلانية", en: "Ad Campaigns" } },
    { id: "seo", label: { ar: "تحسين البحث", en: "SEO" } },
    { id: "analytics", label: { ar: "تحليلات", en: "Analytics" } }
  ],

  /* ============================================
     9) التعليم — Education
     ============================================ */
  education: [
    {
      date: { ar: "جارٍ", en: "Ongoing" },
      degree: { ar: "بكالوريوس تجارة", en: "Bachelor of Commerce" },
      school: { ar: "كلية التجارة — جامعة المنوفية", en: "Faculty of Commerce — Menoufia University" },
      desc: {
        ar: "طالب جامعي يكمل دراسته في كلية التجارة بجامعة المنوفية، مع التركيز الذاتي على التسويق الرقمي والتحليلات بشكل موازٍ للدراسة الأكاديمية.",
        en: "Undergraduate student completing a Commerce degree at Menoufia University, with self-directed focus on digital marketing and analytics alongside academic studies."
      }
    }
  ],

  /* ============================================
     10) التدريب والشهادات — Training
     ============================================ */
  training: [
    {
      title: { ar: "تدريب SEO عملي", en: "Practical SEO Training" },
      provider: { ar: "مدربون ومالكو وكالات", en: "Agency Owners & Trainers" },
      desc: { ar: "تدريب تطبيقي على تحسين محركات البحث من الصفر للتطبيق الفعلي.", en: "Applied SEO training from fundamentals to real-world implementation." }
    },
    {
      title: { ar: "تدريب Meta Ads", en: "Meta Ads Training" },
      provider: { ar: "مدربون ومالكو وكالات", en: "Agency Owners & Trainers" },
      desc: { ar: "إدارة حملات Facebook/Instagram بميزانيات حقيقية واستهداف متقدم.", en: "Managing Facebook/Instagram campaigns with real budgets and advanced targeting." }
    },
    {
      title: { ar: "تدريب Google Ads", en: "Google Ads Training" },
      provider: { ar: "مدربون ومالكو وكالات", en: "Agency Owners & Trainers" },
      desc: { ar: "إعداد وإدارة حملات Search وDisplay وتتبع التحويلات.", en: "Setup and management of Search and Display campaigns with conversion tracking." }
    },
    {
      title: { ar: "تحليلات جوجل (GTM + GA4 + Looker)", en: "Google Analytics (GTM + GA4 + Looker)" },
      provider: { ar: "مدربون ومالكو وكالات", en: "Agency Owners & Trainers" },
      desc: { ar: "إتقان منظومة القياس الكاملة من Tag Manager إلى Looker Studio.", en: "Mastering the full measurement stack from Tag Manager to Looker Studio." }
    },
    {
      title: { ar: "Conversions API (CAPI)", en: "Conversions API (CAPI)" },
      provider: { ar: "تدريب متقدم", en: "Advanced Training" },
      desc: { ar: "تطبيق تتبع التحويلات من جهة الخادم لدقة أعلى.", en: "Implementing server-side conversion tracking for higher accuracy." }
    }
  ],

  /* ============================================
     11) اللغات — Languages
     ============================================ */
  languages: [
    { name: { ar: "العربية", en: "Arabic" }, level: { ar: "اللغة الأم", en: "Native" }, percent: 100 },
    { name: { ar: "الإنجليزية", en: "English" }, level: { ar: "متوسط (B1)", en: "Intermediate (B1)" }, percent: 65 }
  ],

  /* ============================================
     12) أدوات精通ها — Tools Stack
     ============================================ */
  tools: [
    "Meta Ads Manager", "Google Ads", "Google Tag Manager", "Google Analytics 4",
    "Looker Studio", "Google Sheets", "Google Search Console",
    "Conversions API", "Facebook Business Suite"
  ]
};

/* جعل البيانات متاحة عالمياً */
if (typeof window !== "undefined") {
  window.CV_DATA = CV_DATA;
}
