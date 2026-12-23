import type { Locale } from "@/types/portfolio";

export function resolveAssetUrl(assetPath: string, origin: string): string {
  if (/^https?:\/\//i.test(assetPath) || assetPath.startsWith("data:")) {
    return assetPath;
  }
  const normalizedOrigin = origin.replace(/\/+$/, "");
  const normalizedPath = assetPath.startsWith("/")
    ? assetPath
    : `/${assetPath}`;
  return `${normalizedOrigin}${normalizedPath}`;
}

export function buildResumeFileName(nameEn: string, locale: Locale): string {
  const safeName = nameEn
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const suffix = locale.toUpperCase();
  return `${safeName || "Resume"}-ATS-Resume-${suffix}.pdf`;
}
