import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { getPortfolioData } from "@/lib/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-sans",
});

const portfolio = getPortfolioData();

export const metadata: Metadata = {
  title: `${portfolio.profile.name.en} — ${portfolio.profile.role.en}`,
  description: portfolio.profile.tagline.en,
  openGraph: {
    title: `${portfolio.profile.name.en} — ${portfolio.profile.role.en}`,
    description: portfolio.profile.tagline.en,
    type: "website",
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
      <body>{children}</body>
    </html>
  );
}
