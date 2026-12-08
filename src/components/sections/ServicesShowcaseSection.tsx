"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import {
  Globe,
  ShoppingBag,
  MessageSquareCode,
  CalendarSync,
  Palette,
  Smartphone,
  ServerCog,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  Check,
  Handshake,
} from "lucide-react";

type ServiceCategory = "all" | "web" | "ai" | "product";

interface ServiceProduct {
  id: string;
  num: string;
  category: Exclude<ServiceCategory, "all">;
  name: string;
  shortDesc: string;
  tag: string;
  platforms: string[];
  timeline: string;
  icon: React.ComponentType<{ className?: string }>;
  whatYouGet: string[];
  bestFor: string;
  flowSteps: [
    { step: string; detail: string },
    { step: string; detail: string },
    { step: string; detail: string }
  ];
}

const SERVICE_PRODUCTS: ServiceProduct[] = [
  {
    id: "web",
    num: "01",
    category: "web",
    name: "Custom Coded Websites",
    shortDesc: "Sub-second Next.js platforms built from scratch for maximum authority.",
    tag: "WEB ARCHITECTURE",
    platforms: ["Next.js 16", "React 19", "TypeScript"],
    timeline: "3–10 Days",
    icon: Globe,
    whatYouGet: [
      "Loads under 1 second on Indian & global mobile networks",
      "Bespoke interactive UI tailored specifically to your brand",
      "Clean technical SEO & structured schema for Google ranking",
      "100% source code & GitHub repository handed over to you",
    ],
    bestFor: "Founders, clinics, consultants, and ambitious companies wanting a flagship custom website.",
    flowSteps: [
      { step: "Visitor Lands", detail: "Instant mobile load" },
      { step: "Feels Trust", detail: "Clear offer & craft" },
      { step: "Converts", detail: "WhatsApp or Book call" },
    ],
  },
  {
    id: "wp-shopify",
    num: "02",
    category: "web",
    name: "WordPress & Shopify Stores",
    shortDesc: "High-converting Shopify D2C storefronts and fast custom WordPress builds.",
    tag: "E-COMMERCE & CMS",
    platforms: ["Shopify", "WordPress", "WooCommerce"],
    timeline: "4–10 Days",
    icon: ShoppingBag,
    whatYouGet: [
      "Custom-styled Shopify stores engineered for smooth mobile checkout",
      "Clean, speed-tuned WordPress sites without sluggish plugin bloat",
      "Payment gateway setup (Razorpay / Stripe / COD) & shipping rules",
      "Easy dashboard training so your team updates products anytime",
    ],
    bestFor: "D2C brands, retail businesses, and founders wanting Shopify stores or self-editable WordPress.",
    flowSteps: [
      { step: "Browses Store", detail: "Clean product showcase" },
      { step: "Smooth Cart", detail: "1-tap Razorpay / COD" },
      { step: "Order Synced", detail: "WhatsApp receipt sent" },
    ],
  },
  {
    id: "ai-agent",
    num: "03",
    category: "ai",
    name: "24/7 WhatsApp & Web AI Agents",
    shortDesc: "Replies to customer questions instantly—day or night—without manual work.",
    tag: "AUTONOMOUS CHAT",
    platforms: ["WhatsApp AI", "Web Chat", "Zero-API / LLM"],
    timeline: "5–10 Days",
    icon: MessageSquareCode,
    whatYouGet: [
      "Instant 24/7 replies on WhatsApp Business & your website",
      "Strictly trained on your services, catalog rules, and FAQs",
      "Qualifies serious buyers automatically before alerting your phone",
      "Zero missed midnight inquiries or delayed DM follow-ups",
    ],
    bestFor: "Businesses getting daily DMs or WhatsApp messages that consume hours of manual replies.",
    flowSteps: [
      { step: "Customer Chats", detail: "WhatsApp or Website" },
      { step: "AI Answers", detail: "Instant accurate reply" },
      { step: "Hot Lead Sent", detail: "Qualified brief delivered" },
    ],
  },
  {
    id: "booking-crm",
    num: "04",
    category: "ai",
    name: "Auto Booking & CRM Automation",
    shortDesc: "Turns website & WhatsApp chats directly into confirmed calendar calls.",
    tag: "WORKFLOW SYSTEMS",
    platforms: ["Cal.com", "HubSpot", "n8n / Zapier"],
    timeline: "5–7 Days",
    icon: CalendarSync,
    whatYouGet: [
      "Live Google Calendar / Cal.com slot selection with Meet links",
      "Automated WhatsApp & email reminders before every scheduled call",
      "Zero manual typing—leads save directly into Sheets, Notion, or HubSpot",
      "Automated invoice, follow-up & team notification pipelines",
    ],
    bestFor: "Agencies, clinics, real estate teams, and experts booking daily client consultations.",
    flowSteps: [
      { step: "Picks Slot", detail: "Real-time availability" },
      { step: "Synced to CRM", detail: "Auto row created" },
      { step: "Meet Ready", detail: "Link + reminder dispatched" },
    ],
  },
  {
    id: "ui-ux",
    num: "05",
    category: "product",
    name: "UI/UX Design & Design Systems",
    shortDesc: "Clear product interfaces, Figma prototypes, and cohesive visual systems.",
    tag: "PRODUCT DESIGN",
    platforms: ["Figma", "Interactive Prototypes", "Brand UI"],
    timeline: "4–8 Days",
    icon: Palette,
    whatYouGet: [
      "Clickable mobile & desktop Figma prototypes before code begins",
      "Reusable typography, color, and component design systems",
      "Complete redesigns for outdated websites or SaaS dashboards",
      "Conversion-focused layouts engineered for effortless reading",
    ],
    bestFor: "Founders validating new product ideas or refreshing clunky legacy interfaces.",
    flowSteps: [
      { step: "Audit & Flow", detail: "Map user journey" },
      { step: "Figma UI", detail: "Interactive visual screens" },
      { step: "Dev Handover", detail: "Pixel-accurate specs" },
    ],
  },
  {
    id: "mobile-apps",
    num: "06",
    category: "product",
    name: "Mobile Apps & Client Portals",
    shortDesc: "Cross-platform mobile apps, installable PWAs, and private client portals.",
    tag: "APPS & PORTALS",
    platforms: ["React Native", "PWA", "Supabase Auth"],
    timeline: "2–4 Weeks",
    icon: Smartphone,
    whatYouGet: [
      "Smooth iOS & Android cross-platform apps from one shared codebase",
      "Secure customer login, booking history, and document portals",
      "Real-time push / WhatsApp notifications and status tracking",
      "App Store / Play Store submission and live release support",
    ],
    bestFor: "Service brands, clinics, gyms, or SaaS startups launching mobile experiences or client dashboards.",
    flowSteps: [
      { step: "Core Spec", detail: "Screens & auth roles" },
      { step: "App Build", detail: "Fast native UI + API" },
      { step: "Store Launch", detail: "Tested & shipped live" },
    ],
  },
  {
    id: "saas-apis",
    num: "07",
    category: "product",
    name: "SaaS MVPs, APIs & Integrations",
    shortDesc: "Custom dashboards, Stripe/Razorpay billing, and backend API engineering.",
    tag: "FULL-STACK BACKEND",
    platforms: ["Node.js", "PostgreSQL", "Stripe / Razorpay"],
    timeline: "2–3 Weeks",
    icon: ServerCog,
    whatYouGet: [
      "End-to-end SaaS MVP development with user auth & role permissions",
      "Subscription billing, GST invoicing & automated webhooks",
      "Custom REST / third-party API bridges connecting your internal tools",
      "Clean, scalable database schema with 100% repo ownership",
    ],
    bestFor: "Founders launching software products or enterprises connecting internal software tools.",
    flowSteps: [
      { step: "Architecture", detail: "Schema & API routes" },
      { step: "Build & Auth", detail: "Dashboard + payments" },
      { step: "Production", detail: "Deployed on cloud edge" },
    ],
  },
  {
    id: "seo-care",
    num: "08",
    category: "web",
    name: "SEO, Speed & Ongoing Maintenance",
    shortDesc: "Technical SEO, Core Web Vitals optimization, security & monthly care.",
    tag: "PERFORMANCE & CARE",
    platforms: ["Technical SEO", "Core Web Vitals", "24/7 Uptime"],
    timeline: "Ongoing / 3–5 Days Audit",
    icon: TrendingUp,
    whatYouGet: [
      "Deep Lighthouse & Core Web Vitals speed overhaul on existing sites",
      "Clean Google Search Console, Schema.org & AI search readiness (AEO)",
      "Monthly security updates, uptime checks & instant content edits",
      "Direct WhatsApp turnaround whenever your team needs fast changes",
    ],
    bestFor: "Businesses whose current site feels slow, invisible on Google, or lacks reliable tech support.",
    flowSteps: [
      { step: "Full Audit", detail: "Find speed & SEO leaks" },
      { step: "Optimize", detail: "Schema, cache & vitals" },
      { step: "Monthly Care", detail: "Fast updates on call" },
    ],
  },
];

const CATEGORY_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All Services (08)" },
  { id: "web", label: "Web, Stores & SEO" },
  { id: "ai", label: "AI & Automations" },
  { id: "product", label: "UI/UX, Apps & SaaS" },
];

const PLATFORM_STACK = [
  "Next.js 16",
  "Shopify & Liquid",
  "WordPress & WooCommerce",
  "React Native Apps",
  "Figma UI/UX",
  "WhatsApp Business AI",
  "Node.js & Supabase",
  "Technical SEO & Speed",
];

const PARTNERSHIP_PILLARS = [
  { num: "01", title: "Live Staging Day 2", detail: "Inspect progress early on your own phone—zero months of waiting." },
  { num: "02", title: "Direct Architect Access", detail: "Sub-2hr WhatsApp & email channel directly with Shibabrata." },
  { num: "03", title: "Partner & Tie-Up Ready", detail: "Reliable delivery partner for growing brands & fellow agencies." },
  { num: "04", title: "100% IP & Source Handover", detail: "Full repository, storefront, and automation keys belong to you." },
];

export function ServicesShowcaseSection() {
  const [category, setCategory] = useState<ServiceCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(SERVICE_PRODUCTS[0].id);
  const rowsRef = useRef<HTMLDivElement>(null);

  const visibleServices =
    category === "all"
      ? SERVICE_PRODUCTS
      : SERVICE_PRODUCTS.filter((s) => s.category === category);

  useEffect(() => {
    if (!visibleServices.some((s) => s.id === selectedId) && visibleServices[0]) {
      setSelectedId(visibleServices[0].id);
    }
  }, [category, selectedId, visibleServices]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (rowsRef.current) {
        gsap.from(rowsRef.current.children, {
          x: -20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rowsRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const activeService =
    SERVICE_PRODUCTS.find((s) => s.id === selectedId) || visibleServices[0] || SERVICE_PRODUCTS[0];
  const ActiveIcon = activeService.icon;

  return (
    <section
      id="services"
      className="sec bg-[#0B1A24] text-[#F3EEE4] py-[clamp(88px,10vw,150px)] border-t border-[#D9B878]/20"
    >
      <div className="wrap space-y-10 sm:space-y-12">
        {/* Top Heading + Platform Capabilities Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="eyebrow caps text-[#2DD4BF]">
              Full-Service Catalog · What We Provide
            </div>
            <SplitHeadline
              text="Every digital capability."
              emText="Engineered under one roof."
              className="big text-[#F3EEE4] [&_em]:text-[#E8900C]"
            />
          </div>
          <div className="space-y-4">
            <p className="lede text-[#C9C4B9]">
              From bespoke Next.js, Shopify, and WordPress builds to mobile apps, UI/UX, SaaS APIs, SEO, and 24/7 AI automation—select any service below to inspect how it works cleanly.
            </p>
            <div className="flex flex-wrap gap-2">
              {PLATFORM_STACK.map((tech) => (
                <span
                  key={tech}
                  className="caps text-[9.5px] px-2.5 py-1 border border-[#D9B878]/30 bg-[#08131B] text-[#D9B878]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3.5 py-2 border caps text-[10px] transition-colors cursor-pointer ${
                category === cat.id
                  ? "bg-[#E8900C] text-[#0B1A24] border-[#E8900C] font-bold"
                  : "bg-[#08131B] text-[#C9C4B9] border-[#F3EEE4]/15 hover:border-[#D9B878]/60 hover:text-[#F3EEE4]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive Split Rail: Left Compact Index Ledger | Right Smooth Live Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* LEFT RAIL: Compact Scannable Service Ledger */}
          <div ref={rowsRef} className="lg:col-span-5 space-y-2">
            {visibleServices.map((item) => {
              const isSelected = item.id === activeService.id;
              const ItemIcon = item.icon;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  className={`w-full text-left px-4 py-3.5 border-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? "bg-[#F3EEE4] text-[#0B1A24] border-[#E8900C] shadow-[5px_5px_0px_#E8900C] lg:translate-x-1.5"
                      : "bg-[#08131B] text-[#F3EEE4] border-[#F3EEE4]/12 hover:border-[#D9B878]/55 hover:bg-[#0E202C]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`d text-lg sm:text-xl leading-none shrink-0 transition-colors ${
                          isSelected ? "text-[#E8900C]" : "text-[#D9B878]/70"
                        }`}
                      >
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`caps text-[9px] block ${
                            isSelected ? "text-[#7A5A1E]" : "text-[#2DD4BF]"
                          }`}
                        >
                          {item.tag}
                        </span>
                        <h3 className="d text-base sm:text-lg leading-snug">
                          {item.name}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`w-8 h-8 flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isSelected
                          ? "bg-[#0B1A24] text-[#E8900C] border-[#0B1A24]"
                          : "bg-[#0B1A24] text-[#D9B878] border-[#F3EEE4]/15"
                      }`}
                    >
                      <ItemIcon className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT PANE: Sticky Smoothly Transitioning Plain-English Service Blueprint */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#EAE3D5] text-[#0B1A24] border-2 border-[#D9B878] p-6 sm:p-9 shadow-[10px_10px_0px_#E8900C] space-y-6"
              >
                {/* Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b-2 border-[#0B1A24]/15">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 bg-[#0B1A24] text-[#2DD4BF] flex items-center justify-center shrink-0">
                      <ActiveIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="caps text-[10px] text-[#7A5A1E] block">
                        Service {activeService.num} · {activeService.tag}
                      </span>
                      <h3 className="d text-2xl sm:text-4xl text-[#0B1A24] leading-none mt-1">
                        {activeService.name}
                      </h3>
                    </div>
                  </div>

                  <span className="caps text-[10px] px-3 py-1.5 bg-[#0B1A24] text-[#F3EEE4]">
                    Build Window: {activeService.timeline}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#3A4852] leading-relaxed">
                  {activeService.shortDesc}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="caps text-[9.5px] text-[#7A5A1E] mr-1">
                    Tech Stack:
                  </span>
                  {activeService.platforms.map((plat) => (
                    <span
                      key={plat}
                      className="caps text-[9.5px] px-2.5 py-1 bg-[#F3EEE4] border border-[#0B1A24]/20 text-[#0B1A24]"
                    >
                      {plat}
                    </span>
                  ))}
                </div>

                {/* Simple 3-Step Visual Flow */}
                <div className="space-y-2.5">
                  <span className="caps text-[10px] text-[#7A5A1E] block">
                    How It Works (Simple 3-Step Flow)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeService.flowSteps.map((st, idx) => (
                      <div
                        key={st.step}
                        className="relative bg-[#F3EEE4] border border-[#0B1A24]/25 p-4 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="caps text-[9.5px] px-2 py-0.5 bg-[#0B1A24] text-[#E8900C]">
                            Step 0{idx + 1}
                          </span>
                          {idx < 2 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#7A5A1E] hidden sm:block" />
                          )}
                        </div>
                        <b className="d text-lg text-[#0B1A24] leading-tight">
                          {st.step}
                        </b>
                        <span className="text-xs text-[#3A4852] mt-1">
                          {st.detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* What Is Included */}
                <div className="space-y-3">
                  <span className="caps text-[10px] text-[#7A5A1E] block">
                    What Is Included
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeService.whatYouGet.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2.5 p-3 bg-[#F3EEE4]/85 border border-[#0B1A24]/15"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#0B1A24] text-[#2DD4BF] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="text-xs sm:text-sm text-[#0B1A24] font-medium leading-snug">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Best For + CTA Footer */}
                <div className="pt-5 border-t-2 border-[#0B1A24]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#3A4852] max-w-md">
                    <strong className="text-[#0B1A24]">Best for:</strong>{" "}
                    {activeService.bestFor}
                  </p>

                  <a
                    href={`https://wa.me/917432934247?text=${encodeURIComponent(
                      `Hi Tessimo, I want to discuss: ${activeService.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#E8900C] hover:text-[#0B1A24] transition-colors duration-300 caps text-[10.5px] font-bold shrink-0"
                  >
                    <span>Discuss This Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Partnership & Tie-Up Confidence Strip */}
        <div className="border border-[#D9B878]/30 bg-[#08131B] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3EEE4]/12 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 bg-[#E8900C] text-[#0B1A24] flex items-center justify-center shrink-0">
                <Handshake className="w-5 h-5" />
              </span>
              <div>
                <span className="caps text-[9.5px] text-[#2DD4BF] block">
                  LONG-TERM PARTNERSHIPS &amp; AGENCY TIE-UPS
                </span>
                <h4 className="d text-xl sm:text-2xl text-[#F3EEE4]">
                  Why founders &amp; teams choose to partner with Tessimo
                </h4>
              </div>
            </div>
            <a
              href="https://wa.me/917432934247?text=Hi%20Tessimo%2C%20we%27d%20like%20to%20explore%20a%20long-term%20partnership%20or%20project%20tie-up."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ed btn-ivory caps text-[10.5px] !py-2.5 !px-4"
            >
              <span>Partner With Us</span>
              <span className="ar">→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTNERSHIP_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="border-t border-[#D9B878]/35 pt-3.5 space-y-1.5"
              >
                <span className="caps text-[9.5px] text-[#E8900C] block">
                  {pillar.num} // GUARANTEE
                </span>
                <b className="d text-lg text-[#F3EEE4] block">{pillar.title}</b>
                <p className="text-xs text-[#AEB4B8] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
