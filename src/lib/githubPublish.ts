import fs from "node:fs/promises";
import path from "node:path";
import type { PortfolioData } from "@/types/portfolio";

export type PublishMode = "github" | "local" | "unconfigured";

interface GitHubConfig {
  token: string;
  owner: string;
  repo: string;
  branch: string;
}

export interface FileCommitItem {
  repoPath: string; // e.g. "public/images/projects/my-app.png"
  contentBase64: string;
  message: string;
}

const PORTFOLIO_REPO_PATH = "content/portfolio.json";

function getGitHubConfig(): GitHubConfig | null {
  const token = process.env.GITHUB_TOKEN?.trim() ?? "";
  if (!token) return null;

  return {
    token,
    owner: process.env.GITHUB_OWNER?.trim() || "Art-Pasha",
    repo: process.env.GITHUB_REPO?.trim() || "My-Portfolio",
    branch: process.env.GITHUB_BRANCH?.trim() || "main",
  };
}

export function getPublishMode(): PublishMode {
  if (getGitHubConfig()) return "github";
  if (process.env.NODE_ENV !== "production") return "local";
  return "unconfigured";
}

async function fetchGitHubFile(
  cfg: GitHubConfig,
  repoPath: string
): Promise<{ sha: string; content: string } | null> {
  const url = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${repoPath}?ref=${encodeURIComponent(cfg.branch)}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "pavlo-portfolio-owner-cms",
    },
    cache: "no-store",
  });

  if (res.status === 404) return null;
  if (!res.ok) {
    console.error("GitHub read failed:", res.status, await res.text());
    throw new Error(`Could not read repository file (HTTP ${res.status}).`);
  }

  const json = (await res.json()) as { sha?: string; content?: string };
  if (!json.sha || typeof json.content !== "string") {
    throw new Error("Unexpected GitHub contents API response.");
  }

  return { sha: json.sha, content: json.content };
}

async function upsertGitHubFile(
  cfg: GitHubConfig,
  item: FileCommitItem,
  knownSha?: string
): Promise<{ commitUrl?: string }> {
  let sha = knownSha;
  if (!sha) {
    const existing = await fetchGitHubFile(cfg, item.repoPath);
    sha = existing?.sha;
  }

  const url = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${item.repoPath}`;
  const body: Record<string, string> = {
    message: item.message,
    content: item.contentBase64,
    branch: cfg.branch,
  };
  if (sha) {
    body.sha = sha;
  }

  const res = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "pavlo-portfolio-owner-cms",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    console.error("GitHub commit failed:", res.status, await res.text());
    throw new Error(`Could not commit update to GitHub (HTTP ${res.status}).`);
  }

  const json = (await res.json()) as { commit?: { html_url?: string } };
  return { commitUrl: json.commit?.html_url };
}

export async function readLatestPortfolio(): Promise<{
  data: PortfolioData;
  sha?: string;
  mode: PublishMode;
}> {
  const mode = getPublishMode();
  if (mode === "unconfigured") {
    throw new Error(
      "GITHUB_TOKEN is not configured in Vercel Environment Variables."
    );
  }

  if (mode === "github") {
    const cfg = getGitHubConfig()!;
    const file = await fetchGitHubFile(cfg, PORTFOLIO_REPO_PATH);
    if (!file) {
      throw new Error("content/portfolio.json not found in GitHub repository.");
    }
    const decoded = Buffer.from(file.content.replace(/\n/g, ""), "base64").toString(
      "utf8"
    );
    return {
      data: JSON.parse(decoded) as PortfolioData,
      sha: file.sha,
      mode,
    };
  }

  const localPath = path.resolve(process.cwd(), PORTFOLIO_REPO_PATH);
  const raw = await fs.readFile(localPath, "utf8");
  return {
    data: JSON.parse(raw) as PortfolioData,
    mode,
  };
}

export async function publishPortfolioUpdate(params: {
  nextPortfolio: PortfolioData;
  portfolioSha?: string;
  commitMessage: string;
  extraImage?: {
    repoPath: string;
    buffer: Buffer;
    commitMessage: string;
  };
}): Promise<{ mode: PublishMode; commitUrl?: string }> {
  const mode = getPublishMode();
  if (mode === "unconfigured") {
    throw new Error(
      "GITHUB_TOKEN is not configured in Vercel Environment Variables."
    );
  }

  const jsonText = `${JSON.stringify(params.nextPortfolio, null, 2)}\n`;

  if (mode === "github") {
    const cfg = getGitHubConfig()!;
    if (params.extraImage) {
      await upsertGitHubFile(cfg, {
        repoPath: params.extraImage.repoPath,
        contentBase64: params.extraImage.buffer.toString("base64"),
        message: params.extraImage.commitMessage,
      });
    }

    const result = await upsertGitHubFile(
      cfg,
      {
        repoPath: PORTFOLIO_REPO_PATH,
        contentBase64: Buffer.from(jsonText, "utf8").toString("base64"),
        message: params.commitMessage,
      },
      params.portfolioSha
    );

    return { mode, commitUrl: result.commitUrl };
  }

  // Local dev fallback (writes directly to workspace)
  if (params.extraImage) {
    const imageAbs = path.resolve(process.cwd(), params.extraImage.repoPath);
    await fs.mkdir(path.dirname(imageAbs), { recursive: true });
    await fs.writeFile(imageAbs, params.extraImage.buffer);
  }
  const jsonAbs = path.resolve(process.cwd(), PORTFOLIO_REPO_PATH);
  await fs.writeFile(jsonAbs, jsonText, "utf8");
  return { mode };
}
