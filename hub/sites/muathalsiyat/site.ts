import type { Contact, Project, SiteData } from "@/lib/site";
import { generateTheme } from "@/lib/generate-theme";

// ===== مُعاذ السّياط للتصميم الداخلي | الجوف (نموذج موقع) =====
// الموقع نفسه ملفات HTML ثابتة في public/sites/muathalsiyat، وبيتفتح على /muathalsiyat عن طريق rewrites في next.config.mjs.
// الملف ده بس علشان الموقع يظهر في قايمة الـ hub.
const theme = generateTheme("#B58E5E");

const brand = {
  name: "مُعاذ السّياط | تصميم داخلي",
  logo: "/sites/muathalsiyat/brand/logo.svg",
  logoWidth: 60,
  logoHeight: 60,
  title: "مُعاذ السّياط للتصميم الداخلي | الجوف",
  description: "مُعاذ السّياط للتصميم الداخلي: تصميم وتنفيذ وتأثيث للمشاريع السكنية والتجارية في الجوف ومناطق المملكة.",
};

const items: [string, string][] = [
  ["ڤيلا مضاوي", "v-majlis.jpg"],
  ["مقهى زاوية", "z1.jpg"],
  ["مقهى أُوتاكو", "o1.jpg"],
  ["مقهى NOTTE", "n1.jpg"],
  ["القرنفل الوردي للورود", "q1.jpg"],
];
const projects: Project[] = items.map(([name, img], i) => ({
  slug: `project-${i + 1}`,
  name,
  category: "مشاريع",
  image: `/sites/muathalsiyat/assets/img/${img}`,
  href: "/muathalsiyat/projects",
}));

const contact: Contact = {
  ctaEyebrow: "تواصل معنا",
  ctaTitle: "ابدأ مشروعك مع مُعاذ السّياط",
  ctaButton: "تواصل عبر واتساب",
  ctaHref: "https://wa.me/966506522132",
  whatsapp: "https://wa.me/966506522132",
  phone: "+966 50 652 2132",
  email: "",
  branches: [{ address: "الجوف، المملكة العربية السعودية" }],
  social: { facebook: "", instagram: "https://www.instagram.com/muathalsiyat", x: "", linkedin: "" },
  apps: { microsoft: "", googlePlay: "", appStore: "" },
  copyright: "© 2026 مُعاذ السّياط",
};

export const site: SiteData = {
  createdAt: "2026-11-30",
  brand,
  theme,
  projects,
  about: { eyebrow: "عن مُعاذ", title: "نصنع مساحات تُعانق أحلامكم", text: brand.description },
  services: { outline: "الخدمات", title: "خدماتنا", eyebrow: "ماذا نقدم", items: [] },
  identity: { eyebrow: "", outline: "", title: "", text: "", points: [], image: null, imageLabel: "" },
  testimonials: { eyebrow: "", title: "", items: [] },
  clients: { title: "", eyebrow: "", logos: [] },
  contact,
  nav: [{ label: "الرئيسية", href: "/muathalsiyat" }],
};
