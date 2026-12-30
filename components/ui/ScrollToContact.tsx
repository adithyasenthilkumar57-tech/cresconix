import Link from "next/link";

export default function ScrollToContact() {
  return (
    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
      Every website, web app, and automation system is built from scratch around
      your business workflows.{" "}
      <Link
        href="/#contact"
        className="underline underline-offset-4 text-blue-400 hover:text-blue-300 transition-colors font-medium"
      >
        Start a project with us &rarr;
      </Link>
    </p>
  );
}
