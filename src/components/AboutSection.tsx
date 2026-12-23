"use client";

import type { ReactNode } from "react";
import { ArrowDownRight, CheckCircle2, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { pickText } from "@/lib/portfolio";
import type { ProfileData } from "@/types/portfolio";

interface AboutSectionProps {
  profile: ProfileData;
  pdfButton?: ReactNode;
}

export function AboutSection({ profile, pdfButton }: AboutSectionProps) {
  const { locale, ui } = useLanguage();
  const highlights = profile.highlights[locale];

  return (
    <section id="about" className="section hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-avatar-wrap">
            <div className="avatar-frame">
              <img
                src={profile.avatar}
                alt={pickText(profile.avatarAlt, locale)}
                className="avatar-img"
                width={320}
                height={320}
              />
            </div>
          </div>

          <div className="hero-content">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {pickText(profile.openToWork, locale)}
            </span>

            <h1 className="hero-title">
              <span className="gradient-text">
                {pickText(profile.name, locale)}
              </span>
            </h1>

            <p className="hero-role">{pickText(profile.role, locale)}</p>
            <p className="hero-summary">{pickText(profile.summary, locale)}</p>

            <div className="hero-meta">
              <span className="meta-item">
                <MapPin size={16} aria-hidden="true" />
                {pickText(profile.location, locale)}
              </span>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                {ui.hero.viewProjects}
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              {pdfButton}
              <a href="#contacts" className="btn btn-ghost">
                <Mail size={16} aria-hidden="true" />
                {ui.hero.contactMe}
              </a>
            </div>
          </div>
        </div>

        <div
          className="highlights-grid"
          aria-label={ui.hero.highlightsTitle}
        >
          {highlights.map((item) => (
            <div key={item} className="glass-card highlight-card">
              <CheckCircle2
                size={18}
                className="highlight-icon"
                aria-hidden="true"
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
