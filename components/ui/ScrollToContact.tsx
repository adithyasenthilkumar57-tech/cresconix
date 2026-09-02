"use client";

export default function ScrollToContact() {
  return (
    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
      Every project is designed from scratch for your specific brand.{" "}
      <button
        onClick={() =>
          document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
        }
        className="underline underline-offset-2 hover:text-blue-400 transition-colors"
      >
        Let&apos;s build yours →
      </button>
    </p>
  );
}
