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
      downloadButton: "Download Resume PDF",
      generating: "Generating PDF...",
      error: "Could not generate PDF. Please try again.",
      sectionSummary: "SUMMARY",
      sectionTechSkills: "TECH SKILLS",
      sectionSoftSkills: "SOFT SKILLS",
      sectionProjects: "PROJECT EXPERIENCE",
      sectionEducation: "EDUCATION",
      sectionLanguages: "LANGUAGES",
      sectionContacts: "CONTACT INFORMATION",
      liveLabel: "Live",
      repoLabel: "GitHub",
    },
    footer: {
      builtWith: "Built with Next.js & TypeScript • BB 2021 Pink & Mint Edition",
      rights: "All rights reserved.",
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
      downloadButton: "Завантажити резюме PDF",
      generating: "Генерація PDF...",
      error: "Не вдалося створити PDF. Спробуйте ще раз.",
      sectionSummary: "ПРО МЕНЕ",
      sectionTechSkills: "ТЕХНІЧНІ НАВИЧКИ",
      sectionSoftSkills: "SOFT SKILLS",
      sectionProjects: "ДОСВІД У ПРОЄКТАХ",
      sectionEducation: "ОСВІТА",
      sectionLanguages: "МОВИ",
      sectionContacts: "КОНТАКТИ",
      liveLabel: "Сайт",
      repoLabel: "GitHub",
    },
    footer: {
      builtWith: "Створено на Next.js та TypeScript • Палітра ББ 2021",
      rights: "Усі права захищено.",
    },
  },
};

export function getUiStrings(locale: Locale): UiStrings {
  return UI_DICTIONARY[locale];
}
