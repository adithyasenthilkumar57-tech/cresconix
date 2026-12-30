"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, User } from "lucide-react";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const visibleTech = project.technologies.slice(0, 3);
  const extraCount = Math.max(0, project.technologies.length - 3);

  return (
    <article
      className="group card-interactive rounded-2xl overflow-hidden flex flex-col h-full"
      id={`project-card-${project.slug}`}
    >
      {/* 16:9 Designed Portfolio Cover */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-video w-full overflow-hidden block bg-slate-950"
        aria-label={`View case study for ${project.title}`}
      >
        <Image
          src={project.thumbnail}
          alt={`${project.title} — ${project.category} portfolio cover`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />

        {/* Subtle gradient legibility overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25 opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {project.isPortfolio ? (
            <span className="inline-flex items-center gap-1 font-mono-label text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/35 backdrop-blur-md">
              <User size={10} />
              Founder Portfolio
            </span>
          ) : (
            <span />
          )}

          <span
            className="font-mono-label text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md border"
            style={{
              background: "rgba(6, 8, 15, 0.72)",
              borderColor: `${project.accent}55`,
              color: "#f8fafc",
            }}
          >
            {project.tag}
          </span>
        </div>

        {/* Hover Overlay Prompt */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <span className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-white/90">
            Explore Project Details
          </span>
          <span className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-lg">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div
          className="font-mono-label text-[11px] uppercase tracking-wider mb-1"
          style={{ color: project.accent }}
        >
          {project.category}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="group/title inline-block mb-2"
        >
          <h3
            className="font-display font-bold text-lg leading-snug group-hover/title:text-blue-400 transition-colors"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </h3>
        </Link>

        <p
          className="text-sm leading-relaxed line-clamp-2 mb-4"
          style={{ color: "var(--text-muted)" }}
        >
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="font-mono-label text-[11px] px-2.5 py-1 rounded-md border"
              style={{
                color: "var(--text-secondary)",
                borderColor: "var(--border)",
                background: "var(--bg-elevated)",
              }}
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span
              className="font-mono-label text-[11px] px-2 py-1 rounded-md border"
              style={{
                color: "var(--text-subtle)",
                borderColor: "var(--border)",
              }}
            >
              +{extraCount}
            </span>
          )}
        </div>

        {/* Footer Actions (non-nested valid links) */}
        <div
          className="mt-auto pt-3.5 border-t flex items-center justify-between gap-3"
          style={{ borderColor: "var(--border)" }}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>View Project</span>
            <ArrowUpRight size={14} />
          </Link>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md border hover:border-blue-500/40 hover:text-blue-400 transition-colors"
            style={{
              color: "var(--text-muted)",
              borderColor: "var(--border)",
            }}
            aria-label={`Open live site for ${project.title}`}
          >
            <span>Live Site</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </article>
  );
}
