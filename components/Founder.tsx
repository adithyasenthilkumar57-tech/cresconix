"use client";

import AnimatedSection from "./ui/AnimatedSection";
import { ExternalLink, Code2, Brain } from "lucide-react";

// Update this with your actual portfolio2 Vercel URL
const PORTFOLIO_URL = "https://adithyasenthilkumar57-tech.github.io/portfolio2/";

export default function Founder() {
  return (
    <section id="founder" className="section-sm">
      <div className="container">
        <div className="divider mb-16" />

        <AnimatedSection>
          <div
            className="max-w-3xl mx-auto glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Background glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.08) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              {/* Avatar */}
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-blue-500/25 mx-auto">
                  A
                </div>
                <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                  <Brain size={13} className="text-white" />
                </div>
              </div>

              {/* Label */}
              <span className="section-label mb-4">Built by a Builder</span>

              {/* Name & Role */}
              <h2 className="heading-md mt-3 mb-1" style={{ color: "var(--text-primary)" }}>
                Adithya Senthilkumar
              </h2>
              <p
                className="text-sm font-semibold uppercase tracking-wider mb-5"
                style={{ color: "var(--text-muted)" }}
              >
                Founder & Lead Developer
              </p>

              {/* Bio */}
              <p
                className="leading-relaxed max-w-lg mx-auto text-base mb-8"
                style={{ color: "var(--text-muted)" }}
              >
                A Computer Science (AI & ML) engineer building premium websites and
                automation tools for businesses worldwide. CRESCONIX is led founder-first
                — you work directly with the person who designs and builds your site.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {["Web Design", "Frontend Dev", "AI & ML", "Automation"].map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-semibold glass rounded-full px-3 py-1.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* CTA — links to portfolio2 */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm inline-flex items-center gap-2"
                  id="founder-portfolio-link"
                  style={{ padding: "0.625rem 1.25rem" }}
                >
                  <Code2 size={15} />
                  View My Portfolio
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <div className="divider mt-16" />
      </div>
    </section>
  );
}
