"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeContext";

const navLinks = [
  { label: "About",     href: "#about" },
  { label: "Services",  href: "#services" },
  { label: "Process",   href: "#process" },
  { label: "Work",      href: "#portfolio" },
  { label: "Contact",   href: "#contact" },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setActiveLink(href);
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const isDark = theme === "dark";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl border-b shadow-[0_4px_32px_var(--shadow-color)]"
            : "bg-transparent"
        }`}
        style={
          scrolled
            ? {
                background: "var(--nav-blur-bg)",
                borderBottomColor: "var(--nav-border)",
              }
            : {}
        }
      >
        <div className="container flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group"
          >
            {/* Real CRESCONIX logo mark */}
            <img
              src="/logo.jpg"
              alt="CRESCONIX logo"
              width={36}
              height={36}
              className="rounded-lg object-cover group-hover:opacity-90 transition-opacity shadow-lg"
              style={{ boxShadow: "0 0 16px rgba(0,200,200,0.25)" }}
            />
            <span
              className="text-lg font-black tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              CRESCONIX
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeLink === link.href
                    ? "text-blue-400 bg-blue-500/10"
                    : "hover:bg-white/5"
                }`}
                style={{
                  color:
                    activeLink === link.href
                      ? "#60a5fa"
                      : "var(--text-muted)",
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Right: Theme Toggle + CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
              id="theme-toggle-desktop"
              whileTap={{ scale: 0.9 }}
              title={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="moon"
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{ rotate: 45,  opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: "flex" }}
                  >
                    <Moon size={15} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ rotate: 45,  opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: "flex", color: "#f59e0b" }}
                  >
                    <Sun size={15} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              onClick={() => handleNav("#contact")}
              className="btn-primary text-sm px-5 py-2.5"
              style={{ padding: "0.625rem 1.25rem" }}
            >
              Get a Website
            </button>
          </div>

          {/* Mobile Right: Theme Toggle + Hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <motion.button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
              id="theme-toggle-mobile"
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="moon-m"
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{ rotate: 45,  opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: "flex" }}
                  >
                    <Moon size={14} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun-m"
                    initial={{ rotate: 45,  opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: "flex", color: "#f59e0b" }}
                  >
                    <Sun size={14} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg transition-colors"
              style={{ color: "var(--text-muted)" }}
              aria-label="Toggle menu"
              id="mobile-menu-button"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="block h-0.5 bg-current rounded-full origin-center"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  className="block h-0.5 bg-current rounded-full"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="block h-0.5 bg-current rounded-full origin-center"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 backdrop-blur-xl border-b md:hidden"
            style={{
              background: "var(--nav-blur-bg)",
              borderBottomColor: "var(--nav-border)",
            }}
          >
            <div className="container py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="text-left px-4 py-3 rounded-lg transition-colors font-medium hover:bg-blue-500/5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="pt-2 pb-1">
                <button
                  onClick={() => handleNav("#contact")}
                  className="btn-primary w-full justify-center"
                  style={{ padding: "0.75rem 1.5rem" }}
                >
                  Get a Website
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
