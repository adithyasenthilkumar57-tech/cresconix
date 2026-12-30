"use client";

import AnimatedSection from "./ui/AnimatedSection";
import {
  Globe,
  AppWindow,
  BrainCircuit,
  Workflow,
  BotMessageSquare,
  Wrench,
  Check,
} from "lucide-react";

interface Service {
  icon: React.ElementType;
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  accent: string;
}

const services: Service[] = [
  {
    icon: Globe,
    number: "01",
    title: "Website Development",
    description:
      "Fast, mobile-ready websites engineered around brand credibility, search visibility, and clear visitor conversion paths—never off-the-shelf templates.",
    capabilities: [
      "Custom responsive UI architecture",
      "Technical SEO & structured metadata",
      "High-speed rendering & clean semantics",
      "Conversion-focused landing pages",
    ],
    accent: "#3b82f6",
  },
  {
    icon: AppWindow,
    number: "02",
    title: "Web Application Development",
    description:
      "Full-stack web platforms, interactive dashboards, booking engines, and custom storefronts built with modern frameworks and structured databases.",
    capabilities: [
      "Next.js, React & TypeScript frontends",
      "Secure auth & role-based dashboards",
      "Interactive catalogs, carts & configurators",
      "PostgreSQL, Prisma & REST/API layers",
    ],
    accent: "#6366f1",
  },
  {
    icon: BrainCircuit,
    number: "03",
    title: "AI Solutions",
    description:
      "Practical AI features embedded directly into real business products—from diagnostic triage and document analysis to predictive scoring workflows.",
    capabilities: [
      "Google Gemini & LLM integration",
      "Document, image & report intelligence",
      "Multilingual AI user experiences",
      "Predictive scoring & decision support",
    ],
    accent: "#06b6d4",
  },
  {
    icon: Workflow,
    number: "04",
    title: "Business Automation",
    description:
      "Connected software workflows that eliminate repetitive manual tasks—linking lead capture, CRM pipelines, scheduled notifications, and reporting.",
    capabilities: [
      "Automated lead & inquiry routing",
      "Campaign scheduling & queue control",
      "CSV/Excel ingestion & validation",
      "Analytics & delivery monitoring",
    ],
    accent: "#10b981",
  },
  {
    icon: BotMessageSquare,
    number: "05",
    title: "Chatbot Development",
    description:
      "Automated customer assistants and official Meta WhatsApp Cloud API messaging systems that answer inquiries, qualify leads, and scale support 24/7.",
    capabilities: [
      "Official Meta WhatsApp Cloud API setup",
      "Dynamic template & variable engines",
      "Conversational AI support assistants",
      "Human handoff & escalation flows",
    ],
    accent: "#25d366",
  },
  {
    icon: Wrench,
    number: "06",
    title: "Custom Digital Solutions",
    description:
      "Tailored engineering for specialized business workflows—whether modernizing an outdated digital presence or building interactive product tools from scratch.",
    capabilities: [
      "Legacy website modernization & redesigns",
      "Interactive product & equipment studios",
      "Third-party payment & map integrations",
      "Ongoing iteration & technical support",
    ],
    accent: "#f97316",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="divider mb-16" />

        {/* Header */}
        <div className="max-w-3xl mb-12 md:mb-14">
          <AnimatedSection>
            <span className="section-label">Capabilities &amp; Services</span>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h2 className="heading-lg mt-1 mb-4" style={{ color: "var(--text-primary)" }}>
              Software Built to Solve{" "}
              <span className="gradient-text">Real Business Bottlenecks</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.14}>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
              From customer-facing websites for local businesses and restaurants to
              full-stack SaaS platforms and AI automation—every system is designed
              for clarity, performance, and measurable business utility.
            </p>
          </AnimatedSection>
        </div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={index * 0.06}>
                <article
                  id={`service-card-${index}`}
                  className="card-interactive rounded-2xl p-6 sm:p-7 h-full flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border"
                      style={{
                        background: `${service.accent}14`,
                        borderColor: `${service.accent}35`,
                        color: service.accent,
                      }}
                    >
                      <Icon size={20} strokeWidth={1.85} />
                    </div>
                    <span
                      className="font-mono-label text-xs font-semibold tracking-wider"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3
                    className="font-display font-bold text-lg sm:text-xl mb-2.5"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {service.description}
                  </p>

                  <ul className="mt-auto pt-4 border-t space-y-2" style={{ borderColor: "var(--border)" }}>
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <Check
                          size={14}
                          className="flex-shrink-0 mt-0.5"
                          style={{ color: service.accent }}
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
