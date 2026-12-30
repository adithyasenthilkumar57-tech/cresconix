"use client";

import AnimatedSection from "./ui/AnimatedSection";
import {
  Cpu,
  Layers,
  Briefcase,
  Smartphone,
  Server,
  Bot,
  MessageSquare,
} from "lucide-react";

const strengths = [
  {
    icon: Cpu,
    title: "Modern Technology Stack",
    description:
      "Built with Next.js, React, TypeScript, Tailwind CSS, Node.js, and modern databases for long-term maintainability and fast page loads.",
  },
  {
    icon: Layers,
    title: "Custom-Built Solutions",
    description:
      "Every layout, component, and workflow is engineered specifically around your brand and product requirements—never cookie-cutter templates.",
  },
  {
    icon: Briefcase,
    title: "Business-Oriented Development",
    description:
      "We structure interfaces around real customer actions: quote requests, table bookings, product discovery, and streamlined operations.",
  },
  {
    icon: Smartphone,
    title: "Responsive Interfaces",
    description:
      "Consistent usability, clean typography, and crisp layouts engineered across smartphones, tablets, laptops, and large monitors.",
  },
  {
    icon: Server,
    title: "Scalable Architecture",
    description:
      "Modular components, clean data schemas, and typed APIs designed so your application can expand cleanly as your business grows.",
  },
  {
    icon: Bot,
    title: "AI & Automation Capabilities",
    description:
      "Hands-on experience shipping Gemini AI integrations, diagnostic tools, and official WhatsApp CRM automation platforms.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    description:
      "Direct founder-led collaboration from initial discovery through deployment, with transparent milestones and zero agency middlemen.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <div className="divider mb-16" />

        <div className="max-w-3xl mb-12">
          <AnimatedSection>
            <span className="section-label">Why Choose CRESCONIX</span>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h2 className="heading-lg mt-1 mb-4" style={{ color: "var(--text-primary)" }}>
              Engineering Rigor Meets{" "}
              <span className="gradient-text">Commercial Clarity</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.14}>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
              We focus on building reliable, modern software and digital products that
              represent your company well and perform cleanly in production.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {strengths.map((item, i) => {
            const Icon = item.icon;
            const isWideLast = i === strengths.length - 1;
            return (
              <AnimatedSection
                key={item.title}
                delay={i * 0.05}
                className={isWideLast ? "sm:col-span-2 lg:col-span-3" : ""}
              >
                <div
                  id={`why-card-${i}`}
                  className={`card-interactive rounded-2xl p-6 h-full flex ${
                    isWideLast ? "flex-col sm:flex-row sm:items-center gap-5" : "flex-col gap-4"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                    <Icon size={19} strokeWidth={1.85} />
                  </div>
                  <div>
                    <h3
                      className="font-display font-bold text-base sm:text-lg mb-1.5"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
