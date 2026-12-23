import { describe, expect, it } from "vitest";
import {
  applyCreateProject,
  applyDeleteProject,
  applyUpdateContactsAndPhoto,
  applyUpdateProject,
  applyUpdateResume,
  parseUploadedImageDataUrl,
  slugifyProjectId,
} from "@/lib/ownerMutations";
import { getPortfolioData } from "@/lib/portfolio";

describe("owner portfolio mutations and upload validation", () => {
  const baseData = getPortfolioData();

  it("creates unique project slugs", () => {
    const existing = new Set(["my-app", "my-app-2"]);
    expect(slugifyProjectId("My App!", existing)).toBe("my-app-3");
    expect(slugifyProjectId("New Tool", existing)).toBe("new-tool");
  });

  it("adds a new project card and prepends it to projects list", () => {
    const { data, project } = applyCreateProject(
      baseData,
      {
        titleEn: "Weather Pulse",
        titleUa: "Weather Pulse UA",
        roleEn: "Frontend Developer",
        roleUa: "Frontend розробник",
        summaryEn: "Live weather dashboard.",
        summaryUa: "Дашборд погоди.",
        categories: ["nextjs", "react"],
        techStack: ["Next.js", "TypeScript"],
        liveUrl: "https://weather-pulse.vercel.app",
        githubUrl: "https://github.com/Art-Pasha/weather-pulse",
        year: "2026",
      },
      "/images/projects/weather-pulse.png"
    );

    expect(project.id).toBe("weather-pulse");
    expect(data.projects[0].id).toBe("weather-pulse");
    expect(data.projects).toHaveLength(baseData.projects.length + 1);
  });

  it("rejects invalid URLs when creating a project", () => {
    expect(() =>
      applyCreateProject(
        baseData,
        {
          titleEn: "Bad Link App",
          roleEn: "Dev",
          summaryEn: "Test",
          categories: ["react"],
          techStack: ["React"],
          liveUrl: "http://insecure.example.com",
          githubUrl: "https://github.com/Art-Pasha/bad",
        },
        "/images/projects/bad.png"
      )
    ).toThrow(/https:\/\//);
  });

  it("deletes an existing project and blocks deleting unknown project", () => {
    const afterDelete = applyDeleteProject(baseData, "movie-search");
    expect(afterDelete.projects).toHaveLength(baseData.projects.length - 1);
    expect(afterDelete.projects.some((p) => p.id === "movie-search")).toBe(false);

    expect(() => applyDeleteProject(baseData, "does-not-exist")).toThrow(
      /not found/i
    );
  });

  it("updates contacts and avatar path cleanly", () => {
    const updated = applyUpdateContactsAndPhoto(
      baseData,
      {
        email: "newmail@gmail.com",
        phone: "+38 099 000 11 22",
        telegram: "https://t.me/PashaArtem",
        telegramHandle: "@PashaArtem",
        linkedin: "https://www.linkedin.com/in/pasha-artemenko-8a3a64413/",
        github: "https://github.com/Art-Pasha",
        githubHandle: "Art-Pasha",
        locationEn: "Kyiv, Ukraine",
        locationUa: "Київ, Україна",
      },
      "/images/avatar-123.jpg"
    );

    expect(updated.contacts.email).toBe("newmail@gmail.com");
    expect(updated.profile.avatar).toBe("/images/avatar-123.jpg");
    expect(updated.profile.location.ua).toBe("Київ, Україна");
  });

  it("validates uploaded image data URLs and blocks oversized or unsupported files", () => {
    const tinyPngBase64 =
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
    const parsed = parseUploadedImageDataUrl(
      `data:image/png;base64,${tinyPngBase64}`
    );
    expect(parsed.ext).toBe("png");
    expect(parsed.buffer.length).toBeGreaterThan(0);

    expect(() =>
      parseUploadedImageDataUrl("data:application/pdf;base64,JVBERi0xLjQK")
    ).toThrow(/Unsupported|Invalid/);

    expect(() =>
      parseUploadedImageDataUrl(`data:image/png;base64,${tinyPngBase64}`, 10)
    ).toThrow(/too large/i);
  });

  it("updates an existing project card in place", () => {
    const { data, project } = applyUpdateProject(
      baseData,
      {
        projectId: "rental-car",
        titleEn: "RentalCar Pro",
        titleUa: "RentalCar Pro",
        roleEn: "Lead Frontend Developer",
        roleUa: "Frontend розробник",
        summaryEn: "Updated car rental summary.",
        summaryUa: "Оновлений опис оренди авто.",
        categories: ["nextjs", "react"],
        techStack: ["Next.js", "TypeScript", "TanStack Query"],
        liveUrl: "https://rental-car-ap-pava.vercel.app",
        githubUrl: "https://github.com/Art-Pasha/rental-car",
        year: "2026",
      },
      "/images/projects/rental-car-v2.jpg"
    );

    expect(project.title.en).toBe("RentalCar Pro");
    expect(project.previewImage).toBe("/images/projects/rental-car-v2.jpg");
    expect(data.projects.find((p) => p.id === "rental-car")?.title.en).toBe(
      "RentalCar Pro"
    );
  });

  it("updates resume summary and technical/soft skills cleanly", () => {
    const updated = applyUpdateResume(baseData, {
      summaryEn: "Updated summary EN",
      summaryUa: "Оновлений опис UA",
      techSkills: ["TypeScript", "Next.js", "React 19"],
      softSkillsEn: ["Teamwork", "Ownership"],
      softSkillsUa: ["Командна робота", "Відповідальність"],
    });

    expect(updated.profile.summary.en).toBe("Updated summary EN");
    expect(updated.profile.summary.ua).toBe("Оновлений опис UA");
    expect(updated.resume.techSkills).toEqual([
      "TypeScript",
      "Next.js",
      "React 19",
    ]);
    expect(updated.resume.softSkills.ua).toEqual([
      "Командна робота",
      "Відповідальність",
    ]);
  });
});
