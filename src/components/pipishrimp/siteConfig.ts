/**
 * Cross-cutting constants for the PipiShrimp pages on cv.paytonpei.top.
 * Import from here instead of hard-coding repo URLs or the release tag.
 */

export const PAGE_PATH = "/pipishrimp";

export const SITE_CONFIG = {
  /** GitHub owner/repo slug, no leading slash. */
  githubRepo: "mammut001/pipi-shrimp-agent",

  /** Current CLI release. Bump when a new `cli-v*` tag ships. */
  version: "0.1.6",

  /** Preferred install line. Homebrew covers macOS and Linux. */
  brewCommand: "brew tap mammut001/tap && brew install pipishrimp",
} as const;

export const siteUrl = (path = ""): string =>
  `https://github.com/${SITE_CONFIG.githubRepo}${path}`;

export const githubRepoUrl = siteUrl();

/**
 * Direct link to the current CLI tag.
 * GitHub's "Latest" badge still points at the older desktop build (0.0.6),
 * so the download buttons must not use `/releases` alone.
 */
export const githubReleasesUrl = siteUrl(`/releases/tag/cli-v${SITE_CONFIG.version}`);

export const githubReleasesIndexUrl = siteUrl("/releases");

export const homebrewTapUrl = "https://github.com/mammut001/homebrew-tap";

export const githubCommitsApiUrl = (perPage = 20): string =>
  `https://api.github.com/repos/${SITE_CONFIG.githubRepo}/commits?per_page=${perPage}`;

export const githubCommitUrl = (sha: string): string =>
  `${githubRepoUrl}/commit/${sha}`;
