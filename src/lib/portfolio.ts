import rawPortfolio from "@content/portfolio.json";
import type { Locale, LocalizedText, PortfolioData, ProjectItem } from "@/types/portfolio";

export function getPortfolioData(): PortfolioData {
  return rawPortfolio as PortfolioData;
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en;
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  categoryId: string
): ProjectItem[] {
  if (!categoryId || categoryId === "all") {
    return projects;
  }
  return projects.filter((project) => project.categories.includes(categoryId));
}

export function formatPhoneHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function validatePortfolioData(data: PortfolioData): string[] {
  const errors: string[] = [];

  if (!data.profile.name.en.trim() || !data.profile.name.ua.trim()) {
    errors.push("Profile name must be provided for both en and ua.");
  }
  if (!data.profile.avatar.trim()) {
    errors.push("Profile avatar path is required.");
  }
  if (!data.contacts.email.includes("@")) {
    errors.push("Contacts email must be a valid email address.");
  }

  const validCategoryIds = new Set(data.projectCategories.map((c) => c.id));
  if (!validCategoryIds.has("all")) {
    errors.push("Project categories must include an 'all' category.");
  }

  if (data.projects.length === 0) {
    errors.push("At least one project must be listed.");
  }

  const seenIds = new Set<string>();
  for (const project of data.projects) {
    if (seenIds.has(project.id)) {
      errors.push(`Duplicate project id: ${project.id}`);
    }
    seenIds.add(project.id);

    if (!project.title.en.trim() || !project.title.ua.trim()) {
      errors.push(`Project ${project.id} is missing localized title.`);
    }
    if (!project.summary.en.trim() || !project.summary.ua.trim()) {
      errors.push(`Project ${project.id} is missing localized summary.`);
    }
    if (!project.liveUrl.startsWith("https://")) {
      errors.push(`Project ${project.id} liveUrl must start with https://`);
    }
    if (!project.githubUrl.startsWith("https://github.com/")) {
      errors.push(`Project ${project.id} githubUrl must point to github.com`);
    }
    if (!project.previewImage.trim()) {
      errors.push(`Project ${project.id} is missing previewImage.`);
    }
    for (const cat of project.categories) {
      if (!validCategoryIds.has(cat)) {
        errors.push(`Project ${project.id} references unknown category: ${cat}`);
      }
    }
  }

  return errors;
}
