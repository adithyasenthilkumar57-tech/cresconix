import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioGrid from "@/components/PortfolioGrid";
import { loadProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore websites, custom web applications, AI platforms, and WhatsApp automation systems engineered by CRESCONIX.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Case Studies | CRESCONIX",
    description:
      "Explore websites, custom web applications, AI platforms, and WhatsApp automation systems engineered by CRESCONIX.",
    url: "/projects",
  },
};

export default function ProjectsIndexPage() {
  const projects = loadProjects();

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono-label mb-6" style={{ color: "var(--text-muted)" }}>
            <Link href="/" className="hover:text-blue-400 transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft size={13} />
              Home
            </Link>
            <span>/</span>
            <span style={{ color: "var(--text-primary)" }}>Projects</span>
          </div>

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-10 border-b" style={{ borderColor: "var(--border)" }}>
            <div className="max-w-3xl">
              <span className="section-label">Portfolio Directory</span>
              <h1 className="heading-xl mt-1 mb-4" style={{ color: "var(--text-primary)" }}>
                Software, Websites &amp;{" "}
                <span className="gradient-text">AI Systems</span>
              </h1>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Inspect {projects.length} live deployments spanning AI healthcare,
                agricultural intelligence, WhatsApp CRM automation, e-commerce,
                hospitality, and interactive web engineering.
              </p>
            </div>

            <Link href="/#contact" className="btn-primary self-start lg:self-auto text-sm">
              <span>Start a Project</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Filterable Portfolio */}
          <PortfolioGrid projects={projects} />
        </div>
      </main>
      <Footer />
    </>
  );
}
