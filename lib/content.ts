import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content", "work");

export type CaseStudyMeta = {
  title: string;
  slug: string;
  order: number;
  client: string;
  role: string;
  year: string;
  timeline: string;
  team: string;
  platform: string;
  domain: string;
  cover: string;
  summary: string;
  outcome: string;
  tags: string[];
  status?: "draft" | "published";
};

export type CaseStudy = {
  meta: CaseStudyMeta;
  content: string;
};

function parseFile(filename: string): CaseStudy {
  const fullPath = path.join(CONTENT_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  return {
    meta: {
      title: data.title ?? "Untitled",
      slug: data.slug ?? filename.replace(/\.mdx?$/, ""),
      order: Number(data.order ?? 99),
      client: data.client ?? "",
      role: data.role ?? "",
      year: data.year ?? "",
      timeline: data.timeline ?? "",
      team: data.team ?? "",
      platform: data.platform ?? "",
      domain: data.domain ?? "",
      cover: data.cover ?? "",
      summary: data.summary ?? "",
      outcome: data.outcome ?? "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      status: data.status ?? "published",
    },
    content,
  };
}

export function getAllCaseStudies(): CaseStudy[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => /\.mdx?$/.test(file))
    .map(parseFile)
    .filter((study) => study.meta.status !== "draft")
    .sort((a, b) => a.meta.order - b.meta.order);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getAllCaseStudies().find((study) => study.meta.slug === slug);
}

export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const all = getAllCaseStudies();
  const index = all.findIndex((study) => study.meta.slug === slug);
  if (index === -1) return undefined;
  return all[(index + 1) % all.length];
}
