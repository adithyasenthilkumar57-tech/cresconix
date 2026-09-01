"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedSection from "./ui/AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn your business, goals, and target audience — asking the right questions to build something that actually fits your market.",
    color: "from-blue-500 to-blue-600",
    glow: "rgba(59,130,246,0.15)",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Custom design concepts, no templates. Your brand, your vision — we translate it into a visual identity that stands out.",
    color: "from-indigo-500 to-violet-600",
    glow: "rgba(99,102,241,0.15)",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Fast, responsive development using modern tech. Clean code, optimized performance, and mobile-first from day one.",
    color: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.15)",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Deployed, tested, and ready to go live. We handle the technical details so you can focus on your business.",
    color: "from-cyan-500 to-blue-600",
    glow: "rgba(6,182,212,0.15)",
  },
  {
    number: "05",
    title: "Support",
    description:
      "Ongoing updates and maintenance available. We're your long-term partner, not just a one-time vendor.",
    color: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.15)",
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
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="flex gap-6 md:gap-8">
      {/* Left: Number + Line */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-black text-sm shadow-lg flex-shrink-0`}
          style={{ boxShadow: `0 0 20px ${step.glow}` }}
        >
          {step.number}
        </motion.div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
            className="w-px flex-1 mt-2 origin-top"
            style={{
              background:
                "linear-gradient(to bottom, rgba(59,130,246,0.3), rgba(59,130,246,0.03))",
              minHeight: "40px",
            }}
          />
        )}
      </div>

      {/* Right: Content */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, delay: index * 0.1 + 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`glass rounded-2xl p-6 flex-1 mb-4 hover:border-[rgba(59,130,246,0.2)] transition-all duration-300 group ${!isLast ? "mb-4" : ""}`}
      >
        <h3
          className="font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors"
          style={{ color: "var(--text-primary)" }}
        >
          {step.title}
        </h3>
        <p className="leading-relaxed text-sm" style={{ color: "var(--text-muted)" }}>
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
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Heading */}
          <div className="md:sticky md:top-28">
            <AnimatedSection>
              <span className="section-label">How We Work</span>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <h2 className="heading-lg mt-2 mb-6" style={{ color: "var(--text-primary)" }}>
                A Process Built for{" "}
                <span className="gradient-text">Results</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="leading-relaxed text-lg" style={{ color: "var(--text-muted)" }}>
                From first conversation to final launch — a clear, structured
                process that keeps you informed and your project on track.
              </p>
            </AnimatedSection>
          </div>

          {/* Right: Steps */}
          <div className="flex flex-col pt-2">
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
