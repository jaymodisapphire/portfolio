import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      {
        // Serves Jay's hosted resume when clicking /resume.pdf;
        // remove this redirect if you add a static file at public/resume.pdf.
        source: "/resume.pdf",
        destination:
          "https://drive.google.com/file/d/1vEZaegPyb2rUV_1pmDj2_KbG1LLEnEmo/view?usp=sharing",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
