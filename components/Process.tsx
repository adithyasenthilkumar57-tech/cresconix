"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedSection from "./ui/AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your business model, target customers, operational bottlenecks, and technical requirements before writing a line of code.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "Plan the system architecture, page structure, core features, integrations, and user journeys built around conversion and usability.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Create a polished, cohesive interface with clean typography, visual hierarchy, and tailored brand presentation—no generic templates.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Build and integrate the frontend, backend APIs, AI modules, and automation workflows using clean, maintainable TypeScript and React.",
  },
  {
    number: "05",
    title: "Testing",
    description:
      "Validate responsive behavior across mobile, tablet, and desktop, alongside performance, accessibility, form handling, and route integrity.",
  },
  {
    number: "06",
    title: "Delivery",
    description:
      "Deploy the completed production build with SEO metadata, analytics readiness, and clear documentation so your team launches with confidence.",
  },
];

function ProcessStep({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="flex gap-5 sm:gap-6">
      {/* Left Timeline Rail */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.35, delay: index * 0.06 }}
          className="w-11 h-11 rounded-xl flex items-center justify-center font-mono-label font-semibold text-xs border shadow-sm"
          style={{
            background: "var(--bg-elevated)",
            borderColor: "rgba(59, 130, 246, 0.35)",
            color: "var(--accent-blue-l)",
          }}
        >
          {step.number}
        </motion.div>
        {!isLast && (
          <div
            className="w-px flex-1 my-2 min-h-[32px]"
            style={{
              background:
                "linear-gradient(to bottom, rgba(59,130,246,0.35), rgba(59,130,246,0.06))",
            }}
          />
        )}
      </div>

      {/* Step Card */}
      <motion.div
        initial={{ opacity: 0, x: 14 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.4, delay: index * 0.06 }}
        className={`card-interactive rounded-2xl p-5 sm:p-6 flex-1 ${!isLast ? "mb-4" : ""}`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <h3
            className="font-display font-bold text-base sm:text-lg"
            style={{ color: "var(--text-primary)" }}
          >
            {step.number} — {step.title}
          </h3>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {step.description}
        </p>
      </motion.div>
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="divider mb-16" />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatedSection>
              <span className="section-label">Development Process</span>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <h2 className="heading-lg mt-1 mb-5" style={{ color: "var(--text-primary)" }}>
                Structured Execution From{" "}
                <span className="gradient-text">Discovery to Launch</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.14}>
              <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
                Every project follows a clear six-stage engineering workflow—keeping
                scope transparent, design intentional, and production delivery
                predictable.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="surface-card rounded-xl p-4 sm:p-5 border" style={{ borderColor: "var(--border)" }}>
                <div className="font-mono-label text-xs uppercase tracking-wider text-blue-400 mb-1.5">
                  Direct Collaboration
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  You communicate directly with the engineering lead designing and
                  building your product—eliminating handoff gaps between strategy,
                  design, and code.
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Six-Step Vertical Progression */}
          <div className="lg:col-span-7 flex flex-col">
            {steps.map((step, i) => (
              <ProcessStep
                key={step.number}
                step={step}
                index={i}
                isLast={i === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
