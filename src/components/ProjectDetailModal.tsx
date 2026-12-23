"use client";

import { useEffect } from "react";
import { CheckCircle2, ExternalLink, Github, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { pickText } from "@/lib/portfolio";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const { locale, ui } = useLanguage();

  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const title = pickText(project.title, locale);
  const role = pickText(project.role, locale);
  const summary = pickText(project.summary, locale);
  const caseStudy = project.caseStudy;
  const highlights = caseStudy ? caseStudy.highlights[locale] : [];

  return (
    <div
      className="owner-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-card owner-modal case-modal">
        <div className="owner-modal-header">
          <div className="case-header-meta">
            <h2 className="owner-modal-title">{title}</h2>
            <span className="project-role">
              {role} • {project.year}
            </span>
          </div>
          <button
            type="button"
            className="owner-icon-btn"
            onClick={onClose}
            aria-label={ui.projects.closeDetails}
          >
            <X size={18} />
          </button>
        </div>

        <div className="owner-modal-body">
          <div className="case-preview-wrap">
            <img
              src={project.previewImage}
              alt={title}
              className="case-preview-img"
            />
          </div>

          <div className="project-stack">
            {project.techStack.map((tech) => (
              <span key={tech} className="stack-tag">
                {tech}
              </span>
            ))}
          </div>

          {caseStudy ? (
            <div className="case-sections">
              <div className="case-block">
                <h3 className="case-heading">{ui.projects.caseChallenge}</h3>
                <p className="case-text">
                  {pickText(caseStudy.challenge, locale)}
                </p>
              </div>

              <div className="case-block">
                <h3 className="case-heading">{ui.projects.caseContribution}</h3>
                <p className="case-text">
                  {pickText(caseStudy.contribution, locale)}
                </p>
              </div>

              {highlights.length > 0 && (
                <div className="case-block">
                  <h3 className="case-heading">{ui.projects.caseHighlights}</h3>
                  <ul className="case-highlights">
                    {highlights.map((item) => (
                      <li key={item} className="case-highlight-item">
                        <CheckCircle2
                          size={15}
                          className="highlight-icon"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <p className="case-text">{summary}</p>
          )}

          <div className="project-links">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary project-link-btn"
            >
              <ExternalLink size={15} aria-hidden="true" />
              {ui.projects.liveDemo}
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary project-link-btn"
            >
              <Github size={15} aria-hidden="true" />
              {ui.projects.sourceCode}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
