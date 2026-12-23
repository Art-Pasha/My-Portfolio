export type Locale = "en" | "ua";

export interface LocalizedText {
  en: string;
  ua: string;
}

export interface ProfileData {
  name: LocalizedText;
  role: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  avatar: string;
  avatarAlt: LocalizedText;
  location: LocalizedText;
  openToWork: LocalizedText;
  highlights: {
    en: string[];
    ua: string[];
  };
}

export interface ContactsData {
  email: string;
  phone: string;
  telegram: string;
  telegramHandle: string;
  linkedin: string;
  github: string;
  githubHandle: string;
  location: LocalizedText;
}

export interface EducationItem {
  id: string;
  institution: LocalizedText;
  degree: LocalizedText;
  period: string;
  details: LocalizedText;
}

export interface LanguageSkill {
  name: LocalizedText;
  level: LocalizedText;
}

export interface ResumeData {
  techSkills: string[];
  softSkills: {
    en: string[];
    ua: string[];
  };
  education: EducationItem[];
  languages: LanguageSkill[];
}

export interface ProjectCategory {
  id: string;
  label: LocalizedText;
}

export interface ProjectCaseStudy {
  challenge: LocalizedText;
  contribution: LocalizedText;
  highlights: {
    en: string[];
    ua: string[];
  };
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  categories: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  previewImage: string;
  featured: boolean;
  year: string;
  caseStudy?: ProjectCaseStudy;
}

export interface PortfolioData {
  profile: ProfileData;
  contacts: ContactsData;
  resume: ResumeData;
  projectCategories: ProjectCategory[];
  projects: ProjectItem[];
}
