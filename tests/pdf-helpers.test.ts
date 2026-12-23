import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildResumeFileName, resolveAssetUrl } from "@/lib/pdfHelpers";

describe("PDF resume helpers and local Cyrillic font assets", () => {
  it("resolves relative public asset paths to absolute URLs", () => {
    expect(resolveAssetUrl("/images/avatar.jpg", "https://example.vercel.app")).toBe(
      "https://example.vercel.app/images/avatar.jpg"
    );
    expect(resolveAssetUrl("fonts/NotoSans-Regular.ttf", "http://localhost:3000/")).toBe(
      "http://localhost:3000/fonts/NotoSans-Regular.ttf"
    );
    expect(resolveAssetUrl("https://cdn.example.com/a.jpg", "http://localhost:3000")).toBe(
      "https://cdn.example.com/a.jpg"
    );
  });

  it("generates clean localized ATS PDF file names", () => {
    expect(buildResumeFileName("Pavlo Artemenko", "en")).toBe(
      "Pavlo-Artemenko-ATS-Resume-EN.pdf"
    );
    expect(buildResumeFileName("Pavlo Artemenko", "ua")).toBe(
      "Pavlo-Artemenko-ATS-Resume-UA.pdf"
    );
  });

  it("ships local NotoSans Regular & Bold TTF fonts for Cyrillic/Ukrainian support", () => {
    const fontsDir = path.resolve(process.cwd(), "public/fonts");
    const regular = path.join(fontsDir, "NotoSans-Regular.ttf");
    const bold = path.join(fontsDir, "NotoSans-Bold.ttf");

    expect(fs.existsSync(regular)).toBe(true);
    expect(fs.existsSync(bold)).toBe(true);
    expect(fs.statSync(regular).size).toBeGreaterThan(100_000);
    expect(fs.statSync(bold).size).toBeGreaterThan(100_000);
  });
});
