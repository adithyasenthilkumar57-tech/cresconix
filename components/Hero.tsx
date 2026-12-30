"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers, Cpu, MessageSquareCode, CheckCircle2 } from "lucide-react";

const showcaseTracks = [
  {
    id: "ai-platforms",
    label: "AI Systems",
    icon: Cpu,
    accent: "#10b981",
    projectSlug: "healixai",
    projectTitle: "HealixAI",
    category: "AI Healthcare Platform",
    thumbnail: "/projects/thumbnails/healixai.webp",
    summary:
      "Bilingual AI symptom triage, report interpretation, and clinical workflow engineering built on Next.js & Gemini.",
    stack: ["Next.js", "Google Gemini", "i18next", "Recharts"],
  },
  {
    id: "automation-crm",
    label: "Automation",
    icon: MessageSquareCode,
    accent: "#25d366",
    projectSlug: "nexeon-whatsapp-crm",
    projectTitle: "Nexeon WhatsApp CRM",
    category: "SaaS Messaging & Automation",
    thumbnail: "/projects/thumbnails/nexeon-whatsapp-crm.webp",
    summary:
      "Automated Meta Cloud API campaigns, dynamic templates, and PostgreSQL analytics pipelines built for operational scale.",
    stack: ["React", "Express", "Prisma", "Meta Cloud API"],
  },
  {
    id: "web-experiences",
    label: "Web Platforms",
    icon: Layers,
    accent: "#f59e0b",
    projectSlug: "velvet-bean",
    projectTitle: "Velvet Bean",
    category: "Hospitality & Reservations",
    thumbnail: "/projects/thumbnails/velvet-bean.webp",
    summary:
      "Custom-engineered brand storefronts, booking journeys, and digital product experiences tailored to convert.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = showcaseTracks[activeIndex];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center overflow-hidden grid-bg pt-24 pb-16 md:pt-28 md:pb-24"
    >
      <div className="noise-overlay" />

      {/* Subtle architectural radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 65% 20%, rgba(59, 130, 246, 0.12) 0%, transparent 70%), radial-gradient(ellipse 50% 45% at 15% 80%, rgba(249, 115, 22, 0.06) 0%, transparent 65%)",
        }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Positioning, Headline & Conversion CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="section-label">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-blue-400"
                  style={{ animation: "pulse-dot 2.2s ease-in-out infinite" }}
                />
                Digital Solutions • Web Development • AI &amp; Automation
              </span>
            </motion.div>

            <motion.h1
              className="heading-xl mt-2 mb-6"
              style={{ color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Engineering Digital Experiences{" "}
              <span className="gradient-text">That Move Businesses Forward.</span>
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg leading-relaxed max-w-2xl mb-8"
              style={{ color: "var(--text-muted)" }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              We build modern websites, intelligent applications and AI-powered
              automation that help businesses operate smarter and grow faster.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3.5 mb-10"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
            >
              <button
                type="button"
                onClick={() => scrollTo("portfolio")}
                className="btn-primary justify-center"
                id="hero-cta-primary"
              >
                <span>Explore Our Work</span>
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="btn-secondary justify-center"
                id="hero-cta-secondary"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={16} />
              </button>
            </motion.div>

            {/* Grounded Engineering Highlights (no fabricated stats) */}
            <motion.div
              className="pt-6 border-t grid grid-cols-1 sm:grid-cols-3 gap-4"
              style={{ borderColor: "var(--border)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
            >
              {[
                { label: "Portfolio", value: "11 Live Deployments" },
                { label: "Architecture", value: "Custom Full-Stack Code" },
                { label: "Capabilities", value: "Web, AI & Automation" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="text-blue-400 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div
                      className="font-mono-label text-[11px] uppercase tracking-wider"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {item.label}
                    </div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Product-Inspired System Composition */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="surface-card rounded-2xl p-4 sm:p-5 relative overflow-hidden"
              style={{ borderColor: "var(--border-strong)" }}
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b" style={{ borderColor: "var(--border)" }}>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span
                    className="font-mono-label text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Cresconix Capability Preview
                  </span>
                </div>
                <Link
                  href="/projects"
                  className="font-mono-label text-[11px] text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1"
                >
                  All 11 Projects
                  <ArrowUpRight size={12} />
                </Link>
              </div>

              {/* Track Switcher Tabs */}
              <div className="grid grid-cols-3 gap-1.5 mb-4" role="tablist" aria-label="Capability tracks">
                {showcaseTracks.map((track, idx) => {
                  const selected = idx === activeIndex;
                  const Icon = track.icon;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIndex(idx)}
                      className={`px-2.5 py-2 rounded-lg text-left transition-all border ${
                        selected
                          ? "bg-blue-500/10 border-blue-500/35"
                          : "border-transparent hover:bg-blue-500/5"
                      }`}
                    >
                      <Icon
                        size={14}
                        className="mb-1"
                        style={{ color: selected ? track.accent : "var(--text-muted)" }}
                      />
                      <div
                        className="text-[11px] font-semibold leading-tight truncate"
                        style={{ color: selected ? "var(--text-primary)" : "var(--text-muted)" }}
                      >
                        {track.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Project Preview Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <Link
                    href={`/projects/${current.projectSlug}`}
                    className="group block rounded-xl overflow-hidden border transition-colors"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                      <Image
                        src={current.thumbnail}
                        alt={`${current.projectTitle} — ${current.category}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                        <div>
                          <div
                            className="font-mono-label text-[10px] uppercase tracking-wider"
                            style={{ color: current.accent }}
                          >
                            {current.category}
                          </div>
                          <div className="font-display font-bold text-white text-base leading-tight">
                            {current.projectTitle}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-md px-2.5 py-1 group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors">
                          Case Study
                          <ArrowUpRight size={12} />
                        </span>
                      </div>
                    </div>
                  </Link>

                  <p
                    className="text-xs leading-relaxed mt-3.5 mb-3"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {current.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {current.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label text-[10px] px-2.5 py-1 rounded-md border"
                        style={{
                          color: "var(--text-secondary)",
                          borderColor: "var(--border)",
                          background: "var(--bg-elevated)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
