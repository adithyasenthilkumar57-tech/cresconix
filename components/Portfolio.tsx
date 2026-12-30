// Server Component — reads verified projects from data/projects.yaml
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "./ui/AnimatedSection";
import PortfolioGrid from "./PortfolioGrid";
import ScrollToContact from "./ui/ScrollToContact";
import { loadProjects } from "@/lib/projects";

export default function Portfolio() {
  const projects = loadProjects();

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="divider mb-16" />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <AnimatedSection>
              <span className="section-label">Selected Work</span>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <h2 className="heading-lg mt-1 mb-3" style={{ color: "var(--text-primary)" }}>
                Production Systems &amp;{" "}
                <span className="gradient-text">Digital Products</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.14}>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Every card opens a full technical case study with architecture details,
                feature breakdowns, real application previews, and live links.
              </p>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.18}>
            <Link
              href="/projects"
              className="btn-secondary text-sm self-start md:self-auto"
              id="portfolio-view-all"
            >
              <span>Dedicated Portfolio View</span>
              <ArrowRight size={15} />
            </Link>
          </AnimatedSection>
        </div>

        {/* Interactive Filterable Grid */}
        <PortfolioGrid projects={projects} />

        {/* Bottom CTA */}
        <AnimatedSection delay={0.2}>
          <div className="text-center mt-10 pt-6 border-t" style={{ borderColor: "var(--border)" }}>
            <ScrollToContact />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
