import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

const serviceLinks = [
  "Website Development",
  "Web Application Development",
  "AI Solutions",
  "Business Automation",
  "Chatbot Development",
  "Custom Digital Solutions",
];

const projectLinks = [
  { label: "HealixAI", href: "/projects/healixai" },
  { label: "AGRICARE AI", href: "/projects/agricare-ai" },
  { label: "Nexeon WhatsApp CRM", href: "/projects/nexeon-whatsapp-crm" },
  { label: "Freelancer Lead Radar", href: "/projects/freelancer-lead-radar" },
  { label: "Velvet Bean", href: "/projects/velvet-bean" },
  { label: "View All Projects", href: "/projects" },
];

const verifiedSocials = [
  {
    label: "GitHub",
    href: "https://github.com/adithyasenthilkumar57-tech",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/adithya-s-6b5427378",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t" style={{ borderColor: "var(--border)" }}>
      {/* Top Conversion Banner */}
      <div
        className="relative overflow-hidden border-b"
        style={{
          borderColor: "var(--border)",
          background:
            "linear-gradient(135deg, rgba(37, 99, 235, 0.09) 0%, rgba(15, 23, 42, 0.25) 60%, transparent 100%)",
        }}
      >
        <div className="noise-overlay" />
        <div className="container py-14 sm:py-16 relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2">
              Ready to Build
            </p>
            <h2 className="heading-md" style={{ color: "var(--text-primary)" }}>
              Building digital experiences that{" "}
              <span className="gradient-text">help businesses grow.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/#contact" className="btn-primary justify-center text-sm" id="footer-cta-primary">
              <span>Start a Project</span>
              <ArrowUpRight size={15} />
            </Link>
            <Link href="/projects" className="btn-secondary justify-center text-sm" id="footer-cta-secondary">
              <span>Explore Projects</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-white/15 bg-black">
                <Image
                  src="/logo.jpg"
                  alt="CRESCONIX logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <span
                className="font-display text-lg font-extrabold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                CRESCONIX
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed max-w-xs mb-5"
              style={{ color: "var(--text-muted)" }}
            >
              Digital Solutions • Web Development • AI &amp; Automation. Custom
              websites, web applications, and business automation built from
              scratch.
            </p>
            <div className="flex flex-col gap-2 text-xs">
              <a
                href="mailto:hello@cresconix.com"
                className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <Mail size={14} className="text-blue-400" />
                hello@cresconix.com
              </a>
              <a
                href="https://wa.me/919123558075"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <MessageSquare size={14} className="text-emerald-400" />
                WhatsApp Direct (+91 91235 58075)
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3
              className="font-mono-label text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-blue-400 transition-colors"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3
              className="font-mono-label text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    href="/#services"
                    className="text-sm hover:text-blue-400 transition-colors"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects & Socials */}
          <div className="lg:col-span-3">
            <h3
              className="font-mono-label text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Featured Projects
            </h3>
            <ul className="space-y-2.5 mb-5">
              {projectLinks.map((proj) => (
                <li key={proj.label}>
                  <Link
                    href={proj.href}
                    className="text-sm hover:text-blue-400 transition-colors"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {proj.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              {verifiedSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`CRESCONIX Founder ${s.label}`}
                  className="w-9 h-9 rounded-lg border flex items-center justify-center hover:border-blue-500/40 hover:text-blue-400 transition-colors"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface-card)",
                    color: "var(--text-muted)",
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p style={{ color: "var(--text-subtle)" }}>
            &copy; {year} CRESCONIX. All rights reserved.
          </p>
          <p style={{ color: "var(--text-subtle)" }}>
            Founded &amp; engineered by{" "}
            <Link
              href="/#founder"
              className="hover:text-blue-400 transition-colors font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              Adithya Senthilkumar
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
