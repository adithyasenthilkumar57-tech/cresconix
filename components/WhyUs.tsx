"use client";

import AnimatedSection from "./ui/AnimatedSection";
import { Layers, Zap, User, Gem } from "lucide-react";

const reasons = [
  {
    icon: Layers,
    title: "Custom-Built, Not Templated",
    description:
      "Every site is designed for your business specifically — no Wix templates, no copy-pasted layouts. You get a site that feels uniquely yours.",
    color: "text-blue-400",
    bg: "from-blue-500/15 to-blue-600/5",
    border: "rgba(59,130,246,0.2)",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description:
      "Modern tools mean faster delivery without cutting corners. Get your first design concepts in 48 hours and go live in days, not months.",
    color: "text-yellow-400",
    bg: "from-yellow-500/15 to-orange-500/5",
    border: "rgba(234,179,8,0.2)",
  },
  {
    icon: User,
    title: "Founder-Led",
    description:
      "You work directly with the person building your site — no account managers, no middlemen. Direct communication, better results.",
    color: "text-violet-400",
    bg: "from-violet-500/15 to-purple-600/5",
    border: "rgba(139,92,246,0.2)",
  },
  {
    icon: Gem,
    title: "Premium Design Standard",
    description:
      "Dark, modern, glassmorphism-inspired aesthetic that stands out in any industry. Your site will look premium from day one.",
    color: "text-cyan-400",
    bg: "from-cyan-500/15 to-blue-600/5",
    border: "rgba(6,182,212,0.2)",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-14">
          <AnimatedSection>
            <span className="section-label">Why CRESCONIX</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="heading-lg mt-2" style={{ color: "var(--text-primary)" }}>
              Built Different.{" "}
              <span className="gradient-text">By Design.</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p
              className="text-lg max-w-xl mx-auto mt-4"
              style={{ color: "var(--text-muted)" }}
            >
              We&apos;re not another agency. We&apos;re a focused studio that does one
              thing exceptionally well: building websites that convert.
            </p>
          </AnimatedSection>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {reasons.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <div
                className="group glass rounded-2xl p-7 h-full flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 cursor-default"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = item.border;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "";
                }}
                id={`why-card-${i}`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.bg} border flex items-center justify-center flex-shrink-0 transition-all duration-300`}
                  style={{ borderColor: item.border }}
                >
                  <item.icon size={22} className={item.color} />
                </div>

                <div>
                  <h3
                    className="font-bold text-lg mb-2 transition-colors"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {item.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
