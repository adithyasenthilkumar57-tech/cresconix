import fs from "fs";
import path from "path";
import * as yaml from "js-yaml";

// ─── Types ────────────────────────────────────────────────────────────────────
export type ProjectFilterGroup =
  | "AI & SaaS"
  | "Automation"
  | "Web Platforms"
  | "E-Commerce & Hospitality";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  filterGroup: ProjectFilterGroup;
  tag: string;
  accent: string;
  status: string;
  featured?: boolean;
  isPortfolio?: boolean;
  link: string;
  repoUrl?: string;
  thumbnail: string;
  screenshot: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
}

interface ProjectsFile {
  projects: Project[];
}

// ─── Loader (runs at build time on the server) ────────────────────────────────
export function loadProjects(): Project[] {
  const filePath = path.join(process.cwd(), "data", "projects.yaml");
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = yaml.load(raw) as ProjectsFile;
  return (parsed.projects ?? []).map((p) => ({
    ...p,
    description: p.description.trim(),
    overview: p.overview.trim(),
    problem: p.problem.trim(),
    solution: p.solution.trim(),
  }));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return loadProjects().find((p) => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): Project[] {
  const all = loadProjects();
  const current = all.find((p) => p.slug === currentSlug);
  const others = all.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameGroup = others.filter((p) => p.filterGroup === current.filterGroup);
  const differentGroup = others.filter((p) => p.filterGroup !== current.filterGroup);
  return [...sameGroup, ...differentGroup].slice(0, limit);
}
