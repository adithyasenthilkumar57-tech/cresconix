import fs from "fs";
import path from "path";
import yaml from "js-yaml";

// ─── Types ────────────────────────────────────────────────────────────────────
export interface Project {
  title: string;
  category: string;
  description: string;
  gradient: string;
  accent: string;
  tag: string;
  link: string;
  emoji: string;
  isPortfolio?: boolean;
}

interface ProjectsFile {
  projects: Project[];
}

// ─── Loader (runs at build time on the server) ────────────────────────────────
export function loadProjects(): Project[] {
  const filePath = path.join(process.cwd(), "data", "projects.yaml");
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = yaml.load(raw) as ProjectsFile;
  return parsed.projects ?? [];
}
