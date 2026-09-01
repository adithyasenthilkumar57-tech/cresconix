"use client";

import { useState, FormEvent } from "react";
import AnimatedSection from "./ui/AnimatedSection";
import { Send, CheckCircle, Loader2, Calendar, ArrowRight, MessageSquare, Phone, RefreshCw, Clock } from "lucide-react";

// ─── CONFIGURATION ────────────────────────────────────────────────────────────
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzK-zP3RAseRLLZujVUnD7MzKbN3Ld8UtG4xDD4lPLc5PFGMvl9MRMMveVH37LbmYdr/exec";
const GOOGLE_CALENDAR_URL = "https://calendar.google.com/calendar/appointments/schedules/YOUR_SCHEDULE_ID";
const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours
// ─────────────────────────────────────────────────────────────────────────────

type Status = "idle" | "sending" | "success" | "error" | "cooldown";

const EMPTY_FORM = { name: "", email: "", phone: "", businessType: "", message: "" };

export default function Contact() {
  const [status, setStatus]           = useState<Status>("idle");
  const [cooldownHours, setCooldownHours] = useState(0);
  const [form, setForm]               = useState(EMPTY_FORM);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ── Reset form so a new message can be typed ───────────────────────────────
  const handleReset = () => {
    setForm(EMPTY_FORM);
    setStatus("idle");
    setCooldownHours(0);
  };

  // ── 24-hour cooldown check via localStorage ────────────────────────────────
  const checkCooldown = (email: string): { allowed: boolean; hoursLeft: number } => {
    const key = `cx_submit_${email.toLowerCase().trim()}`;
    const last = localStorage.getItem(key);
    if (!last) return { allowed: true, hoursLeft: 0 };
    const elapsed = Date.now() - parseInt(last, 10);
    if (elapsed >= COOLDOWN_MS) return { allowed: true, hoursLeft: 0 };
    const hoursLeft = Math.ceil((COOLDOWN_MS - elapsed) / (1000 * 60 * 60));
    return { allowed: false, hoursLeft };
  };

  const saveCooldown = (email: string) => {
    localStorage.setItem(`cx_submit_${email.toLowerCase().trim()}`, Date.now().toString());
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // ── 24h rate limit check ────────────────────────────────────────────────
    const { allowed, hoursLeft } = checkCooldown(form.email);
    if (!allowed) {
      setCooldownHours(hoursLeft);
      setStatus("cooldown");
      return;
    }

    setStatus("sending");

    const payload = {
      ...form,
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      saveCooldown(form.email);   // start 24h cooldown for this email
      setStatus("success");

      // Auto-reset after 8 seconds so they can send another inquiry
      setTimeout(() => {
        setForm(EMPTY_FORM);
        setStatus("idle");
      }, 8000);
    } catch {
      setStatus("error");
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  const inputStyle = {
    background: "var(--input-bg)",
    border: "1px solid var(--input-border)",
    color: "var(--text-primary)",
  };
  const focusOn  = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = "rgba(59,130,246,0.5)";
    e.target.style.background  = "rgba(59,130,246,0.04)";
  };
  const focusOff = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = "var(--input-border)";
    e.target.style.background  = "var(--input-bg)";
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-14">
          <AnimatedSection>
            <span className="section-label">Get In Touch</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="heading-lg mt-2" style={{ color: "var(--text-primary)" }}>
              Let&apos;s Build Your{" "}
              <span className="gradient-text">Website</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-lg max-w-xl mx-auto mt-4" style={{ color: "var(--text-muted)" }}>
              Tell us about your business — we&apos;ll design and build a site that fits it
              perfectly. Free quote, no pressure.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start max-w-5xl mx-auto">
          {/* Left: CTAs + Info */}
          <AnimatedSection direction="right">
            <div className="flex flex-col gap-4 md:sticky md:top-28">
              <a
                href="mailto:hello@cresconix.com"
                className="btn-primary text-base justify-center"
                id="contact-quote-btn"
              >
                <span>Get a Free Quote</span>
                <ArrowRight size={18} />
              </a>

              <a
                href={GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-base justify-center"
                id="contact-call-btn"
              >
                <Calendar size={16} />
                <span>Book a Call on Google Calendar</span>
              </a>

              <div className="mt-4 flex flex-col gap-3">
                {[
                  { icon: MessageSquare, label: "Response time",  value: "Within 24 hours"         },
                  { icon: CheckCircle,   label: "Free quote",      value: "No commitment required"  },
                  { icon: Phone,         label: "Book a call",     value: "Free 15-min consultation"},
                ].map((item) => (
                  <div key={item.label} className="glass rounded-xl p-4 flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                      <item.icon size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                        {item.label}
                      </div>
                      <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Contact Form */}
          <AnimatedSection direction="left">
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-6 md:p-8 flex flex-col gap-4"
              id="contact-form"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                    Name *
                  </label>
                  <input
                    id="name" name="name" type="text" required
                    value={form.name} onChange={handleChange}
                    placeholder="Your name"
                    className="rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                    style={inputStyle} onFocus={focusOn} onBlur={focusOff}
                  />
                </div>
                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                    Email *
                  </label>
                  {/* Wrapper: input + Gmail button side by side */}
                  <div className="relative flex items-center">
                    <input
                      id="email" name="email" type="email" required
                      value={form.email} onChange={handleChange}
                      placeholder="you@company.com"
                      className="rounded-xl px-4 py-3 text-sm focus:outline-none transition-all w-full"
                      style={{ ...inputStyle, paddingRight: "3.25rem" }}
                      onFocus={focusOn} onBlur={focusOff}
                    />
                    {/* @gmail.com quick-fill button */}
                    <button
                      type="button"
                      title="Fill @gmail.com"
                      id="gmail-autofill-btn"
                      onClick={() => {
                        const val = form.email.trim();
                        if (val.includes("@gmail.com")) return; // already complete
                        if (val.includes("@")) {
                          // has another domain — replace after @
                          setForm({ ...form, email: val.split("@")[0] + "@gmail.com" });
                        } else {
                          // no @ yet — just append
                          setForm({ ...form, email: val + "@gmail.com" });
                        }
                        document.getElementById("email")?.focus();
                      }}
                      className="absolute right-2 flex items-center justify-center w-8 h-8 rounded-lg transition-all hover:scale-105 active:scale-95 select-none glass"
                      style={{ border: "1px solid var(--border)" }}
                      aria-label="Auto-fill @gmail.com"
                    >
                      <span className="font-bold text-sm leading-none" style={{ color: "var(--text-muted)", fontFamily: "Arial, sans-serif" }}>
                        G
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                  Phone (optional)
                </label>
                <input
                  id="phone" name="phone" type="tel"
                  value={form.phone} onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                  style={inputStyle} onFocus={focusOn} onBlur={focusOff}
                />
              </div>

              {/* Business Type */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="businessType" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                  Business Type *
                </label>
                <select
                  id="businessType" name="businessType" required
                  value={form.businessType} onChange={handleChange}
                  className="rounded-xl px-4 py-3 text-sm focus:outline-none transition-all appearance-none"
                  style={{ ...inputStyle, color: form.businessType ? "var(--text-primary)" : "var(--text-muted)" }}
                  onFocus={focusOn} onBlur={focusOff}
                >
                  <option value="" disabled>Select your business type</option>
                  <option value="local-business">Local Business</option>
                  <option value="e-commerce">E-commerce / Retail</option>
                  <option value="service">Service Business</option>
                  <option value="healthcare">Healthcare / Clinic</option>
                  <option value="hospitality">Hospitality / Events</option>
                  <option value="fitness">Fitness / Gym</option>
                  <option value="education">Education / Coaching</option>
                  <option value="saas-startup">SaaS / Startup</option>
                  <option value="agency">Agency / Freelancer</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                  Tell Us About Your Project *
                </label>
                <textarea
                  id="message" name="message" required
                  value={form.message} onChange={handleChange}
                  placeholder="What kind of website do you need? What's your goal?"
                  rows={4}
                  className="rounded-xl px-4 py-3 text-sm focus:outline-none transition-all resize-none"
                  style={inputStyle} onFocus={focusOn} onBlur={focusOff}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending" || status === "success" || status === "cooldown"}
                className="btn-primary justify-center mt-2"
                id="contact-submit-btn"
              >
                {status === "sending" && <Loader2 size={18} className="animate-spin" />}
                {status === "success"  && <CheckCircle size={18} />}
                {(status === "idle" || status === "error") && <Send size={16} />}
                {status === "cooldown" && <Clock size={16} />}
                <span>
                  {status === "idle"    && "Send Message"}
                  {status === "sending" && "Sending…"}
                  {status === "success" && "Message Sent!"}
                  {status === "error"   && "Try Again"}
                  {status === "cooldown"&& `Wait ${cooldownHours}h to resubmit`}
                </span>
              </button>

              {/* ── Success State ─────────────────────────────────────────── */}
              {status === "success" && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-center space-y-3">
                  <p className="text-emerald-400 text-sm font-medium">
                    ✓ Message saved! We&apos;ll be in touch within 24 hours.
                  </p>
                  <p className="text-emerald-400/70 text-xs">
                    Or{" "}
                    <a href={GOOGLE_CALENDAR_URL} target="_blank" rel="noopener noreferrer"
                      className="underline hover:text-emerald-300">
                      book a call on Google Calendar
                    </a>{" "}
                    for a faster response.
                  </p>
                  <p className="text-emerald-400/50 text-xs">
                    Form resets automatically in 8s · you can submit a new project after 24h
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors mx-auto"
                    id="contact-reset-btn"
                  >
                    <RefreshCw size={13} />
                    Send another message now
                  </button>
                </div>
              )}

              {/* ── Cooldown State ────────────────────────────────────────── */}
              {status === "cooldown" && (
                <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/20 p-4 text-center space-y-2">
                  <p className="text-yellow-400 text-sm font-medium">
                    ⏱ You already submitted with this email.
                  </p>
                  <p className="text-yellow-400/70 text-xs">
                    You can submit a new project inquiry in{" "}
                    <strong className="text-yellow-300">{cooldownHours} hour{cooldownHours !== 1 ? "s" : ""}</strong>.
                  </p>
                  <p className="text-yellow-400/50 text-xs">
                    Your latest details are already saved in our system.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center gap-2 text-xs font-semibold text-yellow-400 hover:text-yellow-300 transition-colors mx-auto pt-1"
                  >
                    <RefreshCw size={13} />
                    Use a different email
                  </button>
                </div>
              )}

              {/* ── Error State ───────────────────────────────────────────── */}
              {status === "error" && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-center">
                  <p className="text-red-400 text-sm">
                    Something went wrong. Email us at{" "}
                    <a href="mailto:hello@cresconix.com" className="underline">
                      hello@cresconix.com
                    </a>
                  </p>
                </div>
              )}
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
