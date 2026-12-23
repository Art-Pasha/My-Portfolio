"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { buildResumeFileName } from "@/lib/pdfHelpers";
import type { PortfolioData } from "@/types/portfolio";

interface DownloadPdfButtonProps {
  data: PortfolioData;
  variant?: "primary" | "secondary";
}

export function DownloadPdfButton({
  data,
  variant = "secondary",
}: DownloadPdfButtonProps) {
  const { locale, ui } = useLanguage();
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleDownload() {
    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const origin = window.location.origin;
      const [{ pdf }, { ensurePdfFonts, ResumePdfDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/pdf/ResumePdfDocument"),
      ]);

      ensurePdfFonts(origin);

      const blob = await pdf(
        <ResumePdfDocument data={data} locale={locale} origin={origin} />
      ).toBlob();

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = buildResumeFileName(data.profile.name.en, locale);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 2000);
    } catch (error) {
      console.error("PDF generation failed:", error);
      setErrorMessage(ui.pdf.error);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        className={`btn ${variant === "primary" ? "btn-primary" : "btn-secondary"}`}
        onClick={handleDownload}
        disabled={isGenerating}
      >
        {isGenerating ? (
          <Loader2 size={16} aria-hidden="true" />
        ) : (
          <Download size={16} aria-hidden="true" />
        )}
        {isGenerating ? ui.pdf.generating : ui.pdf.downloadButton}
      </button>
      {errorMessage && (
        <p className="pdf-error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
