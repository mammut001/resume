import fs from "fs";
import path from "path";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import imageSize from "image-size";

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  lang?: string;
  cover?: string;
  tags: string[];
}

export interface PostMeta extends PostFrontmatter {
  slug: string;
}

export interface Post extends PostMeta {
  content: string;
  html: string;
}

const POSTS_DIR = path.join(process.cwd(), "content/posts");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const YOUTUBE_HOST = "www.youtube-nocookie.com";

export function getImageDimensions(
  src: string
): { width: number; height: number } | null {
  if (!src.startsWith("/")) return null;
  const filePath = path.join(PUBLIC_DIR, path.normalize(src));
  if (!filePath.startsWith(PUBLIC_DIR + path.sep)) return null;
  try {
    const { width, height } = imageSize(fs.readFileSync(filePath));
    return width && height ? { width, height } : null;
  } catch {
    return null;
  }
}

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function parseFrontmatter(fileContent: string): {
  data: Partial<PostFrontmatter>;
  content: string;
} {
  const normalized = fileContent.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---")) {
    return { data: {}, content: normalized };
  }

  const endMatch = normalized.indexOf("\n---", 3);
  if (endMatch === -1) {
    return { data: {}, content: normalized };
  }

  const frontmatterRaw = normalized.slice(3, endMatch).trim();
  const content = normalized.slice(endMatch + 4).replace(/^\n+/, "");

  const data: Record<string, string | string[]> = {};
  const lines = frontmatterRaw.split("\n");
  let currentKey: string | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    // List item under currentKey (e.g. - tag)
    if (currentKey && /^\s*-\s+/.test(line)) {
      const val = trimmed.replace(/^-\s+/, "").trim().replace(/^['"](.*)['"]$/, "$1");
      const existing = data[currentKey];
      if (Array.isArray(existing)) {
        existing.push(val);
      } else {
        data[currentKey] = [val];
      }
      continue;
    }

    const colonIndex = line.indexOf(":");
    if (colonIndex !== -1) {
      const key = line.slice(0, colonIndex).trim();
      const val = line.slice(colonIndex + 1).trim();

      if (!val) {
        currentKey = key;
        data[key] = [];
        continue;
      }

      currentKey = key;

      if (val.startsWith("[") && val.endsWith("]")) {
        const inner = val.slice(1, -1).trim();
        data[key] = inner
          ? inner
              .split(",")
              .map((item) => item.trim().replace(/^['"](.*)['"]$/, "$1"))
              .filter(Boolean)
          : [];
      } else if (key === "tags" && val.includes(",")) {
        data[key] = val
          .split(",")
          .map((item) => item.trim().replace(/^['"](.*)['"]$/, "$1"))
          .filter(Boolean);
      } else if (key === "tags") {
        const cleaned = val.replace(/^['"](.*)['"]$/, "$1");
        data[key] = cleaned ? [cleaned] : [];
      } else {
        data[key] = val.replace(/^['"](.*)['"]$/, "$1");
      }
    }
  }

  const asString = (value: string | string[] | undefined) =>
    typeof value === "string" ? value : undefined;

  return {
    data: {
      title: asString(data.title) ?? "",
      description: asString(data.description) ?? "",
      date: asString(data.date) ?? "",
      lang: asString(data.lang),
      cover: asString(data.cover),
      tags: Array.isArray(data.tags)
        ? data.tags
        : data.tags
        ? [data.tags]
        : [],
    },
    content,
  };
}

export function getPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs.readdirSync(POSTS_DIR).filter((file) => file.endsWith(".md"));
  const posts: PostMeta[] = [];

  for (const file of files) {
    const slug = file.replace(/\.md$/, "");
    const filePath = path.join(POSTS_DIR, file);
    try {
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data } = parseFrontmatter(raw);

      posts.push({
        slug,
        title: data.title || slug,
        description: data.description || "",
        date: data.date || "",
        lang: data.lang,
        cover: data.cover,
        tags: data.tags || [],
      });
    } catch (e) {
      console.error(`Error reading post ${file}:`, e);
    }
  }

  return posts.sort((a, b) => {
    const timeA = a.date ? new Date(a.date).getTime() : 0;
    const timeB = b.date ? new Date(b.date).getTime() : 0;
    return timeB - timeA;
  });
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const safeSlug = path.basename(slug);
  const filePath = path.join(POSTS_DIR, `${safeSlug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = parseFrontmatter(raw);

    marked.use({
      gfm: true,
      renderer: {
        image({ href, title, text }) {
          const dims = href ? getImageDimensions(href) : null;
          const attributes = [
            `src="${escapeAttribute(href ?? "")}"`,
            `alt="${escapeAttribute(text ?? "")}"`,
            title ? `title="${escapeAttribute(title)}"` : "",
            dims ? `width="${dims.width}" height="${dims.height}"` : "",
            'loading="lazy"',
            'decoding="async"',
          ]
            .filter(Boolean)
            .join(" ");
          return `<img ${attributes} />`;
        },
      },
    });

    const html = sanitizeHtml(await marked.parse(content), {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat([
        "img",
        "iframe",
        "figure",
        "figcaption",
        "h1",
        "h2",
        "del",
      ]),
      allowedAttributes: {
        ...sanitizeHtml.defaults.allowedAttributes,
        a: ["href", "name", "target", "rel", "title"],
        div: ["class"],
        img: [
          "src",
          "alt",
          "title",
          "width",
          "height",
          "loading",
          "decoding",
        ],
        iframe: [
          "src",
          "title",
          "loading",
          "sandbox",
          "allow",
          "width",
          "height",
          "data-auto-height",
        ],
      },
      allowedIframeHostnames: ["french.paytonpei.top", YOUTUBE_HOST],
      transformTags: {
        iframe: (tagName, attribs) => ({
          tagName,
          attribs: {
            ...attribs,
            ...(attribs.src?.startsWith(`https://${YOUTUBE_HOST}/embed/`)
              ? {
                  sandbox:
                    "allow-scripts allow-same-origin allow-presentation allow-popups",
                  allow: "encrypted-media; picture-in-picture; fullscreen",
                }
              : { sandbox: "allow-scripts allow-same-origin" }),
          },
        }),
      },
    });

    return {
      slug: safeSlug,
      title: data.title || safeSlug,
      description: data.description || "",
      date: data.date || "",
      lang: data.lang,
      cover: data.cover,
      tags: data.tags || [],
      content,
      html,
    };
  } catch (e) {
    console.error(`Error loading post ${safeSlug}:`, e);
    return null;
  }
}
