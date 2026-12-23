"use client";

import { Lock, Unlock } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { pickText } from "@/lib/portfolio";
import type { ProfileData } from "@/types/portfolio";

interface FooterProps {
  profile: ProfileData;
  isOwner?: boolean;
  onOpenOwner?: () => void;
}

export function Footer({ profile, isOwner = false, onOpenOwner }: FooterProps) {
  const { locale, ui } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {year} {pickText(profile.name, locale)}. {ui.footer.rights}
        </span>
        <div className="footer-right">
          <span>{ui.footer.builtWith}</span>
          {onOpenOwner && (
            <button
              type="button"
              className="owner-trigger-btn"
              onClick={onOpenOwner}
            >
              {isOwner ? (
                <Unlock size={13} aria-hidden="true" />
              ) : (
                <Lock size={13} aria-hidden="true" />
              )}
              {isOwner ? ui.owner.triggerPanel : ui.owner.triggerLogin}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
