import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CRESCONIX — Premium Website Design & Development Studio",
  description:
    "CRESCONIX builds high-end, conversion-focused websites for businesses — custom-designed, fully responsive, and built to grow with you. Get a free quote today.",
  keywords: [
    "website design",
    "web development",
    "custom websites",
    "landing pages",
    "e-commerce",
    "CRESCONIX",
  ],
  authors: [{ name: "Adithya Senthilkumar" }],
  openGraph: {
    title: "CRESCONIX — Premium Website Design & Development Studio",
    description:
      "We build premium, conversion-focused websites for businesses. Fast, modern, and built to grow with you.",
    type: "website",
    siteName: "CRESCONIX",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CRESCONIX — Premium Website Design Studio",
    description:
      "We build premium, conversion-focused websites for businesses. Fast, modern, and built to grow with you.",
  },
  robots: { index: true, follow: true },
};

// Prevent theme flash before React hydrates
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('cresconix-theme');
    var theme = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch(e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Inline script runs before paint — eliminates theme flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
