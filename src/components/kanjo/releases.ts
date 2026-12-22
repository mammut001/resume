const RELEASES_API = "https://api.github.com/repos/mammut001/kanjo/releases?per_page=30";
const INSTALLER_URL_PREFIX = "https://github.com/mammut001/kanjo/releases/download/";
const REVALIDATE_SECONDS = 30 * 60;

type GitHubAsset = {
  name?: string;
  browser_download_url?: string;
};

type GitHubRelease = {
  tag_name: string;
  body: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  assets?: GitHubAsset[];
};

export type InstallerKind = "mac" | "windows-x64" | "windows-arm64";

export type KanjoRelease = {
  version: string;
  url: string;
  date: string;
  /** The English notes, one string per bullet. */
  en: string[];
  /** The Chinese notes, one string per bullet. */
  zh: string[];
};

const stripInline = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();

const hasContent = (text: string) => text.length > 0 && text !== "---";

/**
 * Kanjo's release notes are written as an English section followed by a Chinese one, both bulleted. Split them on the
 * headings; a heading with Han characters starts the Chinese notes, anything else the English ones.
 */
function parseNotes(body: string): { en: string[]; zh: string[] } {
  const notes: { en: string[]; zh: string[] } = { en: [], zh: [] };
  let current: "en" | "zh" = "en";

  let inCodeBlock = false;

  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (/^(?:```|~~~)/.test(line)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock || !line || line === "---") continue;

    const heading = /^#{1,6}\s+(.*)$/.exec(line);
    if (heading) {
      current = /\p{Script=Han}/u.test(heading[1]) ? "zh" : "en";
      continue;
    }

    const target = notes[current];
    const bullet = /^[-*]\s+(.*)$/.exec(line);
    if (bullet) {
      target.push(stripInline(bullet[1]));
    } else if (target.length > 0) {
      const cleaned = stripInline(line);
      if (cleaned && cleaned !== "---" && !/^[^:：]+[:：]$/.test(cleaned)) {
        // A bullet wrapped over several lines continues the one before it.
        target[target.length - 1] += ` ${cleaned}`;
      }
    }
  }

  return {
    en: notes.en.map((note) => note.trim()).filter(hasContent),
    zh: notes.zh.map((note) => note.trim()).filter(hasContent),
  };
}

async function fetchRawReleases(): Promise<GitHubRelease[] | null> {
  try {
    const response = await fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const data: unknown = await response.json();
    if (!Array.isArray(data)) return null;
    return data as GitHubRelease[];
  } catch {
    return null;
  }
}

function matchesInstaller(name: string, kind: InstallerKind): boolean {
  if (kind === "mac") return name.endsWith("-macos.dmg");
  if (kind === "windows-x64") return name === "KanjoApp-win-x64-Setup.exe";
  return name === "KanjoApp-win-arm64-Setup.exe";
}

/**
 * Download URL of the newest published release's installer for the requested target. Uses the raw release list so
 * releases without parsed notes still count. Null when GitHub fails or no matching trusted asset exists.
 */
export async function getInstallerUrl(kind: InstallerKind): Promise<string | null> {
  const releases = await fetchRawReleases();
  if (!releases) return null;

  for (const release of releases) {
    if (release.draft || release.prerelease || !Array.isArray(release.assets)) continue;

    const asset = release.assets.find(
      (candidate) =>
        typeof candidate?.name === "string" &&
        typeof candidate?.browser_download_url === "string" &&
        matchesInstaller(candidate.name, kind) &&
        candidate.browser_download_url.startsWith(INSTALLER_URL_PREFIX)
    );
    if (asset?.browser_download_url) {
      return asset.browser_download_url;
    }
  }

  return null;
}

/** Latest published version without a leading "v", or null when GitHub cannot be read, no release is published, or the tag is empty. */
export async function getLatestVersion(): Promise<string | null> {
  const releases = await fetchRawReleases();
  const latest = releases?.find((release) => !release.draft && !release.prerelease && release.tag_name);
  if (!latest) return null;
  return latest.tag_name.replace(/^v/, "") || null;
}

/** Kanjo's published releases, newest first. Empty when GitHub is unreachable or rate-limited. */
export async function getReleases(): Promise<KanjoRelease[]> {
  const data = await fetchRawReleases();
  if (!data) return [];

  return data
    .filter((release) => !release.draft && !release.prerelease && release.published_at)
    .map((release) => ({
      version: release.tag_name.replace(/^v/, ""),
      url: release.html_url,
      date: (release.published_at as string).slice(0, 10),
      ...parseNotes(release.body ?? ""),
    }))
    .filter((release) => release.en.length > 0 || release.zh.length > 0);
}
