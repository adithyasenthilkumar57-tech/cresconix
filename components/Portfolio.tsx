"use client";

import AnimatedSection from "./ui/AnimatedSection";
import { ExternalLink, Globe, User } from "lucide-react";

// ─── REAL PROJECTS WITH LIVE VERCEL LINKS ────────────────────────────────────
const projects = [
  {
    title: "HealixAI",
    category: "AI Health Platform",
    description:
      "AI-powered health assistant with intelligent symptom analysis, personalised wellness insights, and smart consultation flow.",
    gradient: "from-emerald-600/30 to-teal-800/30",
    accent: "#10b981",
    tag: "HealthTech",
    link: "https://healixai-phi.vercel.app/",
    emoji: "🏥",
  },
  {
    title: "EduHubX",
    category: "Education Platform",
    description:
      "Modern online learning platform with course management, student dashboards, and interactive progress tracking.",
    gradient: "from-blue-600/30 to-indigo-800/30",
    accent: "#3b82f6",
    tag: "EdTech",
    link: "https://eduhubx-theta.vercel.app/",
    emoji: "📚",
  },
  {
    title: "Titan",
    category: "Business Website",
    description:
      "Bold, premium business website with immersive animations, strong brand identity, and clear conversion funnels.",
    gradient: "from-violet-600/30 to-purple-800/30",
    accent: "#8b5cf6",
    tag: "Business",
    link: "https://titan-alpha-nine.vercel.app/",
    emoji: "⚡",
  },
  {
    title: "Café Model",
    category: "Restaurant & Café",
    description:
      "Warm, inviting café website with digital menu, online reservations, and beautiful food photography integration.",
    gradient: "from-amber-600/30 to-orange-800/30",
    accent: "#f59e0b",
    tag: "Hospitality",
    link: "https://cafemodel.vercel.app/",
    emoji: "☕",
  },
  {
    title: "E-commerce Store",
    category: "E-commerce",
    description:
      "Full-featured online store with product filters, cart, secure checkout, and mobile-first responsive design.",
    gradient: "from-cyan-600/30 to-blue-800/30",
    accent: "#06b6d4",
    tag: "Retail",
    link: "https://ecommerce-adi-alpha.vercel.app/",
    emoji: "🛒",
  },
  {
    title: "Agriculture Platform",
    category: "Web Application",
    description:
      "Modern agriculture management platform connecting farmers with markets, resources, and real-time data insights.",
    gradient: "from-green-600/30 to-emerald-800/30",
    accent: "#22c55e",
    tag: "AgriTech",
    link: "https://agriculture2-696a.vercel.app/",
    emoji: "🌾",
  },
  {
    title: "FLR Studio",
    category: "Business / Landing Page",
    description:
      "High-impact business landing page with premium design, smooth animations, and strong conversion-focused layout.",
    gradient: "from-rose-600/30 to-pink-800/30",
    accent: "#f43f5e",
    tag: "Business",
    link: "https://flr-rouge.vercel.app/",
    emoji: "🚀",
  },
  {
    title: "WhatsApp Automation",
    category: "Automation Tool",
    description:
      "WhatsApp CRM & automation platform for businesses — streamline customer communication and scale operations.",
    gradient: "from-green-700/30 to-teal-800/30",
    accent: "#25d366",
    tag: "Automation",
    link: "https://whatsapp-automation-five-alpha.vercel.app/",
    emoji: "💬",
  },
  {
    title: "Fitness Studio Website",
    category: "Business Website",
    description:
      "Premium fitness studio website with class schedules, trainer profiles, and a seamless booking experience.",
    gradient: "from-orange-600/30 to-red-800/30",
    accent: "#f97316",
    tag: "Fitness",
    link: "https://website-gules-pi-63.vercel.app/",
    emoji: "💪",
  },
  {
    title: "AI Portfolio",
    category: "Portfolio Website",
    description:
      "Futuristic AI-powered developer portfolio showcasing projects, skills, and professional experience with stunning UI.",
    gradient: "from-indigo-600/30 to-blue-800/30",
    accent: "#6366f1",
    tag: "Portfolio",
    link: "https://ai-portfolio-f3r7.vercel.app/",
    emoji: "🤖",
  },
  {
    title: "Personal Portfolio",
    category: "Portfolio Website",
    description:
      "Sleek, modern developer portfolio — the work behind CRESCONIX. Clean design, real projects, real story.",
    gradient: "from-pink-600/30 to-rose-800/30",
    accent: "#ec4899",
    tag: "Portfolio",
    link: "https://adithyasenthilkumar57-tech.github.io/portfolio2/",
    emoji: "🎨",
    isPortfolio: true,
  },
];

function PortfolioCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <AnimatedSection delay={index * 0.06}>
      <div
        className="group glass rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:-translate-y-2 cursor-default"
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 60px ${project.accent}22`;
          (e.currentTarget as HTMLDivElement).style.borderColor = `${project.accent}35`;
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "";
          (e.currentTarget as HTMLDivElement).style.borderColor = "";
        }}
        id={`portfolio-card-${index}`}
      >
        {/* Preview Area */}
        <div
          className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden flex-shrink-0`}
        >
          {/* Grid overlay */}
          <div className="absolute inset-0 grid-bg opacity-60" />

          {/* Browser chrome mockup */}
          <div className="relative z-10 glass rounded-xl p-4 w-4/5 shadow-2xl">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-2 h-2 rounded-full bg-red-400/70" />
              <div className="w-2 h-2 rounded-full bg-yellow-400/70" />
              <div className="w-2 h-2 rounded-full bg-green-400/70" />
              <div
                className="flex-1 h-3 rounded-full ml-2"
                style={{ background: `${project.accent}20` }}
              />
            </div>
            <div className="space-y-2">
              <div className="h-2 rounded-full w-3/4" style={{ background: `${project.accent}35` }} />
              <div className="h-2 rounded-full w-full"  style={{ background: `${project.accent}18` }} />
              <div className="h-2 rounded-full w-2/3"  style={{ background: `${project.accent}18` }} />
              <div className="h-2 rounded-full w-5/6"  style={{ background: `${project.accent}10` }} />
            </div>
          </div>

          {/* Emoji accent */}
          <div className="absolute bottom-2 left-3 text-2xl opacity-40 group-hover:opacity-70 transition-opacity select-none">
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
            className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
            style={{
              background: `${project.accent}22`,
              color: project.accent,
              border: `1px solid ${project.accent}35`,
            }}
          >
            {project.tag}
          </div>

          {/* Portfolio badge */}
          {"isPortfolio" in project && project.isPortfolio && (
            <div className="absolute top-3 left-3 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
              <User size={9} />
              My Portfolio
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-5 flex flex-col gap-2 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wider mb-1"
                style={{ color: "var(--text-muted)" }}
              >
                {project.category}
              </div>
              <h3
                className="font-bold text-base transition-colors"
                style={{ color: "var(--text-primary)" }}
              >
                {project.title}
              </h3>
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 w-8 h-8 glass rounded-lg flex items-center justify-center transition-all hover:scale-110"
              style={{ color: "var(--text-muted)" }}
              aria-label={`View ${project.title} live`}
            >
              <ExternalLink size={13} />
            </a>
          </div>

          <p
            className="text-xs leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            {project.description}
          </p>

          {/* Live site link */}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto pt-3 flex items-center gap-1.5 text-xs font-semibold transition-all group-hover:gap-2.5"
            style={{ color: project.accent }}
          >
            <Globe size={11} />
            View Live Site
            <ExternalLink size={10} className="opacity-70" />
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="text-center mb-14">
          <AnimatedSection>
            <span className="section-label">Our Work</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2
              className="heading-lg mt-2"
              style={{ color: "var(--text-primary)" }}
            >
              Sites We&apos;ve{" "}
              <span className="gradient-text">Built & Launched</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p
              className="text-lg max-w-xl mx-auto mt-4 flex items-center justify-center gap-2"
              style={{ color: "var(--text-muted)" }}
            >
              <Globe size={16} className="text-blue-400" />
              Real projects. Real businesses. Real results.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <PortfolioCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="text-center mt-10">
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Every project is designed from scratch for your specific brand.{" "}
              <button
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="underline underline-offset-2 hover:text-blue-400 transition-colors"
              >
                Let&apos;s build yours →
              </button>
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
