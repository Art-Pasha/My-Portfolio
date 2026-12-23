import { validatePortfolioData } from "@/lib/portfolio";
import type { PortfolioData, ProjectItem } from "@/types/portfolio";

export const MAX_UPLOAD_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

const ALLOWED_IMAGE_MIMES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function matchesImageMagicBytes(buffer: Buffer, ext: string): boolean {
  if (ext === "png") {
    return (
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (ext === "jpg") {
    return (
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff
    );
  }
  if (ext === "webp") {
    return (
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
}

function assertSafeHttpsUrl(raw: string, label: string, hostFilter?: string): string {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`${label} must be a valid https:// URL.`);
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`${label} must start with https://`);
  }
  if (hostFilter && parsed.hostname.toLowerCase() !== hostFilter) {
    throw new Error(`${label} must point to https://${hostFilter}/`);
  }
  return parsed.toString();
}

export interface ParsedUploadedImage {
  mime: string;
  ext: string;
  buffer: Buffer;
}

export interface CreateProjectInput {
  titleEn: string;
  titleUa?: string;
  roleEn: string;
  roleUa?: string;
  summaryEn: string;
  summaryUa?: string;
  categories: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  year?: string;
  featured?: boolean;
  previewImagePath?: string;
}

export interface UpdateProjectInput extends CreateProjectInput {
  projectId: string;
}

export interface UpdateResumeInput {
  summaryEn: string;
  summaryUa?: string;
  techSkills: string[];
  softSkillsEn: string[];
  softSkillsUa?: string[];
}

export interface UpdateContactsInput {
  email: string;
  phone: string;
  telegram: string;
  telegramHandle: string;
  linkedin: string;
  github: string;
  githubHandle: string;
  locationEn: string;
  locationUa: string;
}

export function parseUploadedImageDataUrl(
  dataUrl: string,
  maxBytes: number = MAX_UPLOAD_IMAGE_BYTES
): ParsedUploadedImage {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(
    dataUrl.trim()
  );
  if (!match) {
    throw new Error("Invalid image upload format. Expected base64 image data URL.");
  }

  const mime = match[1].toLowerCase();
  const ext = ALLOWED_IMAGE_MIMES[mime];
  if (!ext) {
    throw new Error(
      "Unsupported image format. Allowed raster images: PNG, JPG, WEBP."
    );
  }

  const buffer = Buffer.from(match[2].replace(/\s+/g, ""), "base64");
  if (buffer.length === 0) {
    throw new Error("Uploaded image is empty.");
  }
  if (buffer.length > maxBytes) {
    throw new Error("Image file is too large (maximum 2 MB).");
  }
  if (!matchesImageMagicBytes(buffer, ext)) {
    throw new Error("Image file content does not match its declared format.");
  }

  return { mime, ext, buffer };
}

export function slugifyProjectId(title: string, existingIds: Set<string>): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";

  if (!existingIds.has(base)) return base;

  let counter = 2;
  while (existingIds.has(`${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}

export function applyCreateProject(
  current: PortfolioData,
  input: CreateProjectInput,
  resolvedPreviewPath: string
): { data: PortfolioData; project: ProjectItem } {
  const titleEn = input.titleEn.trim();
  const titleUa = (input.titleUa?.trim() || titleEn).trim();
  const roleEn = input.roleEn.trim();
  const roleUa = (input.roleUa?.trim() || roleEn).trim();
  const summaryEn = input.summaryEn.trim();
  const summaryUa = (input.summaryUa?.trim() || summaryEn).trim();
  const liveUrl = input.liveUrl.trim();
  const githubUrl = input.githubUrl.trim();
  const year = input.year?.trim() || String(new Date().getFullYear());

  if (!titleEn) throw new Error("Project title (EN) is required.");
  if (!roleEn) throw new Error("Project role is required.");
  if (!summaryEn) throw new Error("Project description is required.");
  assertSafeHttpsUrl(liveUrl, "Live URL");
  assertSafeHttpsUrl(githubUrl, "GitHub URL", "github.com");

  const validCategoryIds = new Set(
    current.projectCategories.map((c) => c.id).filter((id) => id !== "all")
  );
  const categories = Array.from(
    new Set(input.categories.filter((c) => validCategoryIds.has(c)))
  );
  if (categories.length === 0) {
    throw new Error("Select at least one valid project category.");
  }

  const techStack = Array.from(
    new Set(input.techStack.map((t) => t.trim()).filter(Boolean))
  );
  if (techStack.length === 0) {
    throw new Error("Provide at least one technology in tech stack.");
  }

  const existingIds = new Set(current.projects.map((p) => p.id));
  const id = slugifyProjectId(titleEn, existingIds);

  const project: ProjectItem = {
    id,
    title: { en: titleEn, ua: titleUa },
    role: { en: roleEn, ua: roleUa },
    summary: { en: summaryEn, ua: summaryUa },
    categories,
    techStack,
    liveUrl,
    githubUrl,
    previewImage: resolvedPreviewPath,
    featured: Boolean(input.featured),
    year,
  };

  const next: PortfolioData = {
    ...current,
    projects: [project, ...current.projects],
  };

  const errors = validatePortfolioData(next);
  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  return { data: next, project };
}

export function applyUpdateProject(
  current: PortfolioData,
  input: UpdateProjectInput,
  newPreviewPath?: string
): { data: PortfolioData; project: ProjectItem } {
  const existing = current.projects.find((p) => p.id === input.projectId);
  if (!existing) {
    throw new Error("Project not found.");
  }

  const titleEn = input.titleEn.trim();
  const titleUa = (input.titleUa?.trim() || titleEn).trim();
  const roleEn = input.roleEn.trim();
  const roleUa = (input.roleUa?.trim() || roleEn).trim();
  const summaryEn = input.summaryEn.trim();
  const summaryUa = (input.summaryUa?.trim() || summaryEn).trim();
  const liveUrl = input.liveUrl.trim();
  const githubUrl = input.githubUrl.trim();
  const year = input.year?.trim() || existing.year;

  if (!titleEn) throw new Error("Project title (EN) is required.");
  if (!roleEn) throw new Error("Project role is required.");
  if (!summaryEn) throw new Error("Project description is required.");
  assertSafeHttpsUrl(liveUrl, "Live URL");
  assertSafeHttpsUrl(githubUrl, "GitHub URL", "github.com");

  const validCategoryIds = new Set(
    current.projectCategories.map((c) => c.id).filter((id) => id !== "all")
  );
  const categories = Array.from(
    new Set(input.categories.filter((c) => validCategoryIds.has(c)))
  );
  if (categories.length === 0) {
    throw new Error("Select at least one valid project category.");
  }

  const techStack = Array.from(
    new Set(input.techStack.map((t) => t.trim()).filter(Boolean))
  );
  if (techStack.length === 0) {
    throw new Error("Provide at least one technology in tech stack.");
  }

  const updatedProject: ProjectItem = {
    ...existing,
    title: { en: titleEn, ua: titleUa },
    role: { en: roleEn, ua: roleUa },
    summary: { en: summaryEn, ua: summaryUa },
    categories,
    techStack,
    liveUrl,
    githubUrl,
    previewImage: newPreviewPath ?? existing.previewImage,
    year,
  };

  const next: PortfolioData = {
    ...current,
    projects: current.projects.map((p) =>
      p.id === existing.id ? updatedProject : p
    ),
  };

  const errors = validatePortfolioData(next);
  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  return { data: next, project: updatedProject };
}

export function applyUpdateResume(
  current: PortfolioData,
  input: UpdateResumeInput
): PortfolioData {
  const summaryEn = input.summaryEn.trim();
  const summaryUa = (input.summaryUa?.trim() || summaryEn).trim();
  if (!summaryEn) throw new Error("Summary (EN) is required.");

  const techSkills = Array.from(
    new Set(input.techSkills.map((s) => s.trim()).filter(Boolean))
  );
  if (techSkills.length === 0) {
    throw new Error("Provide at least one technical skill.");
  }

  const softSkillsEn = Array.from(
    new Set(input.softSkillsEn.map((s) => s.trim()).filter(Boolean))
  );
  if (softSkillsEn.length === 0) {
    throw new Error("Provide at least one soft skill.");
  }
  const softSkillsUaRaw = Array.from(
    new Set((input.softSkillsUa ?? []).map((s) => s.trim()).filter(Boolean))
  );
  const softSkillsUa =
    softSkillsUaRaw.length > 0 ? softSkillsUaRaw : softSkillsEn;

  const next: PortfolioData = {
    ...current,
    profile: {
      ...current.profile,
      summary: { en: summaryEn, ua: summaryUa },
    },
    resume: {
      ...current.resume,
      techSkills,
      softSkills: {
        en: softSkillsEn,
        ua: softSkillsUa,
      },
    },
  };

  const errors = validatePortfolioData(next);
  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  return next;
}

export function applyDeleteProject(
  current: PortfolioData,
  projectId: string
): PortfolioData {
  const exists = current.projects.some((p) => p.id === projectId);
  if (!exists) {
    throw new Error("Project not found.");
  }
  if (current.projects.length <= 1) {
    throw new Error("At least one project must remain in the portfolio.");
  }

  const next: PortfolioData = {
    ...current,
    projects: current.projects.filter((p) => p.id !== projectId),
  };

  const errors = validatePortfolioData(next);
  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  return next;
}

export function applyUpdateContactsAndPhoto(
  current: PortfolioData,
  input: UpdateContactsInput,
  newAvatarPath?: string
): PortfolioData {
  const email = input.email.trim();
  const phone = input.phone.trim();
  const telegram = input.telegram.trim();
  const telegramHandle = input.telegramHandle.trim();
  const linkedin = input.linkedin.trim();
  const github = input.github.trim();
  const githubHandle = input.githubHandle.trim();
  const locationEn = input.locationEn.trim();
  const locationUa = input.locationUa.trim() || locationEn;

  if (!email.includes("@")) throw new Error("Valid email is required.");
  if (!phone) throw new Error("Phone number is required.");
  assertSafeHttpsUrl(telegram, "Telegram URL");
  assertSafeHttpsUrl(linkedin, "LinkedIn URL");
  assertSafeHttpsUrl(github, "GitHub URL", "github.com");

  const next: PortfolioData = {
    ...current,
    profile: {
      ...current.profile,
      avatar: newAvatarPath ?? current.profile.avatar,
      location: {
        en: locationEn || current.profile.location.en,
        ua: locationUa || current.profile.location.ua,
      },
    },
    contacts: {
      email,
      phone,
      telegram,
      telegramHandle: telegramHandle || current.contacts.telegramHandle,
      linkedin,
      github,
      githubHandle: githubHandle || current.contacts.githubHandle,
      location: {
        en: locationEn || current.contacts.location.en,
        ua: locationUa || current.contacts.location.ua,
      },
    },
  };

  const errors = validatePortfolioData(next);
  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  return next;
}
