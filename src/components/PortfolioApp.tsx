"use client";

import { useEffect, useState } from "react";
import { FileText, LogOut, Plus, Settings2 } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { ContactsSection } from "@/components/ContactsSection";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import {
  OwnerPanelModal,
  type OwnerModalTab,
} from "@/components/OwnerPanelModal";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResumeSection } from "@/components/ResumeSection";
import type { PortfolioData, ProjectItem } from "@/types/portfolio";

interface PortfolioAppProps {
  data: PortfolioData;
}

function PortfolioShell({ initialData }: { initialData: PortfolioData }) {
  const { ui } = useLanguage();
  const [portfolio, setPortfolio] = useState<PortfolioData>(initialData);
  const [authenticated, setAuthenticated] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<OwnerModalTab>("project");
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null
  );
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(
    null
  );
  const [ownerBanner, setOwnerBanner] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/owner/session", { cache: "no-store" })
      .then((res) => res.json())
      .then((info: { authenticated?: boolean; configured?: boolean }) => {
        if (!active) return;
        setAuthenticated(Boolean(info.authenticated));
        if (typeof info.configured === "boolean") {
          setConfigured(info.configured);
        }
      })
      .catch(() => {
        // Ignore silent status check errors
      });
    return () => {
      active = false;
    };
  }, []);

  function openModal(tab: OwnerModalTab, projectToEdit: ProjectItem | null = null) {
    setEditingProject(projectToEdit);
    setModalTab(tab);
    setModalOpen(true);
  }

  async function handleLogout() {
    await fetch("/api/owner/session", { method: "DELETE" });
    setAuthenticated(false);
    setModalOpen(false);
    setEditingProject(null);
    setOwnerBanner(null);
  }

  async function handleDeleteProject(projectId: string) {
    if (!window.confirm(ui.owner.deleteConfirm)) return;
    setDeletingProjectId(projectId);
    setOwnerBanner(null);
    try {
      const res = await fetch("/api/owner/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete_project", projectId }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "github" | "local";
        portfolio?: PortfolioData;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.portfolio) {
        setOwnerBanner(data.error || "Could not delete project.");
        return;
      }
      setPortfolio(data.portfolio);
      setOwnerBanner(
        data.mode === "github"
          ? ui.owner.publishedGitHub
          : ui.owner.publishedLocal
      );
    } catch {
      setOwnerBanner("Network error while deleting project.");
    } finally {
      setDeletingProjectId(null);
    }
  }

  return (
    <>
      <div className="page-backdrop" aria-hidden="true" />
      {authenticated && (
        <div className="owner-bar">
          <div className="container owner-bar-inner">
            <span className="owner-bar-badge">{ui.owner.barBadge}</span>
            <div className="owner-bar-actions">
              <button
                type="button"
                className="btn btn-primary owner-bar-btn"
                onClick={() => openModal("project", null)}
              >
                <Plus size={14} aria-hidden="true" />
                {ui.owner.addProjectBtn}
              </button>
              <button
                type="button"
                className="btn btn-secondary owner-bar-btn"
                onClick={() => openModal("resume", null)}
              >
                <FileText size={14} aria-hidden="true" />
                {ui.owner.editResumeBtn}
              </button>
              <button
                type="button"
                className="btn btn-secondary owner-bar-btn"
                onClick={() => openModal("contacts", null)}
              >
                <Settings2 size={14} aria-hidden="true" />
                {ui.owner.editProfileBtn}
              </button>
              <button
                type="button"
                className="btn btn-ghost owner-bar-btn"
                onClick={handleLogout}
              >
                <LogOut size={14} aria-hidden="true" />
                {ui.owner.logoutBtn}
              </button>
            </div>
          </div>
          {ownerBanner && (
            <div className="container owner-bar-notice" role="status">
              {ownerBanner}
            </div>
          )}
        </div>
      )}

      <Header profile={portfolio.profile} />
      <main>
        <AboutSection
          profile={portfolio.profile}
          pdfButton={<DownloadPdfButton data={portfolio} variant="secondary" />}
        />
        <ResumeSection
          resume={portfolio.resume}
          pdfButton={<DownloadPdfButton data={portfolio} variant="primary" />}
        />
        <ProjectsSection
          categories={portfolio.projectCategories}
          projects={portfolio.projects}
          isOwner={authenticated}
          deletingProjectId={deletingProjectId}
          onOpenAddProject={() => openModal("project", null)}
          onEditProject={(project) => openModal("project", project)}
          onDeleteProject={handleDeleteProject}
        />
        <ContactsSection contacts={portfolio.contacts} />
      </main>
      <Footer
        profile={portfolio.profile}
        isOwner={authenticated}
        onOpenOwner={() => openModal("project", null)}
      />

      <OwnerPanelModal
        open={modalOpen}
        initialTab={modalTab}
        editingProject={editingProject}
        authenticated={authenticated}
        configured={configured}
        portfolio={portfolio}
        onClose={() => {
          setModalOpen(false);
          setEditingProject(null);
        }}
        onAuthenticated={() => setAuthenticated(true)}
        onPortfolioUpdated={(next) => setPortfolio(next)}
      />
    </>
  );
}

export function PortfolioApp({ data }: PortfolioAppProps) {
  return (
    <LanguageProvider>
      <PortfolioShell initialData={data} />
    </LanguageProvider>
  );
}
