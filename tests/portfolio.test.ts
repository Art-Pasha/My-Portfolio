import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  filterProjectsByCategory,
  formatPhoneHref,
  getPortfolioData,
  pickText,
  validatePortfolioData,
} from "@/lib/portfolio";

describe("portfolio data integrity (content/portfolio.json)", () => {
  const data = getPortfolioData();

  it("passes schema and content validation with zero errors", () => {
    expect(validatePortfolioData(data)).toEqual([]);
  });

  it("contains agreed contact email and clickable links", () => {
    expect(data.contacts.email).toBe("artemnko67@gmail.com");
    expect(data.contacts.telegram).toBe("https://t.me/PashaArtem");
    expect(data.contacts.github).toBe("https://github.com/Art-Pasha");
    expect(data.contacts.linkedin).toContain("linkedin.com/in/pasha-artemenko");
    expect(formatPhoneHref(data.contacts.phone)).toBe("tel:+380983153386");
  });

  it("includes all 7 agreed starter projects including CredHub and Travel Ukraine", () => {
    const ids = data.projects.map((p) => p.id);
    expect(ids).toEqual([
      "credhub",
      "travel-ukraine",
      "rental-car",
      "notehub",
      "movie-search",
      "paws-hut",
      "mixture-of-enthusiasm",
    ]);
  });

  it("references existing local image files for avatar and all project previews", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    const avatarFile = path.join(publicDir, data.profile.avatar.replace(/^\//, ""));
    expect(fs.existsSync(avatarFile)).toBe(true);

    for (const project of data.projects) {
      const previewFile = path.join(
        publicDir,
        project.previewImage.replace(/^\//, "")
      );
      expect(fs.existsSync(previewFile), `Missing preview for ${project.id}`).toBe(
        true
      );
    }
  });
});

describe("project category filtering and localization", () => {
  const data = getPortfolioData();

  it("returns all projects for 'all' category", () => {
    expect(filterProjectsByCategory(data.projects, "all")).toHaveLength(7);
  });

  it("filters fullstack and team projects accurately", () => {
    const fullstack = filterProjectsByCategory(data.projects, "fullstack");
    expect(fullstack.map((p) => p.id)).toContain("credhub");
    expect(fullstack.map((p) => p.id)).toContain("notehub");

    const team = filterProjectsByCategory(data.projects, "team");
    expect(team.map((p) => p.id)).toEqual([
      "travel-ukraine",
      "paws-hut",
      "mixture-of-enthusiasm",
    ]);
  });

  it("returns localized strings for EN and UA", () => {
    expect(pickText(data.profile.name, "en")).toBe("Pavlo Artemenko");
    expect(pickText(data.profile.name, "ua")).toBe("Павло Артеменко");
  });
});
