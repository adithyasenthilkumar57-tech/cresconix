"use client";

import { ArrowUpRight } from "lucide-react";

// Inline SVGs for brand icons (lucide-react dropped these in v0.400+)
const IconX = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);
const IconLinkedin = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const IconGithub = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);
const IconInstagram = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const navLinks = [
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process",  href: "#process" },
  { label: "Work",     href: "#portfolio" },
  { label: "Contact",  href: "#contact" },
];

const socials = [
  { icon: IconX,         href: "#", label: "X (Twitter)" },
  { icon: IconLinkedin,  href: "#", label: "LinkedIn"    },
  { icon: IconInstagram, href: "#", label: "Instagram"   },
  { icon: IconGithub,    href: "#", label: "GitHub"      },
];

export default function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ borderTopColor: "var(--border)" }}
    >
      {/* Top CTA Banner */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(59,130,246,0.1) 0%, rgba(99,102,241,0.06) 50%, transparent 100%)",
        }}
      >
        <div className="noise-overlay" />
        <div className="container py-16 text-center relative z-10">
          <div className="max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">
              Ready to get started?
            </p>
            <h2
              className="font-black mb-6"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                lineHeight: "1.1",
                color: "var(--text-primary)",
              }}
            >
              Your premium website is{" "}
              <span className="gradient-text">one conversation away</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => handleNav("#contact")}
                className="btn-primary justify-center"
                id="footer-cta-primary"
              >
                Get a Free Quote
                <ArrowUpRight size={16} />
              </button>
              <button
                onClick={() => handleNav("#portfolio")}
                className="btn-secondary justify-center"
                id="footer-cta-secondary"
              >
                View Our Work
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Body */}
      <div className="container py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/logo.jpg"
                alt="CRESCONIX logo"
                width={32}
                height={32}
                className="rounded-lg object-cover shadow-lg"
                style={{ boxShadow: "0 0 12px rgba(0,200,200,0.2)" }}
              />
              <span
                className="text-lg font-black tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                CRESCONIX
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "var(--text-muted)" }}
            >
              A premium web design & development studio building sites that turn
              visitors into customers.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--text-muted)" }}
            >
              Navigation
            </h3>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-sm hover:text-blue-400 transition-colors text-left"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--text-muted)" }}
            >
              Connect
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center hover:border-blue-500/30 hover:text-blue-400 transition-all"
                  style={{ color: "var(--text-muted)" }}
                >
                  <s.icon />
                </a>
              ))}
            </div>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              hello@cresconix.com
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "var(--text-subtle)" }}>
            © {year} CRESCONIX. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "var(--text-subtle)" }}>
            Built by{" "}
            <button
              onClick={() => handleNav("#founder")}
              className="hover:text-blue-400 transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              Adithya Senthilkumar
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
