import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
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

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
    default: "Tessimo Technology — AI & Software Engineering Company",
    template: "%s | Tessimo Technology",
  },
  description:
    "Tessimo Technology builds intelligent software, AI agents, RAG systems, mobile apps, cloud infrastructure, and business automation. Beyond software. Into intelligence.",
  metadataBase: new URL("https://tessimo.in"),
  alternates: {
    canonical: "https://tessimo.in",
  },
  keywords: [
    "Tessimo Technology",
    "AI and Software Engineering Company",
    "Custom Web Applications",
    "SaaS Platform Development",
    "Custom AI Agents",
    "RAG Knowledge Assistants",
    "WhatsApp Business Automation",
    "Mobile App Development",
    "Cloud and Backend Engineering",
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
    title: "Tessimo Technology — AI & Software Engineering Company",
    description:
      "We build intelligent software, AI-powered systems, automation infrastructure, and digital experiences. Beyond software. Into intelligence.",
    url: "https://tessimo.in",
    siteName: "Tessimo Technology",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tessimo Technology — AI & Software Engineering Company",
    description:
      "Intelligent software, custom AI agents, business automation, and scalable cloud engineering.",
    creator: "@tessimoai",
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
    <html lang="en" className={`${geistMono.variable} ${jakartaSans.variable} ${spaceGrotesk.variable} antialiased`}>
      <head>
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
        <Analytics />
      </body>
    </html>
  );
}
