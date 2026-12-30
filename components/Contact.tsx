"use client";

import { useState, FormEvent } from "react";
import AnimatedSection from "./ui/AnimatedSection";
import {
  Send,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  RefreshCw,
  Clock,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

// ─── VERIFIED CONFIGURATION ───────────────────────────────────────────────────
const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbx7dmDzrYGi0kd4MYEgDp-9y5a6Pag4pxbB5wbjvQLNejtCNGeoHuvIVAT9t-lsfzGuHw/exec";
const WHATSAPP_URL =
  "https://wa.me/919123558075?text=Hi%20CRESCONIX%2C%20I%27d%20like%20to%20discuss%20a%20project.";
const CONTACT_EMAIL = "hello@cresconix.com";
const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours
// ─────────────────────────────────────────────────────────────────────────────

type Status = "idle" | "sending" | "success" | "error" | "cooldown";

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
  honeypot: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  businessName: "",
  email: "",
  phone: "",
  serviceRequired: "",
  message: "",
  honeypot: "",
};

const SERVICE_OPTIONS = [
  "Website Development",
  "Web Application Development",
  "AI Solutions",
  "Business Automation",
  "Chatbot Development",
  "Custom Digital Solutions",
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [cooldownHours, setCooldownHours] = useState(0);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setStatus("idle");
    setCooldownHours(0);
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.serviceRequired) {
      next.serviceRequired = "Please select the service you need.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please describe your project (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const checkCooldown = (email: string): { allowed: boolean; hoursLeft: number } => {
    try {
      const key = `cx_submit_${email.toLowerCase().trim()}`;
      const last = localStorage.getItem(key);
      if (!last) return { allowed: true, hoursLeft: 0 };
      const elapsed = Date.now() - parseInt(last, 10);
      if (elapsed >= COOLDOWN_MS) return { allowed: true, hoursLeft: 0 };
      const hoursLeft = Math.ceil((COOLDOWN_MS - elapsed) / (1000 * 60 * 60));
      return { allowed: false, hoursLeft };
    } catch {
      return { allowed: true, hoursLeft: 0 };
    }
  };

  const saveCooldown = (email: string) => {
    try {
      localStorage.setItem(
        `cx_submit_${email.toLowerCase().trim()}`,
        Date.now().toString()
      );
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Silent honeypot check for automated bot submissions
    if (form.honeypot.trim() !== "") {
      return;
    }

    if (!validate()) {
      return;
    }

    const { allowed, hoursLeft } = checkCooldown(form.email);
    if (!allowed) {
      setCooldownHours(hoursLeft);
      setStatus("cooldown");
      return;
    }

    setStatus("sending");

    // Preserve existing Google Sheets Apps Script payload schema
    // (timestamp, name, email, phone, businessType, message) while also
    // preserving the new businessName and serviceRequired details inside businessType
    const combinedType = form.businessName.trim()
      ? `${form.serviceRequired} — ${form.businessName.trim()}`
      : form.serviceRequired;

    const payload = {
      name: form.name.trim(),
      businessName: form.businessName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      serviceRequired: form.serviceRequired,
      businessType: combinedType,
      message: form.message.trim(),
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });

      saveCooldown(form.email);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const inputBaseClass =
    "w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-colors border";
  const inputStyle = {
    background: "var(--input-bg)",
    borderColor: "var(--input-border)",
    color: "var(--text-primary)",
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="divider mb-16" />

        {/* Header */}
        <div className="max-w-2xl mb-12">
          <AnimatedSection>
            <span className="section-label">Start a Conversation</span>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h2 className="heading-lg mt-1 mb-4" style={{ color: "var(--text-primary)" }}>
              Let&apos;s Build Something{" "}
              <span className="gradient-text">Built to Perform</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.14}>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Share what you&apos;re looking to build—whether a business website,
              custom web application, AI integration, or WhatsApp automation workflow.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & Process Guarantees */}
          <AnimatedSection direction="right" className="lg:col-span-5">
            <div className="flex flex-col gap-4 lg:sticky lg:top-28">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm justify-center"
                id="contact-whatsapp-btn"
              >
                <MessageSquare size={17} />
                <span>Chat on WhatsApp</span>
                <ExternalLink size={14} />
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="btn-secondary text-sm justify-center"
                id="contact-email-btn"
              >
                <Mail size={16} />
                <span>{CONTACT_EMAIL}</span>
              </a>

              <div className="mt-2 space-y-3">
                {[
                  {
                    icon: Clock,
                    label: "Response Window",
                    value: "Direct reply within 24 hours",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Transparent Scoping",
                    value: "Clear deliverables before kickoff",
                  },
                  {
                    icon: MessageSquare,
                    label: "Founder-Direct",
                    value: "Talk directly with the lead engineer",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="surface-card rounded-xl p-4 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                      <item.icon size={17} />
                    </div>
                    <div>
                      <div
                        className="font-mono-label text-[11px] uppercase tracking-wider"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        {item.label}
                      </div>
                      <div
                        className="text-sm font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right Column: Lead Generation Form */}
          <AnimatedSection direction="left" className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
              id="contact-form"
            >
              {/* Honeypot field for spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website_url">Leave this field empty</label>
                <input
                  id="website_url"
                  name="honeypot"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot}
                  onChange={handleChange}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="name"
                    className="font-mono-label text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Your full name"
                    className={inputBaseClass}
                    style={inputStyle}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Business Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="businessName"
                    className="font-mono-label text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Business Name
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    value={form.businessName}
                    onChange={handleChange}
                    placeholder="Company, startup, or café"
                    className={inputBaseClass}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="font-mono-label text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Email *
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      placeholder="you@company.com"
                      className={inputBaseClass}
                      style={{ ...inputStyle, paddingRight: "3.25rem" }}
                    />
                    <button
                      type="button"
                      title="Fill @gmail.com"
                      id="gmail-autofill-btn"
                      onClick={() => {
                        const val = form.email.trim();
                        if (val.includes("@gmail.com")) return;
                        const updated = val.includes("@")
                          ? `${val.split("@")[0]}@gmail.com`
                          : `${val}@gmail.com`;
                        setForm((prev) => ({ ...prev, email: updated }));
                        setErrors((prev) => ({ ...prev, email: undefined }));
                        document.getElementById("email")?.focus();
                      }}
                      className="absolute right-2 flex items-center justify-center w-8 h-8 rounded-lg border transition-colors hover:border-blue-500/40 select-none"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--bg-elevated)",
                        color: "var(--text-muted)",
                      }}
                      aria-label="Auto-fill @gmail.com"
                    >
                      <span className="font-bold text-xs leading-none">G</span>
                    </button>
                  </div>
                  {errors.email && (
                    <p id="email-error" className="text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="phone"
                    className="font-mono-label text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className={inputBaseClass}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Service Required */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="serviceRequired"
                  className="font-mono-label text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Service Required *
                </label>
                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  required
                  value={form.serviceRequired}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.serviceRequired)}
                  aria-describedby={
                    errors.serviceRequired ? "service-error" : undefined
                  }
                  className={inputBaseClass}
                  style={{
                    ...inputStyle,
                    color: form.serviceRequired
                      ? "var(--text-primary)"
                      : "var(--text-muted)",
                  }}
                >
                  <option value="" disabled>
                    Select the service you need
                  </option>
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.serviceRequired && (
                  <p id="service-error" className="text-xs text-rose-400">
                    {errors.serviceRequired}
                  </p>
                )}
              </div>

              {/* Project Description */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="font-mono-label text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Project Description *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  placeholder="Briefly describe what you're building, key features needed, or processes you want to automate..."
                  className={`${inputBaseClass} resize-y min-h-[112px]`}
                  style={inputStyle}
                />
                {errors.message && (
                  <p id="message-error" className="text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={
                  status === "sending" ||
                  status === "success" ||
                  status === "cooldown"
                }
                className="btn-primary justify-center text-sm sm:text-base mt-1"
                id="contact-submit-btn"
              >
                {status === "sending" && (
                  <Loader2 size={17} className="animate-spin" />
                )}
                {status === "success" && <CheckCircle2 size={17} />}
                {(status === "idle" || status === "error") && (
                  <Send size={15} />
                )}
                {status === "cooldown" && <Clock size={15} />}
                <span>
                  {status === "idle" && "Send Project Inquiry"}
                  {status === "sending" && "Sending Inquiry..."}
                  {status === "success" && "Inquiry Received"}
                  {status === "error" && "Retry Submission"}
                  {status === "cooldown" && `Wait ${cooldownHours}h to Resubmit`}
                </span>
              </button>

              {/* Success State */}
              {status === "success" && (
                <div
                  role="status"
                  className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-4 text-center space-y-2.5"
                >
                  <p className="text-emerald-400 text-sm font-semibold">
                    Your inquiry has been submitted. We&apos;ll respond within 24 hours.
                  </p>
                  <p className="text-emerald-400/80 text-xs">
                    Need an immediate conversation?{" "}
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-emerald-300"
                    >
                      Message us on WhatsApp
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors pt-1"
                    id="contact-reset-btn"
                  >
                    <RefreshCw size={12} />
                    Submit another inquiry
                  </button>
                </div>
              )}

              {/* Cooldown State */}
              {status === "cooldown" && (
                <div
                  role="status"
                  className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-4 text-center space-y-2"
                >
                  <p className="text-amber-400 text-sm font-medium">
                    An inquiry with this email was already recorded recently.
                  </p>
                  <p className="text-amber-400/80 text-xs">
                    You can submit again in{" "}
                    <strong>
                      {cooldownHours} hour{cooldownHours !== 1 ? "s" : ""}
                    </strong>{" "}
                    or message us directly on{" "}
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      WhatsApp
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors pt-1"
                  >
                    <RefreshCw size={12} />
                    Use a different email
                  </button>
                </div>
              )}

              {/* Error State */}
              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-3.5 text-center"
                >
                  <p className="text-rose-400 text-sm">
                    Unable to send right now. Please email{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                      {CONTACT_EMAIL}
                    </a>{" "}
                    or message us on{" "}
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      WhatsApp
                    </a>
                    .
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
