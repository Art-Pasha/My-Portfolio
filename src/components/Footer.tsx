"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { pickText } from "@/lib/portfolio";
import type { ProfileData } from "@/types/portfolio";

interface FooterProps {
  profile: ProfileData;
}

export function Footer({ profile }: FooterProps) {
  const { locale, ui } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {year} {pickText(profile.name, locale)}. {ui.footer.rights}
        </span>
        <span>{ui.footer.builtWith}</span>
      </div>
    </footer>
  );
}
