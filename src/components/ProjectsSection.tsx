"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Eye, Github, Pencil, Plus, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { filterProjectsByCategory, pickText } from "@/lib/portfolio";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  categories: ProjectCategory[];
  projects: ProjectItem[];
  isOwner?: boolean;
  deletingProjectId?: string | null;
  onOpenAddProject?: () => void;
  onEditProject?: (project: ProjectItem) => void;
  onDeleteProject?: (projectId: string) => void;
}

export function ProjectsSection({
  categories,
  projects,
  isOwner = false,
  deletingProjectId = null,
  onOpenAddProject,
  onEditProject,
  onDeleteProject,
}: ProjectsSectionProps) {
  const { locale, ui } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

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
            {filteredProjects.map((project) => {
              const title = pickText(project.title, locale);
              return (
                <article key={project.id} className="glass-card project-card">
                  <button
                    type="button"
                    className="project-preview-wrap project-preview-trigger"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${ui.projects.detailsBtn}: ${title}`}
                  >
                    <img
                      src={project.previewImage}
                      alt={title}
                      className="project-preview-img"
                      loading="lazy"
                      width={800}
                      height={500}
                    />
                    <span className="project-year-badge">{project.year}</span>
                  </button>

                  <div className="project-body">
                    <div className="project-title-row">
                      <h3 className="project-title">{title}</h3>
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
                      <button
                        type="button"
                        className="btn btn-ghost project-details-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Eye size={14} aria-hidden="true" />
                        {ui.projects.detailsBtn}
                      </button>

                      {isOwner && (
                        <div className="project-owner-actions">
                          {onEditProject && (
                            <button
                              type="button"
                              className="btn btn-secondary project-owner-btn"
                              onClick={() => onEditProject(project)}
                            >
                              <Pencil size={13} aria-hidden="true" />
                              {ui.owner.editProjectBtn}
                            </button>
                          )}
                          {onDeleteProject && projects.length > 1 && (
                            <button
                              type="button"
                              className="btn btn-danger project-owner-btn"
                              disabled={deletingProjectId === project.id}
                              onClick={() => onDeleteProject(project.id)}
                              aria-label={`${ui.owner.deleteProjectBtn} ${title}`}
                            >
                              <Trash2 size={13} aria-hidden="true" />
                              {ui.owner.deleteProjectBtn}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
