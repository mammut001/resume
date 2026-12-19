const RELEASES_API = "https://api.github.com/repos/mammut001/kanjo/releases?per_page=30";
const REVALIDATE_SECONDS = 30 * 60;

type GitHubRelease = {
  tag_name: string;
  body: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
};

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

/**
 * Kanjo's release notes are written as an English section followed by a Chinese one, both bulleted. Split them on the
 * headings; a heading with Han characters starts the Chinese notes, anything else the English ones.
 */
function parseNotes(body: string): { en: string[]; zh: string[] } {
  const notes: { en: string[]; zh: string[] } = { en: [], zh: [] };
  let current: "en" | "zh" = "en";

  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (!line) continue;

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
      // A bullet wrapped over several lines continues the one before it.
      target[target.length - 1] += ` ${stripInline(line)}`;
    }
  }

  return notes;
}

/** Kanjo's published releases, newest first. Empty when GitHub is unreachable or rate-limited. */
export async function getReleases(): Promise<KanjoRelease[]> {
  try {
    const response = await fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return [];

    const data: GitHubRelease[] = await response.json();
    return data
      .filter((release) => !release.draft && !release.prerelease && release.published_at)
      .map((release) => ({
        version: release.tag_name.replace(/^v/, ""),
        url: release.html_url,
        date: (release.published_at as string).slice(0, 10),
        ...parseNotes(release.body ?? ""),
      }))
      .filter((release) => release.en.length > 0 || release.zh.length > 0);
  } catch {
    return [];
  }
}
