"use client";

import AnimatedSection from "./ui/AnimatedSection";
import { Monitor, MousePointerClick, ShoppingCart, RefreshCw, Bot } from "lucide-react";

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  tags: string[];
  primary: boolean;
  accent: string;
  iconBg: string;
}

const services: Service[] = [
  {
    icon: Monitor,
    title: "Business Websites",
    description:
      "Custom-designed, fully responsive websites for local and global businesses, built from scratch to match your brand and convert visitors.",
    tags: ["Custom Design", "Responsive", "SEO-Ready"],
    primary: true,
    accent: "from-blue-500 to-blue-600",
    iconBg: "#0d0d14",
  },
  {
    icon: MousePointerClick,
    title: "Landing Pages",
    description:
      "High-conversion single pages for campaigns, product launches, or lead generation — designed to get results.",
    tags: ["High Conversion", "A/B Ready", "Fast"],
    primary: true,
    accent: "from-indigo-500 to-purple-600",
    iconBg: "#0d0d14",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce & Booking",
    description:
      "Sites that let customers buy, book, or contact you directly — seamless checkout experiences that drive revenue.",
    tags: ["Payments", "Booking Systems", "Inventory"],
    primary: true,
    accent: "from-violet-500 to-indigo-600",
    iconBg: "#0d0d14",
  },
  {
    icon: RefreshCw,
    title: "Website Redesigns",
    description:
      "Upgrading outdated sites into modern, premium experiences — same content, completely transformed look and feel.",
    tags: ["Migration", "Modernization", "Performance"],
    primary: true,
    accent: "from-cyan-500 to-blue-600",
    iconBg: "#0d0d14",
  },
  {
    icon: Bot,
    title: "AI Automation & WhatsApp CRM",
    description:
      "Automation systems and WhatsApp-based CRM tools for businesses ready to go further — streamline ops and scale faster.",
    tags: ["AI Tools", "WhatsApp API", "Automation"],
    primary: false,
    accent: "from-emerald-500 to-teal-600",
    iconBg: "#0d0d14",
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <AnimatedSection delay={index * 0.08}>
      <div
        className={`group glass rounded-2xl p-6 h-full flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 cursor-default ${
          service.primary
            ? "hover:border-[rgba(59,130,246,0.25)] hover:shadow-[0_8px_40px_rgba(59,130,246,0.08)]"
            : "opacity-80 hover:opacity-100 hover:border-[rgba(16,185,129,0.25)]"
        }`}
        id={`service-card-${index}`}
      >
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} p-0.5 shadow-lg flex-shrink-0`}
        >
          <div
            className="w-full h-full rounded-[10px] flex items-center justify-center text-white service-icon-bg"
            style={{ background: "var(--bg-surface)" }}
          >
            <service.icon size={20} />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>
              {service.title}
            </h3>
            {!service.primary && (
              <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2 py-0.5">
                Add-on
              </span>
            )}
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {service.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium glass rounded-full px-2.5 py-1"
              style={{ color: "var(--text-muted)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="text-center mb-14">
          <AnimatedSection>
            <span className="section-label">What We Build</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="heading-lg mt-2" style={{ color: "var(--text-primary)" }}>
              Services Built to{" "}
              <span className="gradient-text">Grow Your Business</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p
              className="text-lg max-w-xl mx-auto mt-4"
              style={{ color: "var(--text-muted)" }}
            >
              From simple landing pages to full e-commerce platforms — we design
              and build whatever your business needs.
            </p>
          </AnimatedSection>
        </div>

        {/* Primary 4 in grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 mb-4">
          {services.filter((s) => s.primary).map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Secondary service — full width but narrower */}
        <div className="max-w-2xl mx-auto">
          {services.filter((s) => !s.primary).map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i + 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
