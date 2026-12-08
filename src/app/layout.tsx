import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TessimoAIWidget } from "@/components/ai/TessimoAIWidget";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B1A24",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Tessimo — Digital Architecture & Autonomous AI Systems",
    template: "%s | Tessimo Technology",
  },
  description:
    "Tessimo Technology engineers bespoke Next.js web platforms, autonomous AI workflows, and WhatsApp/CRM automation. Less manual. More momentum.",
  metadataBase: new URL("https://tessimo.in"),
  alternates: {
    canonical: "https://tessimo.in",
  },
  keywords: [
    "Tessimo",
    "Tessimo Technology",
    "AI automation agency",
    "Next.js web development",
    "Autonomous AI agents",
    "WhatsApp business automation",
    "CRM integrations",
    "Custom web architecture",
  ],
  authors: [{ name: "Shibabrata Ghosh", url: "https://tessimo.in" }],
  creator: "Tessimo Technology",
  publisher: "Tessimo Technology",
  icons: {
    icon: [
      { url: "/favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/icon.svg?v=3", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180" }],
    shortcut: ["/favicon.ico?v=3"],
  },
  openGraph: {
    title: "Tessimo — Digital Architecture & Autonomous AI Systems",
    description:
      "Bespoke web interfaces engineered alongside 24/7 autonomous business automation. Less manual. More momentum.",
    url: "https://tessimo.in",
    siteName: "Tessimo",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tessimo — Digital Architecture & Autonomous AI Systems",
    description:
      "Bespoke web interfaces engineered alongside 24/7 autonomous business automation.",
    creator: "@tessimotechnology",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistMono.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=3" />
        <link rel="alternate icon" href="/favicon.ico?v=3" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3" />
        <JsonLd />
      </head>
      <body id="top" className="min-h-screen bg-[#F3EEE4] text-[#0B1A24] relative flex flex-col">
        <SmoothScroll />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <TessimoAIWidget />
      </body>
    </html>
  );
}
