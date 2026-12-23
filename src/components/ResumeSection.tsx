"use client";

import type { ReactNode } from "react";
import { Code2, GraduationCap, Languages, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { pickText } from "@/lib/portfolio";
import type { ResumeData } from "@/types/portfolio";

interface ResumeSectionProps {
  resume: ResumeData;
  pdfButton?: ReactNode;
}

export function ResumeSection({ resume, pdfButton }: ResumeSectionProps) {
  const { locale, ui } = useLanguage();
  const softSkills = resume.softSkills[locale];

  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="resume-top-bar">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">{ui.resume.eyebrow}</span>
            <h2 className="section-title">
              <span className="gradient-text">{ui.resume.title}</span>
            </h2>
            <p className="section-subtitle">{ui.resume.subtitle}</p>
          </div>
          {pdfButton}
        </div>

        <div className="resume-grid">
          <article className="glass-card resume-card">
            <h3 className="resume-card-title">
              <Code2 size={20} aria-hidden="true" />
              {ui.resume.techSkills}
            </h3>
            <div className="skills-list">
              {resume.techSkills.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="glass-card resume-card">
            <h3 className="resume-card-title">
              <Sparkles size={20} aria-hidden="true" />
              {ui.resume.softSkills}
            </h3>
            <div className="skills-list">
              {softSkills.map((skill) => (
                <span key={skill} className="skill-chip skill-chip-soft">
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="glass-card resume-card">
            <h3 className="resume-card-title">
              <GraduationCap size={20} aria-hidden="true" />
              {ui.resume.education}
            </h3>
            <div className="education-list">
              {resume.education.map((item) => (
                <div key={item.id} className="education-item">
                  <span className="education-period">{item.period}</span>
                  <h4 className="education-institution">
                    {pickText(item.institution, locale)}
                  </h4>
                  <p className="education-degree">
                    {pickText(item.degree, locale)}
                  </p>
                  <p className="education-details">
                    {pickText(item.details, locale)}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="glass-card resume-card">
            <h3 className="resume-card-title">
              <Languages size={20} aria-hidden="true" />
              {ui.resume.languages}
            </h3>
            <div className="languages-list">
              {resume.languages.map((lang) => (
                <div key={lang.name.en} className="language-row">
                  <span className="language-name">
                    {pickText(lang.name, locale)}
                  </span>
                  <span className="language-level">
                    {pickText(lang.level, locale)}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
