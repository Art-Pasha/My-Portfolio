import type { Locale } from "@/types/portfolio";

export interface UiStrings {
  nav: {
    about: string;
    resume: string;
    projects: string;
    contacts: string;
    menuOpen: string;
    menuClose: string;
    switchLanguage: string;
  };
  hero: {
    eyebrow: string;
    viewProjects: string;
    contactMe: string;
    highlightsTitle: string;
  };
  resume: {
    eyebrow: string;
    title: string;
    subtitle: string;
    techSkills: string;
    softSkills: string;
    education: string;
    languages: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveDemo: string;
    sourceCode: string;
    emptyState: string;
    filterLabel: string;
  };
  contacts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    telegram: string;
    linkedin: string;
    github: string;
    location: string;
  };
  pdf: {
    downloadButton: string;
    generating: string;
    error: string;
    sectionSummary: string;
    sectionTechSkills: string;
    sectionSoftSkills: string;
    sectionProjects: string;
    sectionEducation: string;
    sectionLanguages: string;
    sectionContacts: string;
    liveLabel: string;
    repoLabel: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
  owner: {
    triggerLogin: string;
    triggerPanel: string;
    barBadge: string;
    addProjectBtn: string;
    editProfileBtn: string;
    logoutBtn: string;
    modalLoginTitle: string;
    modalLoginHint: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    loginSubmit: string;
    loggingIn: string;
    tabNewProject: string;
    tabContactsPhoto: string;
    fieldTitleEn: string;
    fieldTitleUa: string;
    fieldRoleEn: string;
    fieldRoleUa: string;
    fieldSummaryEn: string;
    fieldSummaryUa: string;
    fieldCategories: string;
    fieldTechStack: string;
    fieldLiveUrl: string;
    fieldGithubUrl: string;
    fieldYear: string;
    fieldPreviewImage: string;
    fieldAvatarImage: string;
    uploadHint: string;
    publishProjectBtn: string;
    saveContactsBtn: string;
    publishing: string;
    publishedGitHub: string;
    publishedLocal: string;
    deleteProjectBtn: string;
    deleteConfirm: string;
    closeModal: string;
    viewCommit: string;
    notConfiguredHint: string;
  };
}

export const UI_DICTIONARY: Record<Locale, UiStrings> = {
  en: {
    nav: {
      about: "About",
      resume: "Resume",
      projects: "Projects",
      contacts: "Contacts",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      switchLanguage: "Language switcher",
    },
    hero: {
      eyebrow: "Portfolio & Resume",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      highlightsTitle: "Key Strengths",
    },
    resume: {
      eyebrow: "Experience & Skills",
      title: "Resume",
      subtitle:
        "Core technologies, soft skills, education, and languages — synced directly with the downloadable PDF resume.",
      techSkills: "Tech Skills",
      softSkills: "Soft Skills",
      education: "Education",
      languages: "Languages",
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Projects",
      subtitle:
        "Filter by category to explore full-stack apps, Next.js projects, React SPAs, and collaborative team work.",
      liveDemo: "Live Site",
      sourceCode: "GitHub",
      emptyState: "No projects found in this category yet.",
      filterLabel: "Filter projects by category",
    },
    contacts: {
      eyebrow: "Get in Touch",
      title: "Contacts",
      subtitle:
        "Available for Junior Frontend / Fullstack roles, interviews, and collaboration. Reach out via any channel below.",
      email: "Email",
      phone: "Phone",
      telegram: "Telegram",
      linkedin: "LinkedIn",
      github: "GitHub",
      location: "Location",
    },
    pdf: {
      downloadButton: "Download ATS Resume PDF",
      generating: "Generating PDF...",
      error: "Could not generate PDF. Please try again.",
      sectionSummary: "PROFESSIONAL SUMMARY",
      sectionTechSkills: "TECHNICAL SKILLS",
      sectionSoftSkills: "SOFT SKILLS",
      sectionProjects: "PROJECT EXPERIENCE",
      sectionEducation: "EDUCATION",
      sectionLanguages: "LANGUAGES",
      sectionContacts: "CONTACT INFORMATION",
      liveLabel: "Live Demo",
      repoLabel: "GitHub",
    },
    footer: {
      builtWith: "Built with Next.js & TypeScript • BB 2021 Pink & Mint Edition",
      rights: "All rights reserved.",
    },
    owner: {
      triggerLogin: "Owner",
      triggerPanel: "Owner Panel",
      barBadge: "Owner Mode Active",
      addProjectBtn: "+ Add Project",
      editProfileBtn: "Contacts & Photo",
      logoutBtn: "Log out",
      modalLoginTitle: "Owner Sign In",
      modalLoginHint:
        "Sign in with your owner password to add/remove projects, update contacts, or replace your profile photo.",
      passwordLabel: "Owner Password",
      passwordPlaceholder: "Enter ADMIN_PASSWORD",
      loginSubmit: "Sign In",
      loggingIn: "Signing in...",
      tabNewProject: "New Project",
      tabContactsPhoto: "Contacts & Photo",
      fieldTitleEn: "Project Title (EN) *",
      fieldTitleUa: "Project Title (UA)",
      fieldRoleEn: "Your Role (EN) *",
      fieldRoleUa: "Your Role (UA)",
      fieldSummaryEn: "Description (EN) *",
      fieldSummaryUa: "Description (UA)",
      fieldCategories: "Categories *",
      fieldTechStack: "Tech Stack (comma-separated) *",
      fieldLiveUrl: "Live Site URL (https://...) *",
      fieldGithubUrl: "GitHub Repo URL (https://github.com/...) *",
      fieldYear: "Year",
      fieldPreviewImage: "Project Preview Image (PNG, JPG, WEBP, SVG — max 2 MB)",
      fieldAvatarImage: "Profile Photo (JPG, PNG, WEBP — max 2 MB)",
      uploadHint: "Optional: if not chosen, a default preview is used.",
      publishProjectBtn: "Publish Project Card",
      saveContactsBtn: "Save & Publish",
      publishing: "Publishing...",
      publishedGitHub:
        "Published to GitHub! Vercel will update the live site for everyone in ~40 seconds.",
      publishedLocal:
        "Saved locally to content/portfolio.json! Commit & push when ready.",
      deleteProjectBtn: "Delete",
      deleteConfirm: "Delete this project card from your portfolio?",
      closeModal: "Close",
      viewCommit: "View GitHub Commit",
      notConfiguredHint:
        "Set ADMIN_PASSWORD and GITHUB_TOKEN in Vercel Environment Variables (see README.md).",
    },
  },
  ua: {
    nav: {
      about: "Про мене",
      resume: "Резюме",
      projects: "Проєкти",
      contacts: "Контакти",
      menuOpen: "Відкрити меню",
      menuClose: "Закрити меню",
      switchLanguage: "Перемикач мови",
    },
    hero: {
      eyebrow: "Портфоліо та резюме",
      viewProjects: "Дивитись проєкти",
      contactMe: "Зв'язатися",
      highlightsTitle: "Ключові переваги",
    },
    resume: {
      eyebrow: "Досвід та навички",
      title: "Резюме",
      subtitle:
        "Технічні навички, soft skills, освіта та мови — синхронізовані напряму з PDF-версією резюме.",
      techSkills: "Технічні навички",
      softSkills: "Soft Skills",
      education: "Освіта",
      languages: "Мови",
    },
    projects: {
      eyebrow: "Вибрані роботи",
      title: "Проєкти",
      subtitle:
        "Фільтруйте за категоріями, щоб переглянути full-stack застосунки, проєкти на Next.js, React та командні роботи.",
      liveDemo: "Живий сайт",
      sourceCode: "GitHub",
      emptyState: "У цій категорії поки немає проєктів.",
      filterLabel: "Фільтрація проєктів за категоріями",
    },
    contacts: {
      eyebrow: "Зв'язок зі мною",
      title: "Контакти",
      subtitle:
        "Відкритий до пропозицій на позицію Junior Frontend / Fullstack, співбесід та співпраці. Пишіть у зручний месенджер або на пошту.",
      email: "Електронна пошта",
      phone: "Телефон",
      telegram: "Telegram",
      linkedin: "LinkedIn",
      github: "GitHub",
      location: "Локація",
    },
    pdf: {
      downloadButton: "Завантажити ATS-резюме PDF",
      generating: "Генерація PDF...",
      error: "Не вдалося створити PDF. Спробуйте ще раз.",
      sectionSummary: "ПРОФЕСІЙНИЙ ПРОФІЛЬ",
      sectionTechSkills: "ТЕХНІЧНІ НАВИЧКИ",
      sectionSoftSkills: "SOFT SKILLS",
      sectionProjects: "ДОСВІД У ПРОЄКТАХ",
      sectionEducation: "ОСВІТА",
      sectionLanguages: "МОВИ",
      sectionContacts: "КОНТАКТИ",
      liveLabel: "Живий сайт",
      repoLabel: "GitHub",
    },
    footer: {
      builtWith: "Створено на Next.js та TypeScript • Палітра ББ 2021",
      rights: "Усі права захищено.",
    },
    owner: {
      triggerLogin: "Власник",
      triggerPanel: "Панель власника",
      barBadge: "Режим власника активний",
      addProjectBtn: "+ Додати проєкт",
      editProfileBtn: "Контакти і фото",
      logoutBtn: "Вийти",
      modalLoginTitle: "Вхід для власника",
      modalLoginHint:
        "Введіть пароль власника, щоб додавати/видаляти проєкти, змінювати контакти або оновлювати фото профілю.",
      passwordLabel: "Пароль власника",
      passwordPlaceholder: "Введіть ADMIN_PASSWORD",
      loginSubmit: "Увійти",
      loggingIn: "Вхід...",
      tabNewProject: "Новий проєкт",
      tabContactsPhoto: "Контакти і фото",
      fieldTitleEn: "Назва проєкту (EN) *",
      fieldTitleUa: "Назва проєкту (UA)",
      fieldRoleEn: "Ваша роль (EN) *",
      fieldRoleUa: "Ваша роль (UA)",
      fieldSummaryEn: "Опис проєкту (EN) *",
      fieldSummaryUa: "Опис проєкту (UA)",
      fieldCategories: "Категорії *",
      fieldTechStack: "Технології (через кому) *",
      fieldLiveUrl: "Посилання на сайт (https://...) *",
      fieldGithubUrl: "Посилання на GitHub (https://github.com/...) *",
      fieldYear: "Рік",
      fieldPreviewImage: "Картинка-прев'ю проєкту (PNG, JPG, WEBP, SVG — до 2 МБ)",
      fieldAvatarImage: "Фото профілю (JPG, PNG, WEBP — до 2 МБ)",
      uploadHint: "Необов'язково: якщо не вибрати, підставиться стандартне прев'ю.",
      publishProjectBtn: "Опублікувати картку проєкту",
      saveContactsBtn: "Зберегти та опублікувати",
      publishing: "Публікація...",
      publishedGitHub:
        "Опубліковано в GitHub! Vercel оновить живий сайт для всіх приблизно за 40 секунд.",
      publishedLocal:
        "Збережено локально у content/portfolio.json! Закомітьте і запуште, коли будете готові.",
      deleteProjectBtn: "Видалити",
      deleteConfirm: "Видалити цю картку проєкту з портфоліо?",
      closeModal: "Закрити",
      viewCommit: "Переглянути комміт на GitHub",
      notConfiguredHint:
        "Додайте ADMIN_PASSWORD та GITHUB_TOKEN у налаштуваннях Vercel (інструкція в README.md).",
    },
  },
};

export function getUiStrings(locale: Locale): UiStrings {
  return UI_DICTIONARY[locale];
}
