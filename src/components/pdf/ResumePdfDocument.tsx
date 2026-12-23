"use client";

import {
  Document,
  Font,
  Image,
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

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    fontFamily: "NotoSans",
    fontSize: 8.6,
    lineHeight: 1.42,
    color: "#182030",
  },
  sidebar: {
    width: "32%",
    backgroundColor: "#111622",
    color: "#f4f7fb",
    padding: 18,
    gap: 12,
  },
  avatarWrap: {
    alignItems: "center",
    marginBottom: 4,
  },
  avatarBorder: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 2.5,
    borderColor: "#4ade80",
    padding: 2,
    overflow: "hidden",
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 44,
    objectFit: "cover",
  },
  sidebarSection: {
    gap: 4,
  },
  sidebarHeading: {
    fontSize: 8.5,
    fontWeight: 700,
    color: "#ff6aa8",
    letterSpacing: 0.7,
    borderBottomWidth: 1,
    borderBottomColor: "#28344c",
    paddingBottom: 3,
    marginBottom: 3,
  },
  sidebarText: {
    fontSize: 8,
    color: "#d4deed",
  },
  sidebarLink: {
    fontSize: 8,
    color: "#6ef3a3",
    textDecoration: "underline",
  },
  bulletRow: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 1.5,
  },
  bulletDot: {
    color: "#4ade80",
    fontWeight: 700,
    fontSize: 8,
  },
  main: {
    width: "68%",
    padding: 20,
    gap: 11,
  },
  headerBlock: {
    borderBottomWidth: 2,
    borderBottomColor: "#ff3b8d",
    paddingBottom: 8,
    gap: 3,
  },
  name: {
    fontSize: 19,
    fontWeight: 700,
    color: "#0f172a",
    letterSpacing: 0.4,
  },
  roleBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#111622",
    color: "#4ade80",
    fontSize: 8.5,
    fontWeight: 700,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginTop: 2,
  },
  section: {
    gap: 5,
  },
  sectionHeading: {
    fontSize: 9.5,
    fontWeight: 700,
    color: "#0f172a",
    letterSpacing: 0.6,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingBottom: 2,
    marginBottom: 2,
  },
  summaryText: {
    fontSize: 8.4,
    color: "#334155",
  },
  projectItem: {
    marginBottom: 6,
    gap: 1.5,
  },
  projectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 6,
  },
  projectTitle: {
    fontSize: 9.2,
    fontWeight: 700,
    color: "#0f172a",
  },
  projectLinksRow: {
    flexDirection: "row",
    gap: 8,
  },
  projectLink: {
    fontSize: 7.8,
    color: "#db2777",
    textDecoration: "underline",
    fontWeight: 700,
  },
  projectMeta: {
    fontSize: 7.6,
    color: "#475569",
    fontWeight: 700,
  },
  projectSummary: {
    fontSize: 8,
    color: "#334155",
  },
  eduItem: {
    marginBottom: 5,
    gap: 1,
  },
  eduInstitution: {
    fontSize: 8.8,
    fontWeight: 700,
    color: "#0f172a",
  },
  eduMeta: {
    fontSize: 7.8,
    color: "#db2777",
    fontWeight: 700,
  },
  eduDetails: {
    fontSize: 7.8,
    color: "#475569",
  },
});

interface ResumePdfDocumentProps {
  data: PortfolioData;
  locale: Locale;
  origin: string;
}

export function ResumePdfDocument({
  data,
  locale,
  origin,
}: ResumePdfDocumentProps) {
  const ui = getUiStrings(locale);
  const avatarUrl = resolveAssetUrl(data.profile.avatar, origin);
  const softSkills = data.resume.softSkills[locale];

  return (
    <Document
      title={`${pickText(data.profile.name, locale)} — ${ui.resume.title}`}
      author={data.profile.name.en}
    >
      <Page size="A4" style={styles.page}>
        {/* Left Sidebar */}
        <View style={styles.sidebar}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatarBorder}>
              {/* eslint-disable-next-line jsx-a11y/alt-text */}
              <Image src={avatarUrl} style={styles.avatar} />
            </View>
          </View>

          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarHeading}>{ui.pdf.sectionContacts}</Text>
            <Link
              src={formatPhoneHref(data.contacts.phone)}
              style={styles.sidebarLink}
            >
              {data.contacts.phone}
            </Link>
            <Link
              src={`mailto:${data.contacts.email}`}
              style={styles.sidebarLink}
            >
              {data.contacts.email}
            </Link>
            <Link src={data.contacts.telegram} style={styles.sidebarLink}>
              Telegram ({data.contacts.telegramHandle})
            </Link>
            <Link src={data.contacts.linkedin} style={styles.sidebarLink}>
              LinkedIn
            </Link>
            <Link src={data.contacts.github} style={styles.sidebarLink}>
              GitHub ({data.contacts.githubHandle})
            </Link>
            <Text style={styles.sidebarText}>
              {pickText(data.contacts.location, locale)}
            </Text>
          </View>

          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarHeading}>
              {ui.pdf.sectionTechSkills}
            </Text>
            {data.resume.techSkills.map((skill) => (
              <View key={skill} style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.sidebarText}>{skill}</Text>
              </View>
            ))}
          </View>

          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarHeading}>
              {ui.pdf.sectionSoftSkills}
            </Text>
            {softSkills.map((skill) => (
              <View key={skill} style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.sidebarText}>{skill}</Text>
              </View>
            ))}
          </View>

          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarHeading}>{ui.pdf.sectionLanguages}</Text>
            {data.resume.languages.map((lang) => (
              <View key={lang.name.en} style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.sidebarText}>
                  {pickText(lang.name, locale)} — {pickText(lang.level, locale)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Main Right Column */}
        <View style={styles.main}>
          <View style={styles.headerBlock}>
            <Text style={styles.name}>
              {pickText(data.profile.name, locale)}
            </Text>
            <Text style={styles.roleBadge}>
              {pickText(data.profile.role, locale)}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{ui.pdf.sectionSummary}</Text>
            <Text style={styles.summaryText}>
              {pickText(data.profile.summary, locale)}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{ui.pdf.sectionProjects}</Text>
            {data.projects.map((project) => (
              <View key={project.id} style={styles.projectItem} wrap={false}>
                <View style={styles.projectHeader}>
                  <Text style={styles.projectTitle}>
                    {pickText(project.title, locale)}
                  </Text>
                  <View style={styles.projectLinksRow}>
                    <Link src={project.liveUrl} style={styles.projectLink}>
                      {ui.pdf.liveLabel}
                    </Link>
                    <Link src={project.githubUrl} style={styles.projectLink}>
                      {ui.pdf.repoLabel}
                    </Link>
                  </View>
                </View>
                <Text style={styles.projectMeta}>
                  {pickText(project.role, locale)} •{" "}
                  {project.techStack.join(", ")}
                </Text>
                <Text style={styles.projectSummary}>
                  {pickText(project.summary, locale)}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{ui.pdf.sectionEducation}</Text>
            {data.resume.education.map((edu) => (
              <View key={edu.id} style={styles.eduItem} wrap={false}>
                <Text style={styles.eduInstitution}>
                  {pickText(edu.institution, locale)}
                </Text>
                <Text style={styles.eduMeta}>
                  {pickText(edu.degree, locale)} ({edu.period})
                </Text>
                <Text style={styles.eduDetails}>
                  {pickText(edu.details, locale)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
}
