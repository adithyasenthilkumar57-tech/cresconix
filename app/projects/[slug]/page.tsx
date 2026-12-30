import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Layers,
  AlertCircle,
  Sparkles,
  Monitor,
  Code2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { loadProjects, getProjectBySlug, getRelatedProjects } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return loadProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${project.category}`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | CRESCONIX`,
      description: project.description,
      url: `/projects/${project.slug}`,
      images: [
        {
          url: project.thumbnail,
          width: 1344,
          height: 756,
          alt: `${project.title} — ${project.category}`,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.slug, 3);

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono-label mb-8"
            style={{ color: "var(--text-muted)" }}
          >
            <Link href="/" className="hover:text-blue-400 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-blue-400 transition-colors">
              Projects
            </Link>
            <span>/</span>
            <span style={{ color: "var(--text-primary)" }}>{project.title}</span>
          </nav>

          {/* Back Button */}
          <div className="mb-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold hover:text-blue-400 transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              <ArrowLeft size={14} />
              Back to All Projects
            </Link>
          </div>

          {/* 1. Project Introduction */}
          <header className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span
                  className="font-mono-label text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border"
                  style={{
                    color: project.accent,
                    borderColor: `${project.accent}45`,
                    background: `${project.accent}14`,
                  }}
                >
                  {project.category}
                </span>
                <span
                  className="font-mono-label text-xs px-3 py-1 rounded-full border inline-flex items-center gap-1.5"
                  style={{
                    color: "var(--text-secondary)",
                    borderColor: "var(--border)",
                    background: "var(--surface-card)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {project.status}
                </span>
              </div>

              <h1
                className="heading-xl mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                {project.title}
              </h1>

              <p
                className="text-lg sm:text-xl font-medium mb-4"
                style={{ color: "var(--text-secondary)" }}
              >
                {project.tagline}
              </p>

              <p
                className="text-sm sm:text-base leading-relaxed max-w-3xl"
                style={{ color: "var(--text-muted)" }}
              >
                {project.description}
              </p>
            </div>

            {/* Primary Project Actions */}
            <div className="lg:col-span-4 surface-card rounded-2xl p-5 sm:p-6 space-y-3">
              <div
                className="font-mono-label text-[11px] uppercase tracking-wider"
                style={{ color: "var(--text-subtle)" }}
              >
                Deployment &amp; Source
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center text-sm"
                id="project-live-link"
              >
                <span>Open Live Application</span>
                <ExternalLink size={15} />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full justify-center text-sm"
                  id="project-repo-link"
                >
                  <Code2 size={15} />
                  <span>View Source Repository</span>
                </a>
              )}

              <Link
                href="/#contact"
                className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold pt-2 text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>Request a similar build</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </header>

          {/* 2. Bespoke 16:9 Portfolio Cover */}
          <section aria-label="Portfolio cover artwork" className="mb-14">
            <div
              className="relative aspect-video w-full rounded-2xl overflow-hidden border shadow-2xl bg-slate-950"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <Image
                src={project.thumbnail}
                alt={`${project.title} — ${project.category} cover`}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
                priority
              />
            </div>
          </section>

          {/* 3. Project Overview, Problem & Solution */}
          <section className="grid md:grid-cols-3 gap-6 mb-14">
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Layers size={17} />
                </div>
                <h2 className="font-display font-bold text-lg" style={{ color: "var(--text-primary)" }}>
                  Project Overview
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {project.overview}
              </p>
            </div>

            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <AlertCircle size={17} />
                </div>
                <h2 className="font-display font-bold text-lg" style={{ color: "var(--text-primary)" }}>
                  Problem Addressed
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {project.problem}
              </p>
            </div>

            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Sparkles size={17} />
                </div>
                <h2 className="font-display font-bold text-lg" style={{ color: "var(--text-primary)" }}>
                  Solution Developed
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {project.solution}
              </p>
            </div>
          </section>

          {/* 4. Key Features & Technologies Used */}
          <section className="grid lg:grid-cols-12 gap-6 mb-14">
            <div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8">
              <h2
                className="font-display font-bold text-xl mb-5"
                style={{ color: "var(--text-primary)" }}
              >
                Key Features Implemented
              </h2>
              <ul className="space-y-3.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <CheckCircle2
                      size={17}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: project.accent }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-8 flex flex-col">
              <h2
                className="font-display font-bold text-xl mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                Technologies Used
              </h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
                Verified frameworks, UI libraries, and integrations used inside the
                live deployment repository.
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-label text-xs px-3 py-1.5 rounded-lg border"
                    style={{
                      color: "var(--text-primary)",
                      borderColor: "var(--border-strong)",
                      background: "var(--bg-elevated)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Actual Live Application Screenshot */}
          <section className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <span className="section-label">
                  <Monitor size={13} />
                  Live Application Capture
                </span>
                <h2 className="heading-md" style={{ color: "var(--text-primary)" }}>
                  Real Interface Screenshot
                </h2>
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono-label text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>{project.link}</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div
              className="surface-card rounded-2xl overflow-hidden border"
              style={{ borderColor: "var(--border-strong)" }}
            >
              {/* Clean browser bar */}
              <div
                className="px-4 py-2.5 border-b flex items-center gap-3"
                style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                </div>
                <div
                  className="flex-1 text-[11px] font-mono-label truncate px-3 py-1 rounded-md border"
                  style={{
                    color: "var(--text-muted)",
                    borderColor: "var(--border)",
                    background: "var(--bg-surface)",
                  }}
                >
                  {project.link}
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full bg-slate-950">
                <Image
                  src={project.screenshot}
                  alt={`Actual application screenshot of ${project.title}`}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* 6. Conversion CTA */}
          <section className="mb-16">
            <div
              className="surface-card rounded-2xl p-8 sm:p-10 text-center border"
              style={{
                borderColor: "rgba(59, 130, 246, 0.25)",
                background:
                  "linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(15, 23, 42, 0.4) 100%)",
              }}
            >
              <span className="section-label">Build With CRESCONIX</span>
              <h2 className="heading-md mb-3" style={{ color: "var(--text-primary)" }}>
                Need a Custom {project.category} for Your Business?
              </h2>
              <p
                className="text-sm sm:text-base max-w-xl mx-auto mb-6"
                style={{ color: "var(--text-muted)" }}
              >
                Tell us about your requirements and workflows—we design and engineer
                custom platforms built around your business goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/#contact" className="btn-primary justify-center text-sm">
                  <span>Start a Project</span>
                  <ArrowUpRight size={15} />
                </Link>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary justify-center text-sm"
                >
                  <span>Visit Live Project</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </section>

          {/* 7. Related Projects */}
          <section aria-label="Related projects">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="heading-md" style={{ color: "var(--text-primary)" }}>
                More Projects by CRESCONIX
              </h2>
              <Link
                href="/projects"
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
