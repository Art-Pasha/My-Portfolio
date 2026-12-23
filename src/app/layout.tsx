import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { getPortfolioData } from "@/lib/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-sans",
});

const portfolio = getPortfolioData();

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${portfolio.profile.name.en} — ${portfolio.profile.role.en}`,
  description: portfolio.profile.tagline.en,
  openGraph: {
    title: `${portfolio.profile.name.en} — ${portfolio.profile.role.en}`,
    description: portfolio.profile.tagline.en,
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.profile.name.en} — ${portfolio.profile.role.en}`,
    description: portfolio.profile.tagline.en,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090c11",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
