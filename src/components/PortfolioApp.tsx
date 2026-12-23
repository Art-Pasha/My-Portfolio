"use client";

import { AboutSection } from "@/components/AboutSection";
import { ContactsSection } from "@/components/ContactsSection";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResumeSection } from "@/components/ResumeSection";
import type { PortfolioData } from "@/types/portfolio";

interface PortfolioAppProps {
  data: PortfolioData;
}

export function PortfolioApp({ data }: PortfolioAppProps) {
  return (
    <LanguageProvider>
      <div className="page-backdrop" aria-hidden="true" />
      <Header profile={data.profile} />
      <main>
        <AboutSection
          profile={data.profile}
          pdfButton={<DownloadPdfButton data={data} variant="secondary" />}
        />
        <ResumeSection
          resume={data.resume}
          pdfButton={<DownloadPdfButton data={data} variant="primary" />}
        />
        <ProjectsSection
          categories={data.projectCategories}
          projects={data.projects}
        />
        <ContactsSection contacts={data.contacts} />
      </main>
      <Footer profile={data.profile} />
    </LanguageProvider>
  );
}
