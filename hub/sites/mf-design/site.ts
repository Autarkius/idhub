import type { Contact, Project, SiteData } from "@/lib/site";
import { generateTheme } from "@/lib/generate-theme";

// ===== Manal AlFraih | MF.design للتصميم الداخلي (نموذج موقع) =====
// الموقع نفسه ملفات HTML ثابتة في public/sites/mf-design، وبيتفتح على /mf-design عن طريق rewrites في next.config.mjs.
// الملف ده بس علشان الموقع يظهر في قايمة الـ hub.
const theme = generateTheme("#497D77");

const brand = {
  name: "MF.design | تصميم داخلي",
  logo: "/sites/mf-design/brand/logo.png",
  logoWidth: 60,
  logoHeight: 60,
  title: "Manal AlFraih | MF.design للتصميم الداخلي",
  description: "MF.design: مصممة داخلية، تصميم داخلي وواجهات وحدائق واستشارات. حاصلة على وثيقة عمل حر.",
};

const items: [string, string][] = [
  ["تصميم غرفة معيشة", "00.jpg"],
  ["تصميم غرفة نوم", "11.jpg"],
];
const projects: Project[] = items.map(([name, img], i) => ({
  slug: `project-${i + 1}`,
  name,
  category: "سكني",
  image: `/sites/mf-design/assets/img/${img}`,
  href: "/mf-design/projects",
}));

const contact: Contact = {
  ctaEyebrow: "تواصل معنا",
  ctaTitle: "ابدأ مشروعك مع MF.design",
  ctaButton: "تواصل عبر واتساب",
  ctaHref: "https://wa.me/966544477853",
  whatsapp: "https://wa.me/966544477853",
  phone: "+966 54 447 7853",
  email: "manal.alfraih90@gmail.com",
  branches: [],
  social: { facebook: "", instagram: "https://www.instagram.com/mf.design90", x: "", linkedin: "" },
  apps: { microsoft: "", googlePlay: "", appStore: "" },
  copyright: "© 2026 MF.design",
};

export const site: SiteData = {
  createdAt: "2026-11-30",
  brand,
  theme,
  projects,
  about: { eyebrow: "عنها", title: "نخلق مساحات تنبض بذوقك الخاص", text: brand.description },
  services: { outline: "الخدمات", title: "خدماتنا", eyebrow: "ماذا نقدم", items: [] },
  identity: { eyebrow: "", outline: "", title: "", text: "", points: [], image: null, imageLabel: "" },
  testimonials: { eyebrow: "", title: "", items: [] },
  clients: { title: "", eyebrow: "", logos: [] },
  contact,
  nav: [{ label: "الرئيسية", href: "/mf-design" }],
};
