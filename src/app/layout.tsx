import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: portfolio.title,
  description: portfolio.description,
  authors: [{ name: portfolio.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title: portfolio.title,
    description: portfolio.description,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.title,
    description: portfolio.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#E7E8E6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
