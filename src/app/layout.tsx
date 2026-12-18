import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.meta.siteUrl),
  title: {
    default: portfolioData.meta.siteTitle,
    template: `%s | ${portfolioData.personal.name}`,
  },
  description: portfolioData.meta.siteDescription,
  keywords: portfolioData.meta.keywords,
  authors: [{ name: portfolioData.personal.name }],
  creator: portfolioData.personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolioData.meta.siteUrl,
    title: portfolioData.meta.siteTitle,
    description: portfolioData.meta.siteDescription,
    siteName: `${portfolioData.personal.name} Portfolio`,
    images: [
      {
        url: portfolioData.personal.avatarSrc,
        width: 800,
        height: 800,
        alt: portfolioData.personal.avatarAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.meta.siteTitle,
    description: portfolioData.meta.siteDescription,
    images: [portfolioData.personal.avatarSrc],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-slate-950 font-sans text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
