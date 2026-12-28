import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import sizeOf from "image-size";
import { SITE_URL } from "./site";

// Blog posts live in content/new-site/blog/<address>.md: a block of fields at the top, then the article in Markdown.
// They are written in the admin screen (/admin) or by hand. This file reads them and turns them into pages.

const BLOG_DIR = path.join(process.cwd(), "content/new-site/blog");
// Keep this path static and photos-only. A join from `public/` is traced into the
// serverless bundle and would pull in ~450MB of videos (over Vercel's 250MB limit).
const PHOTOS_DIR = path.join(process.cwd(), "public/assets/photos");

export type Faq = { q: string; a: string };
export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  cardLabel: string;
  readTime: string;
  author: string;
  published: string;
  updated: string;
  answer: string;
  cover: string;
  coverAlt: string;
  excerpt: string;
  keyPointsTitle: string;
  keyPoints: string[];
  faqTitle: string;
  faqs: Faq[];
  related: { label: string; href: string }[];
  order: number;
  body: string; // Markdown
};

const text = (value: unknown, fallback = "") => (typeof value === "string" ? value : value instanceof Date ? value.toISOString().slice(0, 10) : fallback);

export function getPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const posts = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
      const title = text(data.title, file);
      return {
        slug: file.replace(/\.md$/, ""),
        title,
        seoTitle: text(data.seoTitle) || `${title} | HUB Interior`,
        description: text(data.description),
        category: text(data.category, "Guide"),
        cardLabel: text(data.cardLabel) || text(data.category, "Guide"),
        readTime: text(data.readTime),
        author: text(data.author, "the HUB Interior design team"),
        published: text(data.published),
        updated: text(data.updated) || text(data.published),
        answer: text(data.answer),
        cover: text(data.cover),
        coverAlt: text(data.coverAlt),
        excerpt: text(data.excerpt) || text(data.description),
        keyPointsTitle: text(data.keyPointsTitle, "Key points"),
        keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints.map(String) : [],
        faqTitle: text(data.faqTitle, "Questions"),
        faqs: Array.isArray(data.faqs) ? data.faqs.filter((f: Faq) => f && f.q && f.a) : [],
        related: Array.isArray(data.related) ? data.related.filter((r: { label: string; href: string }) => r && r.label && r.href) : [],
        order: typeof data.order === "number" ? data.order : -1,
        body: content,
      } satisfies Post;
    });
  // Posts with an "order" keep their place; new posts (no order) come first, newest at the top.
  return posts.sort((a, b) => (a.order !== b.order ? a.order - b.order : b.published.localeCompare(a.published)));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}

// ---------- pictures ----------

/** Width and height of a picture in public/, so the page can reserve its space before it loads. */
function photoFile(src: string) {
  const filename = src.split("/").pop() ?? "";
  if (!filename || filename.includes("..") || filename.includes("/") || filename.includes("\\")) return "";
  return path.join(PHOTOS_DIR, filename);
}

export function imageSize(src: string): { width?: number; height?: number } {
  try {
    const file = photoFile(src);
    if (!file) return {};
    const size = sizeOf(fs.readFileSync(file));
    return { width: size.width, height: size.height };
  } catch {
    return {};
  }
}

/** If a smaller "-800" copy of a "-1600" picture exists, offer both so phones load the small one. */
export function imageSet(src: string): { srcSet?: string; small: string } {
  const small = src.replace(/-(1600|2400)\.webp$/, "-800.webp");
  const smallFile = photoFile(small);
  if (small !== src && smallFile && fs.existsSync(smallFile)) {
    const big = Number(src.match(/-(\d+)\.webp$/)?.[1] ?? 1600);
    return { srcSet: `${small} 800w, ${src} ${big}w`, small };
  }
  return { small: src };
}

// ---------- Markdown -> HTML ----------

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Small pieces of Markdown inside fields (bold, italic, links). */
export function inlineHtml(markdown: string): string {
  return new Marked().parseInline(markdown, { async: false }) as string;
}

/** The article body. A picture written as ![description](file "caption") becomes a figure with its caption. */
export function bodyHtml(markdown: string): string {
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      image({ href, title, text: alt }) {
        const { width, height } = imageSize(href);
        const size = width && height ? ` width="${width}" height="${height}"` : "";
        const caption = title ? `<figcaption>${escapeHtml(title)}</figcaption>` : "";
        return `<figure><img src="${escapeHtml(href)}"${size} alt="${escapeHtml(alt)}" loading="lazy" decoding="async">${caption}</figure>`;
      },
    },
  });
  const html = marked.parse(markdown, { async: false }) as string;
  // a picture on its own line arrives wrapped in <p>; a figure must not sit inside a paragraph
  return html.replace(/<p>(<figure>[\s\S]*?<\/figure>)<\/p>/g, "$1");
}

/** The whole article: key points box, body, questions and related links. */
export function articleHtml(post: Post): string {
  const parts: string[] = [];
  if (post.keyPoints.length) {
    parts.push(`<div class="keyfacts"><b>${escapeHtml(post.keyPointsTitle)}</b><ul>${post.keyPoints.map((p) => `<li>${inlineHtml(p)}</li>`).join("")}</ul></div>`);
  }
  parts.push(bodyHtml(post.body));
  if (post.faqs.length) {
    const items = post.faqs.map((f) => `<details><summary>${escapeHtml(f.q)}<i></i></summary><p>${inlineHtml(f.a)}</p></details>`).join("");
    parts.push(`<h2>${escapeHtml(post.faqTitle)}</h2><div class="qa">${items}</div>`);
  }
  if (post.related.length) {
    const links = post.related.map((r) => `<a href="${escapeHtml(r.href)}">${escapeHtml(r.label)}</a>`).join(" · ");
    parts.push(`<p style="margin-top:32px">Related: ${links}</p>`);
  }
  return parts.join("\n");
}

// ---------- structured data ----------

export function postJsonLd(post: Post) {
  const url = `${SITE_URL}/blog/${post.slug}/`;
  const data: unknown[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: post.cover ? `${SITE_URL}${post.cover}` : undefined,
      datePublished: post.published,
      dateModified: post.updated,
      author: { "@type": "Organization", name: post.author.replace(/^the /, ""), url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", name: "HUB Interior", logo: { "@type": "ImageObject", url: `${SITE_URL}/assets/img/logo_red.png` } },
      mainEntityOfPage: url,
    },
  ];
  if (post.faqs.length) {
    data.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return data;
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
