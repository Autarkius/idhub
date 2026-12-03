/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // مواقع ثابتة متعددة الصفحات (مثل rawasi): ملفاتها HTML في public/sites/<slug>/،
  // والـ rewrites دي بتفتحها على /<slug> و /<slug>/<صفحة> من غير ما تعدّل القالب المشترك.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/rawasi", destination: "/sites/rawasi/index.html" },
        { source: "/rawasi/:path((?!assets).*)", destination: "/sites/rawasi/:path/index.html" },
        { source: "/ohoud-albar", destination: "/sites/ohoud-albar/index.html" },
        { source: "/ohoud-albar/:path((?!assets).*)", destination: "/sites/ohoud-albar/:path/index.html" },
        { source: "/muathalsiyat", destination: "/sites/muathalsiyat/index.html" },
        { source: "/muathalsiyat/:path((?!assets).*)", destination: "/sites/muathalsiyat/:path/index.html" },
        { source: "/mf-design", destination: "/sites/mf-design/index.html" },
        { source: "/mf-design/:path((?!assets).*)", destination: "/sites/mf-design/:path/index.html" },
        { source: "/atheer-interiors", destination: "/sites/atheer-interiors/index.html" },
        { source: "/atheer-interiors/:path((?!assets).*)", destination: "/sites/atheer-interiors/:path/index.html" },
        { source: "/fay", destination: "/sites/fay/index.html" },
        { source: "/fay/:path((?!assets).*)", destination: "/sites/fay/:path/index.html" },
        { source: "/hessah-alsanat", destination: "/sites/hessah-alsanat/index.html" },
        { source: "/hessah-alsanat/:path((?!assets).*)", destination: "/sites/hessah-alsanat/:path/index.html" },
        { source: "/shaima-alabbadi", destination: "/sites/shaima-alabbadi/index.html" },
        { source: "/shaima-alabbadi/:path((?!assets).*)", destination: "/sites/shaima-alabbadi/:path/index.html" },
      ],
    };
  },
};

export default nextConfig;
