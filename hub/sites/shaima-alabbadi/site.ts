import type { Contact, Project, SiteData } from "@/lib/site";
import { generateTheme } from "@/lib/generate-theme";

// ===== م. شيماء العبادي | مصممة داخلية (نموذج موقع) =====
// الموقع ملفات HTML ثابتة في public/sites/shaima-alabbadi، وبيتفتح على /shaima-alabbadi عن طريق rewrites في next.config.mjs.
const theme = generateTheme("#8e2c3d");

const brand = {
  name: "م. شيماء العبادي | تصميم داخلي",
  logo: "/sites/shaima-alabbadi/brand/logo.png",
  logoWidth: 60,
  logoHeight: 60,
  title: "م. شيماء العبادي | مصممة داخلية",
  description: "مصممة داخلية وعضو في الهيئة السعودية للمهندسين. تصميم داخلي، تعديل مخططات، واستشارات هندسية.",
};

const items: [string, string][] = [["توازن الفخامة وهوية المكان", "luxury-living.jpg"]];
const projects: Project[] = items.map(([name, img], i) => ({
  slug: `project-${i + 1}`,
  name,
  category: "سكني",
  image: `/sites/shaima-alabbadi/assets/img/${img}`,
  href: "/shaima-alabbadi/projects",
}));

const contact: Contact = {
  ctaEyebrow: "تواصل معنا",
  ctaTitle: "ابدأ مشروعك مع شيماء العبادي",
  ctaButton: "تواصل عبر واتساب",
  ctaHref: "https://wa.me/966530099191",
  whatsapp: "https://wa.me/966530099191",
  phone: "+966 53 009 9191",
  email: "",
  branches: [],
  social: { facebook: "", instagram: "", x: "", linkedin: "" },
  apps: { microsoft: "", googlePlay: "", appStore: "" },
  copyright: "© 2026 شيماء العبادي",
};

export const site: SiteData = {
  createdAt: "2026-12-03",
  brand,
  theme,
  projects,
  about: { eyebrow: "عنها", title: "توازن الفخامة وهوية المكان", text: brand.description },
  services: { outline: "الخدمات", title: "خدماتنا", eyebrow: "ماذا نقدم", items: [] },
  identity: { eyebrow: "", outline: "", title: "", text: "", points: [], image: null, imageLabel: "" },
  testimonials: { eyebrow: "", title: "", items: [] },
  clients: { title: "", eyebrow: "", logos: [] },
  contact,
  nav: [{ label: "الرئيسية", href: "/shaima-alabbadi" }],
};
