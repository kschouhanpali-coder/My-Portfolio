import { NextResponse } from "next/server";
import {
  GITHUB_SNAPSHOT,
  GitHubProfileSnapshot,
  GitHubRepoSummary,
  PROFILE,
} from "@/data/portfolio";

const KNOWN_LIVE_DEMOS = new Map<string, string>(
  GITHUB_SNAPSHOT.repos
    .filter((r) => Boolean(r.liveDemo))
    .map((r) => [r.name, r.liveDemo as string])
);

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "kritesh-portfolio-app",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(GITHUB_SNAPSHOT, { status: 200 });
    }

    const userData = await userRes.json();
    const reposData = await reposRes.json();

    if (!Array.isArray(reposData)) {
      return NextResponse.json(GITHUB_SNAPSHOT, { status: 200 });
    }

    const repos: GitHubRepoSummary[] = reposData
      .filter((repo) => repo.name !== PROFILE.githubUsername && !repo.fork)
      .slice(0, 12)
      .map((repo) => ({
        name: String(repo.name),
        description:
          repo.description ||
          "Public software & AI engineering repository by Kritesh Singh Chouhan.",
        html_url: String(repo.html_url),
        language: repo.language ? String(repo.language) : null,
        stargazers_count: Number(repo.stargazers_count ?? 0),
        forks_count: Number(repo.forks_count ?? 0),
        updated_at: String(repo.updated_at),
        liveDemo:
          (typeof repo.homepage === "string" && repo.homepage.trim()) ||
          KNOWN_LIVE_DEMOS.get(String(repo.name)),
      }));

    const payload: GitHubProfileSnapshot = {
      login: String(userData.login ?? GITHUB_SNAPSHOT.login),
      name: String(userData.name ?? GITHUB_SNAPSHOT.name),
      avatar_url: String(userData.avatar_url ?? GITHUB_SNAPSHOT.avatar_url),
      html_url: String(userData.html_url ?? GITHUB_SNAPSHOT.html_url),
      company: String(userData.company ?? GITHUB_SNAPSHOT.company),
      location: String(userData.location ?? GITHUB_SNAPSHOT.location),
      public_repos: Number(
        userData.public_repos ?? GITHUB_SNAPSHOT.public_repos
      ),
      followers: Number(userData.followers ?? GITHUB_SNAPSHOT.followers),
      following: Number(userData.following ?? GITHUB_SNAPSHOT.following),
      created_at: String(userData.created_at ?? GITHUB_SNAPSHOT.created_at),
      repos: repos.length > 0 ? repos : GITHUB_SNAPSHOT.repos,
      source: "live",
    };

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(GITHUB_SNAPSHOT, { status: 200 });
  }
}
