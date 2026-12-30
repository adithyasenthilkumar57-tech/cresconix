import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://cresconix.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CRESCONIX — Digital Solutions, Web Development, AI & Automation",
    template: "%s | CRESCONIX",
  },
  description:
    "Building digital experiences that help businesses grow. CRESCONIX engineers custom websites, full-stack web applications, AI-powered solutions, business automation, and WhatsApp chatbots.",
  keywords: [
    "CRESCONIX",
    "website development",
    "custom web application development",
    "AI solutions",
    "business automation",
    "chatbot development",
    "WhatsApp CRM automation",
    "digital transformation",
    "Next.js software studio",
  ],
  authors: [{ name: "Adithya Senthilkumar", url: "https://adithyasenthilkumar57-tech.github.io/portfolio2/" }],
  creator: "CRESCONIX",
  publisher: "CRESCONIX",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CRESCONIX — Digital Solutions, Web Development, AI & Automation",
    description:
      "We build modern websites, intelligent applications, and AI-powered automation that help businesses operate smarter and grow faster.",
    url: SITE_URL,
    siteName: "CRESCONIX",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CRESCONIX — Digital Solutions, Web Development, AI & Automation",
    description:
      "We build modern websites, intelligent applications, and AI-powered automation that help businesses operate smarter and grow faster.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('cresconix-theme');
    var theme = (stored === 'light' || stored === 'dark') ? stored : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch(e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CRESCONIX",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpg`,
  email: "hello@cresconix.com",
  description:
    "Building digital experiences that help businesses grow. Digital Solutions, Web Development, AI & Automation.",
  founder: {
    "@type": "Person",
    name: "Adithya Senthilkumar",
    url: "https://adithyasenthilkumar57-tech.github.io/portfolio2/",
  },
  sameAs: [
    "https://github.com/adithyasenthilkumar57-tech",
    "https://www.linkedin.com/in/adithya-s-6b5427378",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
