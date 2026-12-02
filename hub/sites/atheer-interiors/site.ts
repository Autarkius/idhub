import type { Contact, Project, SiteData } from "@/lib/site";
import { generateTheme } from "@/lib/generate-theme";

// ===== Atheer Interiors | أثير للتصميم الداخلي (نموذج موقع) =====
// الموقع ملفات HTML ثابتة في public/sites/atheer-interiors، وبيتفتح على /atheer-interiors عن طريق rewrites في next.config.mjs.
const theme = generateTheme("#5F7A6B");

const brand = {
  name: "Atheer Interiors | تصميم داخلي",
  logo: "/sites/atheer-interiors/brand/logo.png",
  logoWidth: 60,
  logoHeight: 60,
  title: "Atheer Interiors | أثير للتصميم الداخلي",
  description: "Atheer Interiors: تصميم داخلي، مخططات ولوحات مود بورد. عضو في الهيئة السعودية للمهندسين.",
};

const items: [string, string][] = [
  ["غرفة طعام بورق جدران استوائي", "dining.jpg"],
  ["لوحة مود بورد لمدخل", "mood.jpg"],
  ["مخطط الطابق الأرضي", "plan.jpg"],
];
const projects: Project[] = items.map(([name, img], i) => ({
  slug: `project-${i + 1}`,
  name,
  category: "سكني",
  image: `/sites/atheer-interiors/assets/img/${img}`,
  href: "/atheer-interiors/projects",
}));

const contact: Contact = {
  ctaEyebrow: "تواصل معنا",
  ctaTitle: "ابدأ مشروعك مع Atheer Interiors",
  ctaButton: "تواصل عبر واتساب",
  ctaHref: "https://wa.me/966564928027",
  whatsapp: "https://wa.me/966564928027",
  phone: "+966 56 492 8027",
  email: "",
  branches: [],
  social: { facebook: "", instagram: "", x: "", linkedin: "" },
  apps: { microsoft: "", googlePlay: "", appStore: "" },
  copyright: "© 2026 Atheer Interiors",
};

export const site: SiteData = {
  createdAt: "2026-12-02",
  brand,
  theme,
  projects,
  about: { eyebrow: "عنها", title: "مساحات هادئة بتفاصيل مدروسة", text: brand.description },
  services: { outline: "الخدمات", title: "خدماتنا", eyebrow: "ماذا نقدم", items: [] },
  identity: { eyebrow: "", outline: "", title: "", text: "", points: [], image: null, imageLabel: "" },
  testimonials: { eyebrow: "", title: "", items: [] },
  clients: { title: "", eyebrow: "", logos: [] },
  contact,
  nav: [{ label: "الرئيسية", href: "/atheer-interiors" }],
};
