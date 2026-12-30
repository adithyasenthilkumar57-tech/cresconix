"use client";

import Link from "next/link";
import AnimatedSection from "./ui/AnimatedSection";
import { ExternalLink, Code2, ArrowUpRight, Cpu } from "lucide-react";

const PORTFOLIO_URL = "https://adithyasenthilkumar57-tech.github.io/portfolio2/";

export default function Founder() {
  return (
    <section id="founder" className="section-sm">
      <div className="container">
        <div className="divider mb-14" />

        <AnimatedSection>
          <div
            className="surface-card rounded-2xl p-7 sm:p-10 md:p-12 relative overflow-hidden"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 65% 55% at 85% 15%, rgba(59, 130, 246, 0.09) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8">
                <span className="section-label">
                  <Cpu size={13} />
                  Founder-Led Studio
                </span>
                <h2
                  className="heading-md mt-1 mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  Adithya Senthilkumar
                </h2>
                <p
                  className="font-mono-label text-xs uppercase tracking-wider mb-4"
                  style={{ color: "var(--accent-blue-l)" }}
                >
                  Founder &amp; Lead Developer • AI &amp; ML Engineer
                </p>
                <p
                  className="text-sm sm:text-base leading-relaxed max-w-2xl mb-6"
                  style={{ color: "var(--text-muted)" }}
                >
                  Computer Science (Artificial Intelligence &amp; Machine Learning)
                  engineer building modern websites, full-stack applications, and
                  automation systems. With CRESCONIX, you work directly with the
                  builder architecting your interface, backend integrations, and AI
                  capabilities.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Web Engineering",
                    "UI/UX Systems",
                    "AI & ML Solutions",
                    "Business Automation",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-label text-xs px-3 py-1.5 rounded-lg border"
                      style={{
                        color: "var(--text-secondary)",
                        borderColor: "var(--border)",
                        background: "var(--bg-elevated)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 md:items-end justify-center">
                <Link
                  href="/projects/adithya-portfolio"
                  className="btn-primary justify-center text-sm w-full md:w-auto"
                >
                  <Code2 size={16} />
                  <span>View Portfolio Case Study</span>
                  <ArrowUpRight size={15} />
                </Link>
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary justify-center text-sm w-full md:w-auto"
                  id="founder-portfolio-link"
                >
                  <span>Visit Live Portfolio</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
