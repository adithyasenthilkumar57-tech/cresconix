// Server Component — reads projects.yaml at build time
import AnimatedSection from "./ui/AnimatedSection";
import ScrollToContact from "./ui/ScrollToContact";
import { ExternalLink, Globe, User } from "lucide-react";
import { loadProjects, type Project } from "@/lib/projects";

// ─── Card ─────────────────────────────────────────────────────────────────────
function PortfolioCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <AnimatedSection delay={index * 0.06}>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group glass rounded-2xl overflow-hidden h-full flex flex-col
                   transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
                   cursor-pointer no-underline"
        id={`portfolio-card-${index}`}
        aria-label={`Open ${project.title} – ${project.category}`}
      >
        {/* ── Preview Area ──────────────────────────────── */}
        <div
          className={`relative h-36 sm:h-44 bg-gradient-to-br ${project.gradient}
                      flex items-center justify-center overflow-hidden flex-shrink-0`}
        >
          {/* Grid overlay */}
          <div className="absolute inset-0 grid-bg opacity-60" />

          {/* Browser chrome mockup */}
          <div className="relative z-10 glass rounded-xl p-3 sm:p-4 w-4/5 shadow-2xl">
            <div className="flex items-center gap-1.5 mb-2 sm:mb-3">
              <div className="w-2 h-2 rounded-full bg-red-400/70" />
              <div className="w-2 h-2 rounded-full bg-yellow-400/70" />
              <div className="w-2 h-2 rounded-full bg-green-400/70" />
              <div
                className="flex-1 h-2 sm:h-3 rounded-full ml-2"
                style={{ background: `${project.accent}20` }}
              />
            </div>
            <div className="space-y-1.5 sm:space-y-2">
              <div className="h-1.5 sm:h-2 rounded-full w-3/4" style={{ background: `${project.accent}35` }} />
              <div className="h-1.5 sm:h-2 rounded-full w-full"  style={{ background: `${project.accent}18` }} />
              <div className="h-1.5 sm:h-2 rounded-full w-2/3"  style={{ background: `${project.accent}18` }} />
              <div className="h-1.5 sm:h-2 rounded-full w-5/6"  style={{ background: `${project.accent}10` }} />
            </div>
          </div>

          {/* Emoji accent */}
          <div className="absolute bottom-2 left-3 text-xl sm:text-2xl opacity-40 group-hover:opacity-70 transition-opacity select-none">
            {project.emoji}
          </div>

          {/* Hover glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at center, ${project.accent}18 0%, transparent 70%)`,
            }}
          />

          {/* Category tag */}
          <div
            className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3
                       text-[9px] sm:text-[10px] font-bold uppercase tracking-wider
                       px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full"
            style={{
              background: `${project.accent}22`,
              color: project.accent,
              border: `1px solid ${project.accent}35`,
            }}
          >
            {project.tag}
          </div>

          {/* Portfolio badge */}
          {project.isPortfolio && (
            <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex items-center gap-1
                            text-[9px] sm:text-[10px] font-bold uppercase tracking-wider
                            px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full
                            bg-pink-500/20 text-pink-300 border border-pink-500/30">
              <User size={8} />
              My Portfolio
            </div>
          )}
        </div>

        {/* ── Card Content ──────────────────────────────── */}
        <div className="p-4 sm:p-5 flex flex-col gap-2 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div
                className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-0.5 sm:mb-1 truncate"
                style={{ color: "var(--text-muted)" }}
              >
                {project.category}
              </div>
              <h3
                className="font-bold text-sm sm:text-base transition-colors leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {project.title}
              </h3>
            </div>

            {/* Decorative external-link icon */}
            <div
              className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 glass rounded-lg flex items-center justify-center transition-all group-hover:scale-110"
              style={{ color: "var(--text-muted)" }}
              aria-hidden="true"
            >
              <ExternalLink size={12} />
            </div>
          </div>

          <p
            className="text-xs leading-relaxed line-clamp-3"
            style={{ color: "var(--text-muted)" }}
          >
            {project.description}
          </p>

          {/* "View Live" row */}
          <div
            className="mt-auto pt-3 flex items-center gap-1.5 text-xs font-semibold transition-all group-hover:gap-2.5"
            style={{ color: project.accent }}
            aria-hidden="true"
          >
            <Globe size={11} />
            View Live Site
            <ExternalLink size={10} className="opacity-70" />
          </div>
        </div>
      </a>
    </AnimatedSection>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const projects = loadProjects();

  return (
    <section id="portfolio" className="section">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <AnimatedSection>
            <span className="section-label">Our Work</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2
              className="heading-lg mt-2"
              style={{ color: "var(--text-primary)" }}
            >
              Sites We&apos;ve{" "}
              <span className="gradient-text">Built &amp; Launched</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p
              className="text-base sm:text-lg max-w-xl mx-auto mt-4 flex items-center justify-center gap-2"
              style={{ color: "var(--text-muted)" }}
            >
              <Globe size={16} className="text-blue-400 flex-shrink-0" />
              Real projects. Real businesses. Real results.
            </p>
          </AnimatedSection>
        </div>

        {/* Grid — 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {projects.map((project, i) => (
            <PortfolioCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Footer CTA */}
        <AnimatedSection delay={0.3}>
          <div className="text-center mt-8 sm:mt-10 px-4">
            <ScrollToContact />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
