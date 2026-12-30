import Link from "next/link";
import { ArrowLeft, FolderKanban } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[75vh] flex items-center pt-28 pb-20">
        <div className="container">
          <div className="max-w-xl mx-auto text-center surface-card rounded-2xl p-8 sm:p-12">
            <span className="section-label">404 — Page Not Found</span>
            <h1 className="heading-lg mt-2 mb-4" style={{ color: "var(--text-primary)" }}>
              We couldn&apos;t find that page.
            </h1>
            <p className="text-sm sm:text-base leading-relaxed mb-8" style={{ color: "var(--text-muted)" }}>
              The route you requested does not exist or has been moved. Return to
              the homepage or explore our portfolio case studies.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/" className="btn-primary justify-center text-sm">
                <ArrowLeft size={15} />
                <span>Back to Home</span>
              </Link>
              <Link href="/projects" className="btn-secondary justify-center text-sm">
                <FolderKanban size={15} />
                <span>Explore Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
