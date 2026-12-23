"use client";

import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { getUiStrings } from "@/lib/i18n";
import { formatPhoneHref, pickText } from "@/lib/portfolio";
import { resolveAssetUrl } from "@/lib/pdfHelpers";
import type { Locale, PortfolioData } from "@/types/portfolio";

let fontsRegistered = false;

export function ensurePdfFonts(origin: string): void {
  if (fontsRegistered) return;
  Font.register({
    family: "NotoSans",
    fonts: [
      {
        src: resolveAssetUrl("/fonts/NotoSans-Regular.ttf", origin),
        fontWeight: 400,
      },
      {
        src: resolveAssetUrl("/fonts/NotoSans-Bold.ttf", origin),
        fontWeight: 700,
      },
    ],
  });
  Font.registerHyphenationCallback((word) => [word]);
  fontsRegistered = true;
}

/**
 * Standard ATS-Friendly Resume Template:
 * - Single-column linear reading order (no sidebars, tables, or photos)
 * - Clean white background with high-contrast black/charcoal typography
 * - Standard uppercase section headers with crisp horizontal dividers
 * - Selectable Unicode text (EN + UA Cyrillic) and clickable hyperlinks
 */
const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    fontFamily: "NotoSans",
    fontSize: 9.2,
    lineHeight: 1.4,
    color: "#111827",
    paddingTop: 30,
    paddingBottom: 30,
    paddingHorizontal: 36,
  },
  header: {
    marginBottom: 11,
    paddingBottom: 8,
    borderBottomWidth: 1.2,
    borderBottomColor: "#111827",
  },
  name: {
    fontSize: 18,
    lineHeight: 1.25,
    fontWeight: 700,
    color: "#000000",
    letterSpacing: 0.4,
    marginBottom: 4,
  },
  role: {
    fontSize: 10.5,
    lineHeight: 1.3,
    fontWeight: 700,
    color: "#1f2937",
    marginBottom: 6,
  },
  contactLine: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 4,
    rowGap: 2,
    fontSize: 8.6,
    color: "#1f2937",
  },
  contactSeparator: {
    color: "#6b7280",
    marginHorizontal: 2,
  },
  link: {
    color: "#111827",
    textDecoration: "underline",
  },
  section: {
    marginBottom: 9,
  },
  sectionHeading: {
    fontSize: 9.8,
    fontWeight: 700,
    color: "#000000",
    letterSpacing: 0.5,
    borderBottomWidth: 0.8,
    borderBottomColor: "#9ca3af",
    paddingBottom: 2,
    marginBottom: 5,
  },
  paragraph: {
    fontSize: 8.9,
    color: "#1f2937",
  },
  inlineListText: {
    fontSize: 8.9,
    color: "#1f2937",
  },
  itemBlock: {
    marginBottom: 6.5,
  },
  itemHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 8,
    marginBottom: 1.5,
  },
  itemTitle: {
    fontSize: 9.4,
    fontWeight: 700,
    color: "#000000",
  },
  itemDate: {
    fontSize: 8.5,
    fontWeight: 700,
    color: "#374151",
  },
  itemSubline: {
    fontSize: 8.5,
    color: "#374151",
    marginBottom: 2,
  },
  boldLabel: {
    fontWeight: 700,
    color: "#111827",
  },
  bulletRow: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 1.5,
    paddingLeft: 4,
  },
  bulletMarker: {
    fontSize: 8.9,
    fontWeight: 700,
    color: "#111827",
  },
  bulletText: {
    flex: 1,
    fontSize: 8.8,
    color: "#1f2937",
  },
  projectLinksRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 12,
    rowGap: 2,
    paddingLeft: 12,
    marginTop: 1.5,
    fontSize: 8.3,
  },
});

interface ResumePdfDocumentProps {
  data: PortfolioData;
  locale: Locale;
}

export function ResumePdfDocument({ data, locale }: ResumePdfDocumentProps) {
  const ui = getUiStrings(locale);
  const softSkills = data.resume.softSkills[locale];
  const stackLabel = locale === "ua" ? "Стек: " : "Tech Stack: ";

  return (
    <Document
      title={`${pickText(data.profile.name, locale)} — ATS ${ui.resume.title}`}
      author={data.profile.name.en}
      subject={pickText(data.profile.role, locale)}
      keywords={data.resume.techSkills.join(", ")}
    >
      <Page size="A4" style={styles.page}>
        {/* ATS Header */}
        <View style={styles.header}>
          <Text style={styles.name}>
            {pickText(data.profile.name, locale)}
          </Text>
          <Text style={styles.role}>{pickText(data.profile.role, locale)}</Text>

          <View style={styles.contactLine}>
            <Text>{pickText(data.contacts.location, locale)}</Text>
            <Text style={styles.contactSeparator}>|</Text>
            <Link src={formatPhoneHref(data.contacts.phone)} style={styles.link}>
              {data.contacts.phone}
            </Link>
            <Text style={styles.contactSeparator}>|</Text>
            <Link src={`mailto:${data.contacts.email}`} style={styles.link}>
              {data.contacts.email}
            </Link>
            <Text style={styles.contactSeparator}>|</Text>
            <Link src={data.contacts.linkedin} style={styles.link}>
              LinkedIn
            </Link>
            <Text style={styles.contactSeparator}>|</Text>
            <Link src={data.contacts.github} style={styles.link}>
              GitHub ({data.contacts.githubHandle})
            </Link>
            <Text style={styles.contactSeparator}>|</Text>
            <Link src={data.contacts.telegram} style={styles.link}>
              Telegram ({data.contacts.telegramHandle})
            </Link>
          </View>
        </View>

        {/* Professional Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionHeading}>{ui.pdf.sectionSummary}</Text>
          <Text style={styles.paragraph}>
            {pickText(data.profile.summary, locale)}
          </Text>
        </View>

        {/* Technical Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionHeading}>{ui.pdf.sectionTechSkills}</Text>
          <Text style={styles.inlineListText}>
            {data.resume.techSkills.join(" • ")}
          </Text>
        </View>

        {/* Project Experience */}
        <View style={styles.section}>
          <Text style={styles.sectionHeading}>{ui.pdf.sectionProjects}</Text>
          {data.projects.map((project) => (
            <View key={project.id} style={styles.itemBlock} wrap={false}>
              <View style={styles.itemHeaderRow}>
                <Text style={styles.itemTitle}>
                  {pickText(project.title, locale)} —{" "}
                  {pickText(project.role, locale)}
                </Text>
                <Text style={styles.itemDate}>{project.year}</Text>
              </View>

              <Text style={styles.itemSubline}>
                <Text style={styles.boldLabel}>{stackLabel}</Text>
                {project.techStack.join(", ")}
              </Text>

              <View style={styles.bulletRow}>
                <Text style={styles.bulletMarker}>•</Text>
                <Text style={styles.bulletText}>
                  {pickText(project.summary, locale)}
                </Text>
              </View>

              <View style={styles.projectLinksRow}>
                <Link src={project.liveUrl} style={styles.link}>
                  {ui.pdf.liveLabel}: {project.liveUrl}
                </Link>
                <Link src={project.githubUrl} style={styles.link}>
                  {ui.pdf.repoLabel}: {project.githubUrl}
                </Link>
              </View>
            </View>
          ))}
        </View>

        {/* Education */}
        <View style={styles.section}>
          <Text style={styles.sectionHeading}>{ui.pdf.sectionEducation}</Text>
          {data.resume.education.map((edu) => (
            <View key={edu.id} style={styles.itemBlock} wrap={false}>
              <View style={styles.itemHeaderRow}>
                <Text style={styles.itemTitle}>
                  {pickText(edu.institution, locale)}
                </Text>
                <Text style={styles.itemDate}>{edu.period}</Text>
              </View>
              <Text style={styles.itemSubline}>
                <Text style={styles.boldLabel}>
                  {pickText(edu.degree, locale)}
                </Text>
              </Text>
              <Text style={styles.paragraph}>
                {pickText(edu.details, locale)}
              </Text>
            </View>
          ))}
        </View>

        {/* Soft Skills */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionHeading}>{ui.pdf.sectionSoftSkills}</Text>
          <Text style={styles.inlineListText}>{softSkills.join(" • ")}</Text>
        </View>

        {/* Languages */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionHeading}>{ui.pdf.sectionLanguages}</Text>
          <Text style={styles.inlineListText}>
            {data.resume.languages
              .map(
                (lang) =>
                  `${pickText(lang.name, locale)}: ${pickText(lang.level, locale)}`
              )
              .join("  |  ")}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
