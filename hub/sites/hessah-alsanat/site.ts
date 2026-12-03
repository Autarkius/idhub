import type { Contact, Project, SiteData } from "@/lib/site";
import { generateTheme } from "@/lib/generate-theme";

// ===== Hessah Alsanat | حصة الصنّات للتصميم الداخلي (نموذج موقع) =====
// الموقع ملفات HTML ثابتة في public/sites/hessah-alsanat، وبيتفتح على /hessah-alsanat عن طريق rewrites في next.config.mjs.
const theme = generateTheme("#b08c4e");

const brand = {
  name: "Hessah Alsanat | تصميم داخلي",
  logo: "/sites/hessah-alsanat/brand/logo.png",
  logoWidth: 60,
  logoHeight: 60,
  title: "Hessah Alsanat | حصة الصنّات للتصميم الداخلي",
  description: "حصة الصنّات: مصممة داخلية، مساحات جميلة وحياة أجمل. تصميم داخلي وتأثيث وإشراف وتنفيذ.",
};

const items: [string, string][] = [["مساحات جميلة، حياة أجمل", "hero.jpg"]];
const projects: Project[] = items.map(([name, img], i) => ({
  slug: `project-${i + 1}`,
  name,
  category: "سكني",
  image: `/sites/hessah-alsanat/assets/img/${img}`,
  href: "/hessah-alsanat/tips",
}));

const contact: Contact = {
  ctaEyebrow: "تواصل معنا",
  ctaTitle: "ابدأ مشروعك مع Hessah Alsanat",
  ctaButton: "تواصل عبر واتساب",
  ctaHref: "https://wa.me/966558052440",
  whatsapp: "https://wa.me/966558052440",
  phone: "+966 55 805 2440",
  email: "",
  branches: [],
  social: { facebook: "", instagram: "", x: "", linkedin: "" },
  apps: { microsoft: "", googlePlay: "", appStore: "" },
  copyright: "© 2026 Hessah Alsanat",
};

export const site: SiteData = {
  createdAt: "2026-12-03",
  brand,
  theme,
  projects,
  about: { eyebrow: "عنها", title: "مساحات جميلة، حياة أجمل", text: brand.description },
  services: { outline: "الخدمات", title: "خدماتنا", eyebrow: "ماذا نقدم", items: [] },
  identity: { eyebrow: "", outline: "", title: "", text: "", points: [], image: null, imageLabel: "" },
  testimonials: { eyebrow: "", title: "", items: [] },
  clients: { title: "", eyebrow: "", logos: [] },
  contact,
  nav: [{ label: "الرئيسية", href: "/hessah-alsanat" }],
};
