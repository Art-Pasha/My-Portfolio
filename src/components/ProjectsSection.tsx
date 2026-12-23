"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Github, Plus, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { filterProjectsByCategory, pickText } from "@/lib/portfolio";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  categories: ProjectCategory[];
  projects: ProjectItem[];
  isOwner?: boolean;
  deletingProjectId?: string | null;
  onOpenAddProject?: () => void;
  onDeleteProject?: (projectId: string) => void;
}

export function ProjectsSection({
  categories,
  projects,
  isOwner = false,
  deletingProjectId = null,
  onOpenAddProject,
  onDeleteProject,
}: ProjectsSectionProps) {
  const { locale, ui } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(projects, activeCategory),
    [projects, activeCategory]
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="resume-top-bar">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">{ui.projects.eyebrow}</span>
            <h2 className="section-title">
              <span className="gradient-text">{ui.projects.title}</span>
            </h2>
            <p className="section-subtitle">{ui.projects.subtitle}</p>
          </div>
          {isOwner && onOpenAddProject && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenAddProject}
            >
              <Plus size={16} aria-hidden="true" />
              {ui.owner.addProjectBtn}
            </button>
          )}
        </div>

        <div
          className="filter-bar"
          role="group"
          aria-label={ui.projects.filterLabel}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="filter-pill"
              aria-pressed={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {pickText(category.label, locale)}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card resume-card">
            <p className="section-subtitle">{ui.projects.emptyState}</p>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="glass-card project-card">
                <div className="project-preview-wrap">
                  <img
                    src={project.previewImage}
                    alt={pickText(project.title, locale)}
                    className="project-preview-img"
                    loading="lazy"
                    width={800}
                    height={500}
                  />
                  <span className="project-year-badge">{project.year}</span>
                </div>

                <div className="project-body">
                  <div className="project-title-row">
                    <h3 className="project-title">
                      {pickText(project.title, locale)}
                    </h3>
                    <span className="project-role">
                      {pickText(project.role, locale)}
                    </span>
                  </div>

                  <p className="project-summary">
                    {pickText(project.summary, locale)}
                  </p>

                  <div className="project-stack">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="stack-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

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
                    {isOwner && onDeleteProject && projects.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-danger project-delete-btn"
                        disabled={deletingProjectId === project.id}
                        onClick={() => onDeleteProject(project.id)}
                        aria-label={`${ui.owner.deleteProjectBtn} ${pickText(project.title, locale)}`}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                        {ui.owner.deleteProjectBtn}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
