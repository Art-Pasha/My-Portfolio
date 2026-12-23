import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  publishPortfolioUpdate,
  readLatestPortfolio,
} from "@/lib/githubPublish";
import {
  isOwnerCookieValid,
  isSameOriginRequest,
  OWNER_COOKIE_NAME,
} from "@/lib/ownerAuth";
import {
  applyCreateProject,
  applyDeleteProject,
  applyUpdateContactsAndPhoto,
  applyUpdateProject,
  applyUpdateResume,
  parseUploadedImageDataUrl,
  slugifyProjectId,
  type CreateProjectInput,
  type UpdateContactsInput,
  type UpdateProjectInput,
  type UpdateResumeInput,
} from "@/lib/ownerMutations";

type PublishRequestBody =
  | {
      action: "create_project";
      payload: CreateProjectInput;
      previewImageDataUrl?: string;
    }
  | {
      action: "update_project";
      payload: UpdateProjectInput;
      previewImageDataUrl?: string;
    }
  | {
      action: "delete_project";
      projectId: string;
    }
  | {
      action: "update_resume";
      payload: UpdateResumeInput;
    }
  | {
      action: "update_contacts_and_photo";
      payload: UpdateContactsInput;
      avatarImageDataUrl?: string;
    };

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(OWNER_COOKIE_NAME)?.value;
  if (!isOwnerCookieValid(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: PublishRequestBody;
  try {
    body = (await request.json()) as PublishRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  try {
    const { data: current, sha } = await readLatestPortfolio();

    if (body.action === "create_project") {
      const existingIds = new Set(current.projects.map((p) => p.id));
      const slug = slugifyProjectId(body.payload.titleEn || "project", existingIds);

      let previewPublicPath =
        body.payload.previewImagePath?.trim() || "/images/projects/credhub.png";
      let extraImage:
        | { repoPath: string; buffer: Buffer; commitMessage: string }
        | undefined;

      if (body.previewImageDataUrl) {
        const parsed = parseUploadedImageDataUrl(body.previewImageDataUrl);
        const fileName = `${slug}-${Date.now()}.${parsed.ext}`;
        previewPublicPath = `/images/projects/${fileName}`;
        extraImage = {
          repoPath: `public/images/projects/${fileName}`,
          buffer: parsed.buffer,
          commitMessage: `assets(owner): upload preview image for ${slug}`,
        };
      }

      const { data: nextPortfolio, project } = applyCreateProject(
        current,
        body.payload,
        previewPublicPath
      );

      const published = await publishPortfolioUpdate({
        nextPortfolio,
        portfolioSha: sha,
        commitMessage: `feat(owner): add project ${project.title.en}`,
        extraImage,
      });

      // Return immediate data URL preview for instant client UI before Vercel rebuild finishes
      const clientPortfolio = body.previewImageDataUrl
        ? {
            ...nextPortfolio,
            projects: nextPortfolio.projects.map((p) =>
              p.id === project.id
                ? { ...p, previewImage: body.previewImageDataUrl! }
                : p
            ),
          }
        : nextPortfolio;

      return NextResponse.json({
        ok: true,
        mode: published.mode,
        commitUrl: published.commitUrl,
        portfolio: clientPortfolio,
      });
    }

    if (body.action === "update_project") {
      let newPreviewPublicPath: string | undefined;
      let extraImage:
        | { repoPath: string; buffer: Buffer; commitMessage: string }
        | undefined;

      if (body.previewImageDataUrl) {
        const parsed = parseUploadedImageDataUrl(body.previewImageDataUrl);
        const fileName = `${body.payload.projectId}-${Date.now()}.${parsed.ext}`;
        newPreviewPublicPath = `/images/projects/${fileName}`;
        extraImage = {
          repoPath: `public/images/projects/${fileName}`,
          buffer: parsed.buffer,
          commitMessage: `assets(owner): update preview image for ${body.payload.projectId}`,
        };
      }

      const { data: nextPortfolio, project } = applyUpdateProject(
        current,
        body.payload,
        newPreviewPublicPath
      );

      const published = await publishPortfolioUpdate({
        nextPortfolio,
        portfolioSha: sha,
        commitMessage: `feat(owner): update project ${project.title.en}`,
        extraImage,
      });

      const clientPortfolio = body.previewImageDataUrl
        ? {
            ...nextPortfolio,
            projects: nextPortfolio.projects.map((p) =>
              p.id === project.id
                ? { ...p, previewImage: body.previewImageDataUrl! }
                : p
            ),
          }
        : nextPortfolio;

      return NextResponse.json({
        ok: true,
        mode: published.mode,
        commitUrl: published.commitUrl,
        portfolio: clientPortfolio,
      });
    }

    if (body.action === "update_resume") {
      const nextPortfolio = applyUpdateResume(current, body.payload);
      const published = await publishPortfolioUpdate({
        nextPortfolio,
        portfolioSha: sha,
        commitMessage: "chore(owner): update resume summary and skills",
      });

      return NextResponse.json({
        ok: true,
        mode: published.mode,
        commitUrl: published.commitUrl,
        portfolio: nextPortfolio,
      });
    }

    if (body.action === "delete_project") {
      const nextPortfolio = applyDeleteProject(current, body.projectId);
      const published = await publishPortfolioUpdate({
        nextPortfolio,
        portfolioSha: sha,
        commitMessage: `chore(owner): remove project ${body.projectId}`,
      });

      return NextResponse.json({
        ok: true,
        mode: published.mode,
        commitUrl: published.commitUrl,
        portfolio: nextPortfolio,
      });
    }

    if (body.action === "update_contacts_and_photo") {
      let newAvatarPublicPath: string | undefined;
      let extraImage:
        | { repoPath: string; buffer: Buffer; commitMessage: string }
        | undefined;

      if (body.avatarImageDataUrl) {
        const parsed = parseUploadedImageDataUrl(body.avatarImageDataUrl);
        const fileName = `avatar-${Date.now()}.${parsed.ext}`;
        newAvatarPublicPath = `/images/${fileName}`;
        extraImage = {
          repoPath: `public/images/${fileName}`,
          buffer: parsed.buffer,
          commitMessage: "assets(owner): update profile avatar",
        };
      }

      const nextPortfolio = applyUpdateContactsAndPhoto(
        current,
        body.payload,
        newAvatarPublicPath
      );

      const published = await publishPortfolioUpdate({
        nextPortfolio,
        portfolioSha: sha,
        commitMessage: "chore(owner): update contacts and profile photo",
        extraImage,
      });

      const clientPortfolio = body.avatarImageDataUrl
        ? {
            ...nextPortfolio,
            profile: {
              ...nextPortfolio.profile,
              avatar: body.avatarImageDataUrl,
            },
          }
        : nextPortfolio;

      return NextResponse.json({
        ok: true,
        mode: published.mode,
        commitUrl: published.commitUrl,
        portfolio: clientPortfolio,
      });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to publish changes.";
    const status = message.includes("GITHUB_TOKEN") ? 503 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
