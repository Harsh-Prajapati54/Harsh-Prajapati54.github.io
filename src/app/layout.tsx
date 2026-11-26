import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { ToastProvider } from "@/components/ui/toast-provider";
import { portfolioData } from "@/data/portfolio";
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

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const themeInitScript = `(function(){try{var s=localStorage.getItem('theme');var r=document.documentElement;if(s==='light'){r.classList.remove('dark');r.style.colorScheme='light';}else{r.classList.add('dark');r.style.colorScheme='dark';}}catch(e){}})();`;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0F1110" },
    { media: "(prefers-color-scheme: light)", color: "#F4EFE6" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>
            <ToastProvider>{children}</ToastProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
