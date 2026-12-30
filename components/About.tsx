"use client";

import AnimatedSection from "./ui/AnimatedSection";
import { Cpu, ShieldCheck, Lightbulb, Compass, Code2 } from "lucide-react";

const pillars = [
  {
    icon: Lightbulb,
    title: "Business-First Problem Solving",
    description:
      "Every design decision and feature starts with the operational bottleneck or growth goal—whether booking tables directly, automating WhatsApp follow-ups, or launching a SaaS product.",
  },
  {
    icon: Code2,
    title: "Modern Full-Stack Engineering",
    description:
      "We build on proven, maintainable technologies—Next.js, React, TypeScript, Tailwind CSS, Node.js, Prisma, and PostgreSQL—giving your business fast, reliable software without template lock-in.",
  },
  {
    icon: Cpu,
    title: "Practical AI & Automation",
    description:
      "Beyond static web pages, we engineer intelligent workflows, Gemini-powered analysis tools, and official Meta WhatsApp Cloud API integrations that reduce manual workload.",
  },
  {
    icon: ShieldCheck,
    title: "Commitment to Craft & Quality",
    description:
      "Clean semantic code, responsive layouts across mobile and desktop, accessible keyboard navigation, and thorough pre-launch validation are built into every engagement.",
  },
];

const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Google Gemini AI",
  "Meta Cloud API",
  "Framer Motion",
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="divider mb-16" />

        {/* Editorial Top Row */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-14">
          <div className="lg:col-span-5">
            <AnimatedSection>
              <span className="section-label">
                <Compass size={13} />
                About CRESCONIX
              </span>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <h2 className="heading-lg mt-1" style={{ color: "var(--text-primary)" }}>
                Building Digital Experiences That{" "}
                <span className="gradient-text">Help Businesses Grow</span>
              </h2>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <AnimatedSection delay={0.12}>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                CRESCONIX is a focused software development studio specializing in
                website development, custom web applications, AI-powered solutions,
                and business automation for startups, restaurants, entrepreneurs, and
                growing companies.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.18}>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                We approach every engagement as software engineering paired with
                thoughtful product design. Instead of handing clients bloated
                templates, we architect fast, purposeful interfaces and reliable
                backend systems tailored directly to how your business operates and
                converts customers.
              </p>
            </AnimatedSection>

            {/* Core Technical Capabilities Strip */}
            <AnimatedSection delay={0.22}>
              <div className="pt-2">
                <div
                  className="font-mono-label text-[11px] uppercase tracking-wider mb-3"
                  style={{ color: "var(--text-subtle)" }}
                >
                  Core Engineering Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label text-xs px-3 py-1.5 rounded-lg border"
                      style={{
                        color: "var(--text-secondary)",
                        borderColor: "var(--border)",
                        background: "var(--surface-card)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* 4 Editorial Discipline Columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={item.title} delay={0.08 * i}>
                <div
                  className="surface-card rounded-2xl p-6 h-full flex flex-col border-t-2"
                  style={{ borderTopColor: "rgba(59, 130, 246, 0.45)" }}
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                    <Icon size={18} strokeWidth={1.85} />
                  </div>
                  <h3
                    className="font-display font-bold text-base mb-2"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
