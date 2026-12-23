"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  CheckCircle2,
  FileText,
  Lock,
  Pencil,
  Plus,
  Save,
  Upload,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { pickText } from "@/lib/portfolio";
import type { PortfolioData, ProjectItem } from "@/types/portfolio";

export type OwnerModalTab = "project" | "resume" | "contacts";

interface OwnerPanelModalProps {
  open: boolean;
  initialTab: OwnerModalTab;
  editingProject: ProjectItem | null;
  authenticated: boolean;
  configured: boolean;
  portfolio: PortfolioData;
  onClose: () => void;
  onAuthenticated: () => void;
  onPortfolioUpdated: (next: PortfolioData) => void;
}

const MAX_CLIENT_FILE_BYTES = 2 * 1024 * 1024;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read file."));
    };
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

function splitCommaList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function OwnerPanelModal({
  open,
  initialTab,
  editingProject,
  authenticated,
  configured,
  portfolio,
  onClose,
  onAuthenticated,
  onPortfolioUpdated,
}: OwnerPanelModalProps) {
  const { locale, ui } = useLanguage();
  const [tab, setTab] = useState<OwnerModalTab>(initialTab);

  // Login state
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Shared status
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    message: string;
    commitUrl?: string;
  } | null>(null);

  // Project form state (Create OR Edit)
  const [titleEn, setTitleEn] = useState("");
  const [titleUa, setTitleUa] = useState("");
  const [roleEn, setRoleEn] = useState("Frontend Developer");
  const [roleUa, setRoleUa] = useState("Frontend розробник");
  const [summaryEn, setSummaryEn] = useState("");
  const [summaryUa, setSummaryUa] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "nextjs",
    "react",
  ]);
  const [techStackText, setTechStackText] = useState(
    "Next.js, React 19, TypeScript"
  );
  const [liveUrl, setLiveUrl] = useState("https://");
  const [githubUrl, setGithubUrl] = useState("https://github.com/Art-Pasha/");
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);

  // Resume form state
  const [profileSummaryEn, setProfileSummaryEn] = useState(
    portfolio.profile.summary.en
  );
  const [profileSummaryUa, setProfileSummaryUa] = useState(
    portfolio.profile.summary.ua
  );
  const [techSkillsText, setTechSkillsText] = useState(
    portfolio.resume.techSkills.join(", ")
  );
  const [softSkillsEnText, setSoftSkillsEnText] = useState(
    portfolio.resume.softSkills.en.join(", ")
  );
  const [softSkillsUaText, setSoftSkillsUaText] = useState(
    portfolio.resume.softSkills.ua.join(", ")
  );

  // Contacts & photo form state
  const [email, setEmail] = useState(portfolio.contacts.email);
  const [phone, setPhone] = useState(portfolio.contacts.phone);
  const [telegram, setTelegram] = useState(portfolio.contacts.telegram);
  const [telegramHandle, setTelegramHandle] = useState(
    portfolio.contacts.telegramHandle
  );
  const [linkedin, setLinkedin] = useState(portfolio.contacts.linkedin);
  const [github, setGithub] = useState(portfolio.contacts.github);
  const [githubHandle, setGithubHandle] = useState(
    portfolio.contacts.githubHandle
  );
  const [locationEn, setLocationEn] = useState(portfolio.contacts.location.en);
  const [locationUa, setLocationUa] = useState(portfolio.contacts.location.ua);
  const [avatarDataUrl, setAvatarDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setError(null);
    setSuccess(null);

    if (editingProject) {
      setTitleEn(editingProject.title.en);
      setTitleUa(editingProject.title.ua);
      setRoleEn(editingProject.role.en);
      setRoleUa(editingProject.role.ua);
      setSummaryEn(editingProject.summary.en);
      setSummaryUa(editingProject.summary.ua);
      setSelectedCategories(editingProject.categories);
      setTechStackText(editingProject.techStack.join(", "));
      setLiveUrl(editingProject.liveUrl);
      setGithubUrl(editingProject.githubUrl);
      setYear(editingProject.year);
      setPreviewDataUrl(null);
    } else {
      setTitleEn("");
      setTitleUa("");
      setRoleEn("Frontend Developer");
      setRoleUa("Frontend розробник");
      setSummaryEn("");
      setSummaryUa("");
      setSelectedCategories(["nextjs", "react"]);
      setTechStackText("Next.js, React 19, TypeScript");
      setLiveUrl("https://");
      setGithubUrl("https://github.com/Art-Pasha/");
      setYear(String(new Date().getFullYear()));
      setPreviewDataUrl(null);
    }
  }, [initialTab, editingProject, open]);

  useEffect(() => {
    setProfileSummaryEn(portfolio.profile.summary.en);
    setProfileSummaryUa(portfolio.profile.summary.ua);
    setTechSkillsText(portfolio.resume.techSkills.join(", "));
    setSoftSkillsEnText(portfolio.resume.softSkills.en.join(", "));
    setSoftSkillsUaText(portfolio.resume.softSkills.ua.join(", "));
    setEmail(portfolio.contacts.email);
    setPhone(portfolio.contacts.phone);
    setTelegram(portfolio.contacts.telegram);
    setTelegramHandle(portfolio.contacts.telegramHandle);
    setLinkedin(portfolio.contacts.linkedin);
    setGithub(portfolio.contacts.github);
    setGithubHandle(portfolio.contacts.githubHandle);
    setLocationEn(portfolio.contacts.location.en);
    setLocationUa(portfolio.contacts.location.ua);
  }, [portfolio]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectableCategories = portfolio.projectCategories.filter(
    (c) => c.id !== "all"
  );

  function toggleCategory(id: string) {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleFileSelect(
    e: ChangeEvent<HTMLInputElement>,
    setter: (value: string | null) => void
  ) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setter(null);
      return;
    }
    if (file.size > MAX_CLIENT_FILE_BYTES) {
      setError("Image file is too large (maximum 2 MB).");
      e.target.value = "";
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setter(dataUrl);
    } catch {
      setError("Failed to read selected image file.");
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/owner/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setError(data.error || "Invalid password.");
        return;
      }
      setPassword("");
      onAuthenticated();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSubmitProject(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const techStack = splitCommaList(techStackText);
      const isEdit = Boolean(editingProject);

      const res = await fetch("/api/owner/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isEdit && editingProject
            ? {
                action: "update_project",
                payload: {
                  projectId: editingProject.id,
                  titleEn,
                  titleUa,
                  roleEn,
                  roleUa,
                  summaryEn,
                  summaryUa,
                  categories: selectedCategories,
                  techStack,
                  liveUrl,
                  githubUrl,
                  year,
                },
                previewImageDataUrl: previewDataUrl ?? undefined,
              }
            : {
                action: "create_project",
                payload: {
                  titleEn,
                  titleUa,
                  roleEn,
                  roleUa,
                  summaryEn,
                  summaryUa,
                  categories: selectedCategories,
                  techStack,
                  liveUrl,
                  githubUrl,
                  year,
                },
                previewImageDataUrl: previewDataUrl ?? undefined,
              }
        ),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "github" | "local";
        commitUrl?: string;
        portfolio?: PortfolioData;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.portfolio) {
        setError(data.error || "Could not save project.");
        return;
      }

      onPortfolioUpdated(data.portfolio);
      if (!isEdit) {
        setTitleEn("");
        setTitleUa("");
        setSummaryEn("");
        setSummaryUa("");
        setLiveUrl("https://");
        setGithubUrl("https://github.com/Art-Pasha/");
      }
      setPreviewDataUrl(null);
      setSuccess({
        message:
          data.mode === "github"
            ? ui.owner.publishedGitHub
            : ui.owner.publishedLocal,
        commitUrl: data.commitUrl,
      });
    } catch {
      setError("Network error while publishing project.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpdateResume(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/owner/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_resume",
          payload: {
            summaryEn: profileSummaryEn,
            summaryUa: profileSummaryUa,
            techSkills: splitCommaList(techSkillsText),
            softSkillsEn: splitCommaList(softSkillsEnText),
            softSkillsUa: splitCommaList(softSkillsUaText),
          },
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "github" | "local";
        commitUrl?: string;
        portfolio?: PortfolioData;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.portfolio) {
        setError(data.error || "Could not save resume.");
        return;
      }

      onPortfolioUpdated(data.portfolio);
      setSuccess({
        message:
          data.mode === "github"
            ? ui.owner.publishedGitHub
            : ui.owner.publishedLocal,
        commitUrl: data.commitUrl,
      });
    } catch {
      setError("Network error while saving resume.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpdateContacts(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/owner/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_contacts_and_photo",
          payload: {
            email,
            phone,
            telegram,
            telegramHandle,
            linkedin,
            github,
            githubHandle,
            locationEn,
            locationUa,
          },
          avatarImageDataUrl: avatarDataUrl ?? undefined,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "github" | "local";
        commitUrl?: string;
        portfolio?: PortfolioData;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.portfolio) {
        setError(data.error || "Could not save contacts.");
        return;
      }

      onPortfolioUpdated(data.portfolio);
      setAvatarDataUrl(null);
      setSuccess({
        message:
          data.mode === "github"
            ? ui.owner.publishedGitHub
            : ui.owner.publishedLocal,
        commitUrl: data.commitUrl,
      });
    } catch {
      setError("Network error while saving contacts.");
    } finally {
      setSubmitting(false);
    }
  }

  const activePreviewSrc = previewDataUrl ?? editingProject?.previewImage ?? null;

  return (
    <div
      className="owner-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={authenticated ? ui.owner.triggerPanel : ui.owner.modalLoginTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-card owner-modal">
        <div className="owner-modal-header">
          <div className="owner-modal-title-wrap">
            <Lock size={18} aria-hidden="true" />
            <h2 className="owner-modal-title">
              {authenticated ? ui.owner.triggerPanel : ui.owner.modalLoginTitle}
            </h2>
          </div>
          <button
            type="button"
            className="owner-icon-btn"
            onClick={onClose}
            aria-label={ui.owner.closeModal}
          >
            <X size={18} />
          </button>
        </div>

        <div className="owner-modal-body">
          {!authenticated ? (
            <form className="owner-form" onSubmit={handleLogin}>
              <p className="owner-hint">{ui.owner.modalLoginHint}</p>
              {!configured && (
                <p className="owner-alert owner-alert-warn">
                  {ui.owner.notConfiguredHint}
                </p>
              )}
              <label className="owner-field">
                <span>{ui.owner.passwordLabel}</span>
                <input
                  type="password"
                  className="owner-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={ui.owner.passwordPlaceholder}
                  autoFocus
                  required
                />
              </label>
              {error && (
                <p className="owner-alert owner-alert-error" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={authLoading}
              >
                {authLoading ? ui.owner.loggingIn : ui.owner.loginSubmit}
              </button>
            </form>
          ) : (
            <>
              <div className="owner-tabs owner-tabs-3" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "project"}
                  className="owner-tab"
                  onClick={() => {
                    setTab("project");
                    setError(null);
                    setSuccess(null);
                  }}
                >
                  {editingProject ? (
                    <Pencil size={14} aria-hidden="true" />
                  ) : (
                    <Plus size={14} aria-hidden="true" />
                  )}
                  {editingProject
                    ? ui.owner.tabEditProject
                    : ui.owner.tabNewProject}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "resume"}
                  className="owner-tab"
                  onClick={() => {
                    setTab("resume");
                    setError(null);
                    setSuccess(null);
                  }}
                >
                  <FileText size={14} aria-hidden="true" />
                  {ui.owner.tabResume}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "contacts"}
                  className="owner-tab"
                  onClick={() => {
                    setTab("contacts");
                    setError(null);
                    setSuccess(null);
                  }}
                >
                  <Save size={14} aria-hidden="true" />
                  {ui.owner.tabContactsPhoto}
                </button>
              </div>

              {error && (
                <p className="owner-alert owner-alert-error" role="alert">
                  {error}
                </p>
              )}
              {success && (
                <div className="owner-alert owner-alert-success" role="status">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <div>
                    <span>{success.message}</span>
                    {success.commitUrl && (
                      <>
                        {" "}
                        <a
                          href={success.commitUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="owner-commit-link"
                        >
                          {ui.owner.viewCommit}
                        </a>
                      </>
                    )}
                  </div>
                </div>
              )}

              {tab === "project" && (
                <form className="owner-form" onSubmit={handleSubmitProject}>
                  <div className="owner-row-2">
                    <label className="owner-field">
                      <span>{ui.owner.fieldTitleEn}</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={titleEn}
                        onChange={(e) => setTitleEn(e.target.value)}
                        placeholder="e.g. TaskFlow"
                        required
                      />
                    </label>
                    <label className="owner-field">
                      <span>{ui.owner.fieldTitleUa}</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={titleUa}
                        onChange={(e) => setTitleUa(e.target.value)}
                        placeholder="TaskFlow"
                      />
                    </label>
                  </div>

                  <div className="owner-row-2">
                    <label className="owner-field">
                      <span>{ui.owner.fieldRoleEn}</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={roleEn}
                        onChange={(e) => setRoleEn(e.target.value)}
                        required
                      />
                    </label>
                    <label className="owner-field">
                      <span>{ui.owner.fieldRoleUa}</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={roleUa}
                        onChange={(e) => setRoleUa(e.target.value)}
                      />
                    </label>
                  </div>

                  <label className="owner-field">
                    <span>{ui.owner.fieldSummaryEn}</span>
                    <textarea
                      className="owner-textarea"
                      rows={3}
                      value={summaryEn}
                      onChange={(e) => setSummaryEn(e.target.value)}
                      required
                    />
                  </label>

                  <label className="owner-field">
                    <span>{ui.owner.fieldSummaryUa}</span>
                    <textarea
                      className="owner-textarea"
                      rows={3}
                      value={summaryUa}
                      onChange={(e) => setSummaryUa(e.target.value)}
                    />
                  </label>

                  <div className="owner-field">
                    <span>{ui.owner.fieldCategories}</span>
                    <div className="owner-checks">
                      {selectableCategories.map((cat) => (
                        <label key={cat.id} className="owner-check-pill">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(cat.id)}
                            onChange={() => toggleCategory(cat.id)}
                          />
                          <span>{pickText(cat.label, locale)}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="owner-row-2">
                    <label className="owner-field">
                      <span>{ui.owner.fieldTechStack}</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={techStackText}
                        onChange={(e) => setTechStackText(e.target.value)}
                        required
                      />
                    </label>
                    <label className="owner-field">
                      <span>{ui.owner.fieldYear}</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="owner-row-2">
                    <label className="owner-field">
                      <span>{ui.owner.fieldLiveUrl}</span>
                      <input
                        type="url"
                        className="owner-input"
                        value={liveUrl}
                        onChange={(e) => setLiveUrl(e.target.value)}
                        required
                      />
                    </label>
                    <label className="owner-field">
                      <span>{ui.owner.fieldGithubUrl}</span>
                      <input
                        type="url"
                        className="owner-input"
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        required
                      />
                    </label>
                  </div>

                  <label className="owner-field">
                    <span>{ui.owner.fieldPreviewImage}</span>
                    <div className="owner-upload-box">
                      <Upload size={16} aria-hidden="true" />
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => handleFileSelect(e, setPreviewDataUrl)}
                      />
                    </div>
                    <small className="owner-hint">{ui.owner.uploadHint}</small>
                  </label>

                  {activePreviewSrc && (
                    <div className="owner-preview-box">
                      <img
                        src={activePreviewSrc}
                        alt="Project preview"
                        className="owner-preview-img"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {editingProject ? (
                      <Save size={16} aria-hidden="true" />
                    ) : (
                      <Plus size={16} aria-hidden="true" />
                    )}
                    {submitting
                      ? ui.owner.publishing
                      : editingProject
                        ? ui.owner.saveProjectBtn
                        : ui.owner.publishProjectBtn}
                  </button>
                </form>
              )}

              {tab === "resume" && (
                <form className="owner-form" onSubmit={handleUpdateResume}>
                  <label className="owner-field">
                    <span>{ui.owner.fieldProfileSummaryEn}</span>
                    <textarea
                      className="owner-textarea"
                      rows={4}
                      value={profileSummaryEn}
                      onChange={(e) => setProfileSummaryEn(e.target.value)}
                      required
                    />
                  </label>

                  <label className="owner-field">
                    <span>{ui.owner.fieldProfileSummaryUa}</span>
                    <textarea
                      className="owner-textarea"
                      rows={4}
                      value={profileSummaryUa}
                      onChange={(e) => setProfileSummaryUa(e.target.value)}
                    />
                  </label>

                  <label className="owner-field">
                    <span>{ui.owner.fieldTechSkills}</span>
                    <textarea
                      className="owner-textarea"
                      rows={3}
                      value={techSkillsText}
                      onChange={(e) => setTechSkillsText(e.target.value)}
                      required
                    />
                  </label>

                  <label className="owner-field">
                    <span>{ui.owner.fieldSoftSkillsEn}</span>
                    <input
                      type="text"
                      className="owner-input"
                      value={softSkillsEnText}
                      onChange={(e) => setSoftSkillsEnText(e.target.value)}
                      required
                    />
                  </label>

                  <label className="owner-field">
                    <span>{ui.owner.fieldSoftSkillsUa}</span>
                    <input
                      type="text"
                      className="owner-input"
                      value={softSkillsUaText}
                      onChange={(e) => setSoftSkillsUaText(e.target.value)}
                    />
                  </label>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    <Save size={16} aria-hidden="true" />
                    {submitting ? ui.owner.publishing : ui.owner.saveResumeBtn}
                  </button>
                </form>
              )}

              {tab === "contacts" && (
                <form className="owner-form" onSubmit={handleUpdateContacts}>
                  <div className="owner-avatar-preview-row">
                    <img
                      src={avatarDataUrl ?? portfolio.profile.avatar}
                      alt="Profile avatar preview"
                      className="owner-avatar-thumb"
                    />
                    <label className="owner-field" style={{ flex: 1 }}>
                      <span>{ui.owner.fieldAvatarImage}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => handleFileSelect(e, setAvatarDataUrl)}
                      />
                    </label>
                  </div>

                  <div className="owner-row-2">
                    <label className="owner-field">
                      <span>{ui.contacts.email}</span>
                      <input
                        type="email"
                        className="owner-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </label>
                    <label className="owner-field">
                      <span>{ui.contacts.phone}</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </label>
                  </div>

                  <div className="owner-row-2">
                    <label className="owner-field">
                      <span>Telegram URL</span>
                      <input
                        type="url"
                        className="owner-input"
                        value={telegram}
                        onChange={(e) => setTelegram(e.target.value)}
                        required
                      />
                    </label>
                    <label className="owner-field">
                      <span>Telegram Handle</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={telegramHandle}
                        onChange={(e) => setTelegramHandle(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="owner-row-2">
                    <label className="owner-field">
                      <span>GitHub URL</span>
                      <input
                        type="url"
                        className="owner-input"
                        value={github}
                        onChange={(e) => setGithub(e.target.value)}
                        required
                      />
                    </label>
                    <label className="owner-field">
                      <span>GitHub Handle</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={githubHandle}
                        onChange={(e) => setGithubHandle(e.target.value)}
                      />
                    </label>
                  </div>

                  <label className="owner-field">
                    <span>LinkedIn URL</span>
                    <input
                      type="url"
                      className="owner-input"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      required
                    />
                  </label>

                  <div className="owner-row-2">
                    <label className="owner-field">
                      <span>Location (EN)</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={locationEn}
                        onChange={(e) => setLocationEn(e.target.value)}
                      />
                    </label>
                    <label className="owner-field">
                      <span>Локація (UA)</span>
                      <input
                        type="text"
                        className="owner-input"
                        value={locationUa}
                        onChange={(e) => setLocationUa(e.target.value)}
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    <Save size={16} aria-hidden="true" />
                    {submitting
                      ? ui.owner.publishing
                      : ui.owner.saveContactsBtn}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
