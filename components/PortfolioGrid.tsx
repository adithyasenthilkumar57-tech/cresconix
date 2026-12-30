"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import type { Project, ProjectFilterGroup } from "@/lib/projects";

const FILTERS: Array<"All" | ProjectFilterGroup> = [
  "All",
  "AI & SaaS",
  "Automation",
  "Web Platforms",
  "E-Commerce & Hospitality",
];

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectFilterGroup>("All");

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: projects.length };
    for (const p of projects) {
      map[p.filterGroup] = (map[p.filterGroup] || 0) + 1;
    }
    return map;
  }, [projects]);

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((p) => p.filterGroup === activeFilter),
    [projects, activeFilter]
  );

  return (
    <div>
      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap gap-2 mb-8 sm:mb-10"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {FILTERS.map((filter) => {
          const selected = activeFilter === filter;
          const count = counts[filter] ?? 0;
          if (filter !== "All" && count === 0) return null;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveFilter(filter)}
              className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border ${
                selected
                  ? "border-blue-500/40 text-blue-400 bg-blue-500/10"
                  : "hover:border-blue-500/25"
              }`}
              style={{
                borderColor: selected ? "rgba(59, 130, 246, 0.4)" : "var(--border)",
                color: selected ? "var(--accent-blue-l)" : "var(--text-muted)",
                background: selected ? "rgba(59, 130, 246, 0.1)" : "var(--surface-card)",
              }}
            >
              <span>{filter}</span>
              <span
                className="ml-1.5 font-mono-label text-[11px] opacity-75"
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Portfolio Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filtered.map((project) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
