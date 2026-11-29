import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { MotionEngine } from "@/components/motion/motion-engine";
import { portfolioData } from "@/data/portfolio";
import { INTRO_SESSION_KEY } from "@/lib/motion/tokens";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Mono is only used for small labels below the fold of the LCP headline, so it
// is not preloaded and does not compete with the headline font.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

// Runs before first paint: the intro plays once per session, never with
// reduced motion. Everything stays readable if this never runs.
const introScript = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(sessionStorage.getItem('${INTRO_SESSION_KEY}'))return;document.documentElement.classList.add('intro')}catch(e){}})();`;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://harsh-prajapati54.github.io");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${portfolioData.profile.name} — AI/ML Engineer & Deep Learning Researcher`,
  description:
    "AI/ML Engineer building neural networks, autoregressive language models, multi-label clinical imaging (0.851 AUROC), and hybrid RAG systems from first principles in PyTorch.",
  keywords: [
    "Harsh Prajapati",
    "AI/ML Engineer",
    "Deep Learning Researcher",
    "PyTorch",
    "Large Language Models",
    "Medical Computer Vision",
    "NIH ChestX-ray14",
    "Hybrid RAG",
    "UVPCE",
  ],
  authors: [{ name: portfolioData.profile.name }],
  openGraph: {
    title: `${portfolioData.profile.name} — AI/ML Engineer & Deep Learning Researcher`,
    description: portfolioData.profile.heroSubheadline,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.profile.name} — AI/ML Engineer & Deep Learning Researcher`,
    description: portfolioData.profile.heroSubheadline,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1B2B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        <MotionEngine />
      </body>
    </html>
  );
}
