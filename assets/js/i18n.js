/* ============================================
   I18N.JS — نظام الترجمة (AR/EN + RTL/LTR)
   ============================================ */

const I18N = {
  ar: {
    "nav.home": "الرئيسية",
    "nav.about": "نبذة",
    "nav.skills": "المهارات",
    "nav.experience": "الخبرات",
    "nav.projects": "المشاريع",
    "nav.education": "التعليم",
    "nav.contact": "تواصل",

    "hero.greeting": "// مرحباً، أنا",
    "hero.download": "⬇ تحميل السيرة الذاتية",
    "hero.contact": "تواصل معي",
    "hero.scroll": "تصفّح للأسفل",

    "about.title": "نبذة عني",
    "about.readMore": "اعرف المزيد ←",
    "about.info": "معلومات",
    "about.name": "الاسم",
    "about.role": "المسمى",
    "about.location": "الموقع",
    "about.languages": "اللغات",
    "about.status": "الحالة",
    "about.statusValue": "جاهز للعمل",
    "about.highlights": "أبرز النقاط",

    "skills.title": "المهارات",
    "skills.viewAll": "عرض كل المهارات ←",

    "languages.title": "اللغات",

    "tools.title": "الأدوات",

    "experience.title": "الخبرات والتدريب",
    "experience.training": "التدريب العملي",
    "experience.courses": "الكورسات والتدريب",

    "projects.title": "المشاريع",

    "education.title": "التعليم",
    "education.academic": "الدراسة الأكاديمية",
    "education.languages": "اللغات",

    "contact.title": "لنتواصل",
    "contact.intro": "سواء كنت صاحب عمل تبحث عن مسوّق جاهز للشغل، أو وكالة تحتاج تعاون، أو فقط تريد السلام — راسلني.",
    "contact.name": "الاسم",
    "contact.email": "البريد الإلكتروني",
    "contact.message": "الرسالة",
    "contact.send": "إرسال الرسالة →",
    "contact.info": "معلومات التواصل",
    "contact.social": "تابعني",
    "contact.success": "تم إرسال الرسالة بنجاح ✓",
    "contact.error": "حدث خطأ، حاول مرة أخرى أو راسلني مباشرة على WhatsApp",

    "cta.title": "جاهز لخوض التحدي",
    "cta.desc": "بحثاً عن أول فرصة مهارية لتطبيق مهاراتي في بيئة احترافية حقيقية",
    "cta.btn": "لنتواصل ←",

    "footer.brand": "ادهم سعيد — أخصائي تسويق رقمي",
    "footer.rights": "جميع الحقوق محفوظة.",

    "loader.booting": "جاري التحميل..."
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.contact": "Contact",

    "hero.greeting": "// Hello, I'm",
    "hero.download": "⬇ Download Resume",
    "hero.contact": "Get in Touch",
    "hero.scroll": "Scroll to explore",

    "about.title": "About Me",
    "about.readMore": "Read more →",
    "about.info": "Info",
    "about.name": "Name",
    "about.role": "Role",
    "about.location": "Location",
    "about.languages": "Languages",
    "about.status": "Status",
    "about.statusValue": "Ready to Work",
    "about.highlights": "Highlights",

    "skills.title": "Skills",
    "skills.viewAll": "View all skills →",

    "languages.title": "Languages",

    "tools.title": "Tools",

    "experience.title": "Experience & Training",
    "experience.training": "Practical Training",
    "experience.courses": "Courses & Training",

    "projects.title": "Projects",

    "education.title": "Education",
    "education.academic": "Academic Studies",
    "education.languages": "Languages",

    "contact.title": "Let's Talk",
    "contact.intro": "Whether you're an employer looking for a marketer ready to hustle, an agency needing collaboration, or just want to say hi — drop me a message.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send Message →",
    "contact.info": "Contact Info",
    "contact.social": "Follow Me",
    "contact.success": "Message sent successfully ✓",
    "contact.error": "Something went wrong, try again or reach me on WhatsApp",

    "cta.title": "Ready for the Challenge",
    "cta.desc": "Seeking my first professional role to apply my skills in a real environment",
    "cta.btn": "Get in touch ←",

    "footer.brand": "Adham Saeed — Marketing Specialist",
    "footer.rights": "All rights reserved.",

    "loader.booting": "Loading..."
  }
};

const I18nManager = {
  current: "ar",

  init() {
    const saved = localStorage.getItem("cv-lang");
    if (saved && I18N[saved]) this.current = saved;
    this.apply();
  },

  set(lang) {
    if (!I18N[lang]) return;
    this.current = lang;
    localStorage.setItem("cv-lang", lang);
    this.apply();
  },

  toggle() {
    this.set(this.current === "ar" ? "en" : "ar");
  },

  t(key) {
    return I18N[this.current]?.[key] || I18N.ar[key] || key;
  },

  apply() {
    const html = document.documentElement;
    html.lang = this.current;
    html.dir = this.current === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = this.t(key);
    });

    const toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.textContent = this.current === "ar" ? "EN" : "AR";
    }

    document.dispatchEvent(new CustomEvent("i18n:changed", { detail: { lang: this.current } }));
  },

  /* Helper: pick value from bilingual object {ar, en} */
  pick(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[this.current] || obj.ar || "";
  }
};

if (typeof window !== "undefined") {
  window.I18nManager = I18nManager;
  window.t = (k) => I18nManager.t(k);
}
