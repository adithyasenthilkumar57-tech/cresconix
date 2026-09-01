"use client";

import AnimatedSection from "./ui/AnimatedSection";
import { Code2, Zap, Globe } from "lucide-react";

const highlights = [
  { icon: Globe, label: "Global Clients", value: "Local & International" },
  { icon: Code2, label: "Built From Scratch", value: "No Templates" },
  { icon: Zap,   label: "Delivery",         value: "Fast Turnaround" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="divider mb-16" />

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <AnimatedSection delay={0}>
              <span className="section-label">Who We Are</span>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <h2 className="heading-lg mb-6" style={{ color: "var(--text-primary)" }}>
                A Studio That Builds Sites
                <span className="gradient-text"> That Actually Work</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="text-lg leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
                CRESCONIX is a technology studio that builds premium websites for
                businesses that want to look as good as they perform. We combine
                clean, futuristic design with solid engineering — every site is
                fast, mobile-ready, and built to convert visitors into customers.
              </p>
              <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Beyond websites, we also build AI automation and WhatsApp CRM
                systems for businesses ready to scale their operations.
              </p>
            </AnimatedSection>
          </div>

          {/* Highlights */}
          <div className="flex flex-col gap-4">
            {highlights.map((item, i) => (
              <AnimatedSection key={item.label} delay={0.1 + i * 0.12} direction="left">
                <div className="glass rounded-2xl p-6 flex items-center gap-5 group hover:border-blue-500/20 transition-all duration-300 hover:bg-blue-500/5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:from-blue-500/30 transition-all">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest mb-0.5" style={{ color: "var(--text-muted)" }}>
                      {item.label}
                    </div>
                    <div className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        <div className="divider mt-16" />
      </div>
    </section>
  );
}
