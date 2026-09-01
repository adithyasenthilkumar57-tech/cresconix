"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const stats = [
  { value: "10+",  label: "Projects Launched" },
  { value: "48h",  label: "Initial Design" },
  { value: "100%", label: "Custom-Built" },
];

export default function Hero() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden grid-bg"
    >
      {/* Noise */}
      <div className="noise-overlay" />

      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="animate-float absolute top-[15%] left-[10%] w-[500px] h-[500px] rounded-full"
          style={{
            opacity: "var(--orb-opacity)",
            background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="animate-float-d absolute bottom-[10%] right-[5%] w-[600px] h-[600px] rounded-full"
          style={{
            opacity: "calc(var(--orb-opacity) * 0.7)",
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute top-[45%] right-[20%] w-[300px] h-[300px] rounded-full"
          style={{
            opacity: "calc(var(--orb-opacity) * 0.6)",
            background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center mb-6"
          >
            <span className="section-label">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
              Web Design Studio
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="heading-xl mb-6"
            style={{ color: "var(--text-primary)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            We Build{" "}
            <span className="gradient-text">Premium Websites</span>
            <br />
            That Turn Visitors
            <br />
            Into Customers
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "var(--text-muted)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            CRESCONIX designs and builds high-end, conversion-focused websites for businesses —
            fast, modern, and built to grow with you.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button
              onClick={() => handleNav("#contact")}
              className="btn-primary text-base"
              id="hero-cta-primary"
            >
              <span>Get a Website</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => handleNav("#portfolio")}
              className="btn-secondary text-base"
              id="hero-cta-secondary"
            >
              <Play size={16} className="opacity-70" />
              <span>View Our Work</span>
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="flex flex-wrap justify-center gap-8 md:gap-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-black gradient-text-blue mb-1">{stat.value}</div>
                <div className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: "var(--text-muted)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border flex items-start justify-center p-1"
            style={{ borderColor: "rgba(255,255,255,0.12)" }}
          >
            <div className="w-1 h-2 bg-blue-400 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
