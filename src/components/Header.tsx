"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { pickText } from "@/lib/portfolio";
import type { ProfileData } from "@/types/portfolio";

interface HeaderProps {
  profile: ProfileData;
}

export function Header({ profile }: HeaderProps) {
  const { locale, setLocale, ui } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#about", label: ui.nav.about },
    { href: "#resume", label: ui.nav.resume },
    { href: "#projects", label: ui.nav.projects },
    { href: "#contacts", label: ui.nav.contacts },
  ];

  const fullName = pickText(profile.name, locale);
  const initials = fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#about" className="brand-link" onClick={() => setMenuOpen(false)}>
          <span className="brand-badge" aria-hidden="true">
            {initials || "PA"}
          </span>
          <span className="brand-name">{fullName}</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div
            className="lang-switcher"
            role="group"
            aria-label={ui.nav.switchLanguage}
          >
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === "en"}
              onClick={() => setLocale("en")}
            >
              EN
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === "ua"}
              onClick={() => setLocale("ua")}
            >
              UA
            </button>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? ui.nav.menuClose : ui.nav.menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-menu">
          <nav className="container mobile-nav-list" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
