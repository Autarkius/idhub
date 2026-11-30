import type { Contact, Project, SiteData } from "@/lib/site";
import { generateTheme } from "@/lib/generate-theme";

// ===== فَيء | استوديو عمارة داخلية (نموذج استعراضي، مش لعميل) =====
// تصميم تحريري فاخر مختلف عن قالب العملاء. ملفات HTML ثابتة في public/sites/fay وبتفتح على /fay عن طريق rewrites في next.config.mjs.
// الملف ده بس علشان الموقع يظهر في قايمة الـ hub.
const theme = generateTheme("#A9835A");

const brand = {
  name: "فَيء | عمارة داخلية",
  logo: "/sites/fay/og.jpg",
  logoWidth: 60,
  logoHeight: 60,
  title: "فَيء | استوديو عمارة داخلية",
  description: "فَيء: استوديو عمارة داخلية. نصمّم البيوت من الضوء والمادة والصمت. نموذج استعراضي.",
};

const items: [string, string][] = [
  ["بيت الأفق", "living.jpg"],
  ["جناح الرخام", "marble.jpg"],
];
const projects: Project[] = items.map(([name, img], i) => ({
  slug: `project-${i + 1}`,
  name,
  category: "سكني",
  image: `/sites/fay/assets/img/${img}`,
  href: "/fay",
}));

const contact: Contact = {
  ctaEyebrow: "تواصل",
  ctaTitle: "لنبدأ بحديث هادئ",
  ctaButton: "راسلنا",
  ctaHref: "mailto:hello@fay.studio",
  whatsapp: "",
  phone: "",
  email: "hello@fay.studio",
  branches: [],
  social: { facebook: "", instagram: "", x: "", linkedin: "" },
  apps: { microsoft: "", googlePlay: "", appStore: "" },
  copyright: "© 2026 فَيء",
};

export const site: SiteData = {
  createdAt: "2026-11-30",
  brand,
  theme,
  projects,
  about: { eyebrow: "البيان", title: "بيوتٌ من الضوء", text: brand.description },
  services: { outline: "المنهج", title: "الصمت، الضوء، المادة", eyebrow: "المنهج", items: [] },
  identity: { eyebrow: "", outline: "", title: "", text: "", points: [], image: null, imageLabel: "" },
  testimonials: { eyebrow: "", title: "", items: [] },
  clients: { title: "", eyebrow: "", logos: [] },
  contact,
  nav: [{ label: "الرئيسية", href: "/fay" }],
};
