import type { Contact, Project, SiteData } from "@/lib/site";
import { generateTheme } from "@/lib/generate-theme";

// ===== عهود البار | مصممة داخلية في جدة (نموذج موقع) =====
// الموقع نفسه ملفات HTML ثابتة في public/sites/ohoud-albar، وبيتفتح على /ohoud-albar عن طريق rewrites في next.config.mjs.
// الملف ده بس علشان الموقع يظهر في قايمة الـ hub.
const theme = generateTheme("#BB9558");

const brand = {
  name: "عهود البار | تصميم داخلي",
  logo: "/sites/ohoud-albar/brand/logo.svg",
  logoWidth: 60,
  logoHeight: 60,
  title: "عهود البار | مصممة داخلية في جدة",
  description: "عهود البار، مصممة داخلية من جدة: تصميم وتنفيذ وتأثيث للمساحات السكنية والتجارية.",
};

const items: [string, string][] = [
  ["مجلس بأسلوب كلاسيكي حديث", "hero.jpg"],
  ["غرفة معيشة بجدار تلفزيون رخامي", "p-living.jpg"],
  ["غرفة نوم بسرير عنّابي", "p-bed.jpg"],
  ["ركن تسريحة بخزائن مضيئة", "p-vanity.jpg"],
  ["استوديو تصوير بأسلوب دافئ معاصر", "p-studio.jpg"],
];
const projects: Project[] = items.map(([name, img], i) => ({
  slug: `project-${i + 1}`,
  name,
  category: "مشاريع",
  image: `/sites/ohoud-albar/assets/img/${img}`,
  href: "/ohoud-albar/projects",
}));

const contact: Contact = {
  ctaEyebrow: "تواصل معنا",
  ctaTitle: "ابدأ مشروعك مع عهود البار",
  ctaButton: "تواصل عبر واتساب",
  ctaHref: "https://wa.me/966535252465",
  whatsapp: "https://wa.me/966535252465",
  phone: "+966 53 525 2465",
  email: "",
  branches: [{ address: "جدة، المملكة العربية السعودية" }],
  social: { facebook: "", instagram: "https://www.instagram.com/ohoud.albar", x: "", linkedin: "" },
  apps: { microsoft: "", googlePlay: "", appStore: "" },
  copyright: "© 2026 عهود البار",
};

export const site: SiteData = {
  createdAt: "2026-11-29",
  brand,
  theme,
  projects,
  about: { eyebrow: "عن عهود", title: "مساحات تُصمَّم لتُعاش", text: brand.description },
  services: { outline: "الخدمات", title: "خدماتنا", eyebrow: "ماذا نقدم", items: [] },
  identity: { eyebrow: "", outline: "", title: "", text: "", points: [], image: null, imageLabel: "" },
  testimonials: { eyebrow: "", title: "", items: [] },
  clients: { title: "", eyebrow: "", logos: [] },
  contact,
  nav: [{ label: "الرئيسية", href: "/ohoud-albar" }],
};
