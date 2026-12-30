"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, ArrowUpRight } from "lucide-react";
import { useTheme } from "./ThemeContext";

const navLinks = [
  { label: "Home", href: "/", sectionId: "hero" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Projects", href: "/projects", sectionId: "portfolio" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy on homepage
  useEffect(() => {
    if (pathname !== "/") return;
    const sections = [
      { id: "hero", nav: "hero" },
      { id: "services", nav: "services" },
      { id: "portfolio", nav: "portfolio" },
      { id: "about", nav: "about" },
      { id: "process", nav: "about" },
      { id: "why-us", nav: "about" },
      { id: "founder", nav: "about" },
      { id: "contact", nav: "contact" },
    ];

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      if (window.scrollY < 160) {
        setActiveSection("hero");
        return;
      }
      let current = "hero";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= marker) {
          current = s.nav;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [pathname]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId: string) => {
      setMenuOpen(false);
      if (pathname === "/" && href === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveSection("hero");
        return;
      }
      if (pathname === "/" && href.startsWith("/#")) {
        const target = document.getElementById(sectionId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
          setActiveSection(sectionId);
        }
      }
    },
    [pathname]
  );

  const isActive = (href: string, sectionId: string) => {
    if (href === "/projects") {
      return pathname.startsWith("/projects");
    }
    if (pathname !== "/") return false;
    return activeSection === sectionId;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl border-b shadow-[0_6px_30px_var(--shadow-color)]"
            : "bg-transparent border-b border-transparent"
        }`}
        style={
          scrolled
            ? {
                background: "var(--nav-blur-bg)",
                borderBottomColor: "var(--nav-border)",
              }
            : undefined
        }
      >
        <div className="container flex items-center justify-between h-16 md:h-[4.5rem]">
          {/* Brand Logo (preserves authentic CRESCONIX logo.jpg) */}
          <Link
            href="/"
            onClick={(e) => handleLinkClick(e, "/", "hero")}
            className="flex items-center gap-3 group"
            aria-label="CRESCONIX Home"
          >
            <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-white/15 bg-black shadow-sm flex-shrink-0">
              <Image
                src="/logo.jpg"
                alt="CRESCONIX logo"
                fill
                sizes="36px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-display text-base font-extrabold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                CRESCONIX
              </span>
              <span
                className="font-mono-label text-[9px] uppercase tracking-[0.18em] mt-0.5 hidden sm:block"
                style={{ color: "var(--text-muted)" }}
              >
                Digital &amp; AI Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href, link.sectionId);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.sectionId)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap ${
                    active ? "text-blue-400" : "hover:bg-blue-500/5"
                  }`}
                  style={{
                    color: active ? "var(--accent-blue-l)" : "var(--text-muted)",
                  }}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-lg bg-blue-500/10 border border-blue-500/20 -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right: Theme Toggle + Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              id="theme-toggle-desktop"
              title={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="moon"
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 45, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="flex"
                  >
                    <Moon size={15} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ rotate: 45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="flex text-amber-500"
                  >
                    <Sun size={15} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <Link
              href="/#contact"
              onClick={(e) => handleLinkClick(e, "/#contact", "contact")}
              className="btn-primary text-sm !px-4 !py-2.5 whitespace-nowrap"
              id="navbar-cta"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="lg:hidden flex items-center gap-2.5">
            <Link
              href="/#contact"
              onClick={(e) => handleLinkClick(e, "/#contact", "contact")}
              className="hidden sm:inline-flex btn-primary text-xs !px-3.5 !py-2 whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={14} />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              id="theme-toggle-mobile"
            >
              {isDark ? <Moon size={14} /> : <Sun size={14} className="text-amber-500" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="p-2 rounded-lg border transition-colors"
              style={{
                color: "var(--text-primary)",
                borderColor: "var(--border)",
                background: "var(--surface-card)",
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              id="mobile-menu-button"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-current rounded-full transition-transform duration-200 origin-center ${
                    menuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current rounded-full transition-opacity duration-200 ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current rounded-full transition-transform duration-200 origin-center ${
                    menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 backdrop-blur-xl border-b lg:hidden shadow-xl"
            style={{
              background: "var(--nav-blur-bg)",
              borderBottomColor: "var(--nav-border)",
            }}
          >
            <div className="container py-5 flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const active = isActive(link.href, link.sectionId);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.sectionId)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      active ? "bg-blue-500/10 border border-blue-500/20" : "hover:bg-blue-500/5"
                    }`}
                    style={{
                      color: active ? "var(--accent-blue-l)" : "var(--text-primary)",
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-1 border-t" style={{ borderColor: "var(--border)" }}>
                <Link
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, "/#contact", "contact")}
                  className="btn-primary w-full justify-center"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
