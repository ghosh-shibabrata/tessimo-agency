"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import {
  Code2,
  BrainCircuit,
  Workflow,
  Smartphone,
  ServerCog,
  Compass,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Layers,
  RefreshCw,
  Pause,
  Play,
} from "lucide-react";

const AUTO_SWAP_MS = 4500;

type FocusFilter = "all" | "primary" | "specialized";

interface ServiceCategoryItem {
  id: string;
  num: string;
  tier: "primary" | "specialized";
  tierBadge: string;
  cardTitle: string;
  fullTitle: string;
  shortDesc: string;
  platforms: string[];
  engagementWindow: string;
  icon: React.ComponentType<{ className?: string }>;
  capabilities: string[];
  outcomeSummary: string;
  architectureFlow: [
    { step: string; detail: string },
    { step: string; detail: string },
    { step: string; detail: string }
  ];
}

const SERVICE_CATEGORIES: ServiceCategoryItem[] = [
  {
    id: "web-software",
    num: "01",
    tier: "primary",
    tierBadge: "CORE PRACTICE · PRIORITY FOCUS",
    cardTitle: "Web & Software Development",
    fullTitle: "Web & Software Development",
    shortDesc:
      "Production-grade web applications, multi-tenant SaaS platforms, custom business software, and high-converting commerce storefronts engineered with clean architecture.",
    platforms: ["Next.js 16", "React & TypeScript", "Shopify / WordPress", "REST & GraphQL APIs"],
    engagementWindow: "1–4 Weeks",
    icon: Code2,
    capabilities: [
      "Business Website Development",
      "Custom Web Applications",
      "SaaS Platform Development",
      "E-commerce Development (Custom, Shopify & WordPress)",
      "Admin Dashboards",
      "Custom Business Software",
      "API Development & Integration",
    ],
    outcomeSummary:
      "Built for organizations outgrowing rigid templates—combining sub-second performance with custom software workflows and 100% IP ownership.",
    architectureFlow: [
      { step: "System Spec", detail: "Data schema & UX routes" },
      { step: "Engineering", detail: "Full-stack build & APIs" },
      { step: "Production", detail: "Sub-second edge deploy" },
    ],
  },
  {
    id: "artificial-intelligence",
    num: "02",
    tier: "primary",
    tierBadge: "CORE PRACTICE · PRIORITY FOCUS",
    cardTitle: "Artificial Intelligence",
    fullTitle: "Artificial Intelligence Solutions",
    shortDesc:
      "Applied AI engineering—from grounded RAG knowledge assistants and autonomous multi-tool AI agents to enterprise document processing and custom AI support systems.",
    platforms: ["Custom AI Agents", "RAG Pipelines", "Document AI", "LLM Orchestration"],
    engagementWindow: "1–3 Weeks",
    icon: BrainCircuit,
    capabilities: [
      "AI Chatbots & Virtual Assistants",
      "Custom AI Agents",
      "RAG-based Knowledge Assistants",
      "AI Customer Support Systems",
      "AI Document Processing",
      "AI-powered Applications",
      "Custom AI Integrations",
    ],
    outcomeSummary:
      "Engineered with strict grounding on your business documentation—delivering reliable reasoning, deterministic guardrails, and human escalation.",
    architectureFlow: [
      { step: "Knowledge Ingestion", detail: "Docs, policies & CRM data" },
      { step: "Agent Logic", detail: "RAG retrieval & tool calls" },
      { step: "Live Ops", detail: "24/7 autonomous execution" },
    ],
  },
  {
    id: "business-automation",
    num: "03",
    tier: "primary",
    tierBadge: "CORE PRACTICE · PRIORITY FOCUS",
    cardTitle: "Business Automation",
    fullTitle: "Business Automation",
    shortDesc:
      "End-to-end operational orchestration connecting WhatsApp Business, CRM pipelines, email workflows, appointment scheduling, and structured data processing.",
    platforms: ["WhatsApp Cloud API", "n8n & Custom Webhooks", "HubSpot / CRM", "Cal.com Sync"],
    engagementWindow: "3–10 Days",
    icon: Workflow,
    capabilities: [
      "Workflow Automation",
      "CRM Automation",
      "Lead Management Automation",
      "WhatsApp Business Automation",
      "Email Automation",
      "Appointment & Booking Automation",
      "Data Processing Automation",
      "Third-party Integrations",
    ],
    outcomeSummary:
      "Eliminates repetitive manual follow-ups and spreadsheet entry—so every lead is qualified, logged, and scheduled automatically.",
    architectureFlow: [
      { step: "Inbound Trigger", detail: "Web, WhatsApp or Email" },
      { step: "Route & Enrich", detail: "CRM sync & qualification" },
      { step: "Action Executed", detail: "Call booked or task fired" },
    ],
  },
  {
    id: "mobile-apps",
    num: "04",
    tier: "specialized",
    tierBadge: "SPECIALIZED PRACTICE",
    cardTitle: "Mobile App Development",
    fullTitle: "Mobile App Development",
    shortDesc:
      "High-responsiveness Android, iOS, and cross-platform business applications seamlessly connected to your backend infrastructure and customer portals.",
    platforms: ["React Native", "Android & iOS", "Cross-Platform", "Realtime APIs"],
    engagementWindow: "2–5 Weeks",
    icon: Smartphone,
    capabilities: [
      "Android App Development",
      "iOS App Development",
      "Cross-platform Applications",
      "Business Mobile Applications",
      "API & Backend Integration",
      "App Maintenance",
    ],
    outcomeSummary:
      "Designed for operations teams and customer-facing products requiring fast mobile ergonomics, secure authentication, and live backend sync.",
    architectureFlow: [
      { step: "Mobile Flows", detail: "Navigation & offline state" },
      { step: "Cross-Platform", detail: "Shared iOS + Android core" },
      { step: "Store & Care", detail: "Release + active upkeep" },
    ],
  },
  {
    id: "cloud-backend",
    num: "05",
    tier: "specialized",
    tierBadge: "INFRASTRUCTURE PRACTICE",
    cardTitle: "Cloud & Backend Engineering",
    fullTitle: "Cloud, Backend & Infrastructure",
    shortDesc:
      "Resilient database architectures, scalable API infrastructure, automated CI/CD deployment pipelines, server provisioning, and long-term operational reliability.",
    platforms: ["Node.js / Cloud Edge", "PostgreSQL / Supabase", "CI/CD Pipelines", "Server Ops"],
    engagementWindow: "1–3 Weeks",
    icon: ServerCog,
    capabilities: [
      "Backend Development",
      "Database Architecture",
      "Cloud Deployment",
      "Server Configuration",
      "API Infrastructure",
      "CI/CD Setup",
      "Website & Application Maintenance",
    ],
    outcomeSummary:
      "Provides the rock-solid foundation required for mission-critical business software, high concurrency APIs, and zero-downtime releases.",
    architectureFlow: [
      { step: "Data Modeling", detail: "Relational schema & auth" },
      { step: "API & Security", detail: "Hardened endpoints" },
      { step: "Cloud & CI/CD", detail: "Automated zero-downtime" },
    ],
  },
  {
    id: "uiux-product",
    num: "06",
    tier: "specialized",
    tierBadge: "PRODUCT DESIGN PRACTICE",
    cardTitle: "UI/UX & Product Engineering",
    fullTitle: "UI/UX & Digital Product Engineering",
    shortDesc:
      "Architectural interface systems, SaaS product UX, rapid clickable prototyping, full website redesigns, and technical product consulting before engineering begins.",
    platforms: ["Figma Systems", "Interactive Prototypes", "SaaS UX", "Design Tokens"],
    engagementWindow: "4–10 Days",
    icon: Compass,
    capabilities: [
      "UI/UX Design",
      "Website Redesign",
      "SaaS Product Design",
      "Prototyping",
      "Design Systems",
      "Product Development Consulting",
    ],
    outcomeSummary:
      "De-risks software builds by validating complex user journeys, reusable component tokens, and product architecture before writing a line of backend code.",
    architectureFlow: [
      { step: "Product Audit", detail: "Flows & architecture fit" },
      { step: "Design System", detail: "Tokens, UI & prototypes" },
      { step: "Dev Ready", detail: "Production engineering spec" },
    ],
  },
];

const RECURRING_ENGINEERING_SERVICES = [
  {
    title: "Website Maintenance",
    detail: "Continuous content, CMS, security patch, and uptime care.",
  },
  {
    title: "Application Maintenance",
    detail: "Dependency upgrades, bug resolution, and API compatibility.",
  },
  {
    title: "AI Agent Monitoring",
    detail: "Prompt accuracy audits, guardrails, and webhook health checks.",
  },
  {
    title: "Cloud & Server Management",
    detail: "Infrastructure scaling, backups, SSL, and environment upkeep.",
  },
  {
    title: "Technical Support",
    detail: "Direct engineering desk on WhatsApp & email with < 2 hr SLA.",
  },
  {
    title: "Performance Optimization",
    detail: "Core Web Vitals tuning, query indexing, and edge caching.",
  },
  {
    title: "Feature Enhancements",
    detail: "Monthly iteration sprints as your business workflows evolve.",
  },
];

const SOLUTION_BLUEPRINTS = [
  {
    solution: "AI Lead Intelligence",
    targetCustomer: "Sales teams",
    focus: "Automated inbound scoring, intent extraction, and priority routing.",
  },
  {
    solution: "AI Customer Support",
    targetCustomer: "Businesses",
    focus: "24/7 grounded resolution across web chat and WhatsApp with escalation.",
  },
  {
    solution: "Intelligent CRM",
    targetCustomer: "Startups and SMEs",
    focus: "Zero-manual pipeline logging, follow-up triggers, and deal visibility.",
  },
  {
    solution: "Business Management System",
    targetCustomer: "Small businesses",
    focus: "Unified operations portal for bookings, clients, invoices, and tasks.",
  },
  {
    solution: "AI Knowledge Assistant",
    targetCustomer: "Organizations",
    focus: "RAG-powered internal search across SOPs, PDFs, and company records.",
  },
  {
    solution: "Workflow Automation Platform",
    targetCustomer: "Growing companies",
    focus: "Cross-tool orchestration linking forms, WhatsApp, email, and billing.",
  },
];

const FOCUS_FILTERS: { id: FocusFilter; label: string }[] = [
  { id: "all", label: "All 6 Engineering Practices" },
  { id: "primary", label: "Primary Growth Focus (01–03)" },
  { id: "specialized", label: "Mobile, Cloud & Design (04–06)" },
];

export function ServicesShowcaseSection() {
  const [filter, setFilter] = useState<FocusFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(SERVICE_CATEGORIES[0].id);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [isPausedByPointer, setIsPausedByPointer] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartX = useRef<number>(0);
  const rowsRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    filter === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.tier === filter);

  const activeCategory =
    visibleCategories.find((c) => c.id === selectedId) ||
    visibleCategories[0] ||
    SERVICE_CATEGORIES[0];
  const activeIndex = Math.max(
    0,
    visibleCategories.findIndex((c) => c.id === activeCategory.id)
  );
  const nextCategory =
    visibleCategories[(activeIndex + 1) % visibleCategories.length] || activeCategory;

  const isRunning = autoPlay && !isPausedByPointer && !isDragging && visibleCategories.length > 1;

  useEffect(() => {
    if (!visibleCategories.some((c) => c.id === selectedId) && visibleCategories[0]) {
      setSelectedId(visibleCategories[0].id);
    }
  }, [filter, selectedId, visibleCategories]);

  // Automatic card swap cycle with hover/drag pause
  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(() => {
      const nextIdx = (activeIndex + 1) % visibleCategories.length;
      setSelectedId(visibleCategories[nextIdx].id);
    }, AUTO_SWAP_MS);
    return () => window.clearTimeout(timer);
  }, [isRunning, activeIndex, visibleCategories]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (rowsRef.current) {
        gsap.from(rowsRef.current.children, {
          x: -18,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: rowsRef.current,
            start: "top 90%",
            once: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const stepCard = (delta: number) => {
    if (visibleCategories.length <= 1) return;
    const targetIdx =
      (activeIndex + delta + visibleCategories.length) % visibleCategories.length;
    setSelectedId(visibleCategories[targetIdx].id);
  };

  const handleCardPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isDragging) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handleCardPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -55) {
      stepCard(1);
    } else if (dragOffset > 55) {
      stepCard(-1);
    }
    setDragOffset(0);
  };

  const ActiveIcon = activeCategory.icon;

  return (
    <section
      id="services"
      className="sec bg-[#0B1A24] text-[#F3EEE4] py-[clamp(88px,10vw,150px)]"
    >
      <div className="wrap space-y-12 sm:space-y-14">
        {/* 1. SECTION HEADER — AI & SOFTWARE ENGINEERING POSITIONING */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="eyebrow caps text-[#2DD4BF]">
              Our Services · AI &amp; Software Engineering Company
            </div>
            <SplitHeadline
              text="Engineering Intelligence."
              emText="Building What's Next."
              className="big text-[#F3EEE4] [&_em]:text-[#E8900C]"
            />
          </div>

          <div className="space-y-4 max-w-xl">
            <p className="lede text-[#C9C4B9]">
              We build intelligent software, AI-powered systems and digital experiences that help businesses move forward.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-[10px] caps">
              <span className="px-2.5 py-1 bg-[#E8900C]/15 border border-[#E8900C]/45 text-[#E8900C]">
                Lead Focus: AI Systems, Custom Software &amp; Automation
              </span>
              <span className="px-2.5 py-1 bg-[#08131B] border border-[#D9B878]/30 text-[#D9B878]">
                Full-Lifecycle Delivery
              </span>
            </div>
          </div>
        </div>

        {/* 2. STRATEGIC FOCUS FILTER */}
        <div className="flex flex-wrap gap-2">
          {FOCUS_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3.5 py-2 border caps text-[10px] transition-colors cursor-pointer ${
                filter === item.id
                  ? "bg-[#E8900C] text-[#0B1A24] border-[#E8900C] font-bold"
                  : "bg-[#08131B] text-[#C9C4B9] border-[#F3EEE4]/15 hover:border-[#D9B878]/60 hover:text-[#F3EEE4]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 3. INTERACTIVE 6-CATEGORY AUTO-SWAPPING CARD DECK */}
        <div
          onMouseEnter={() => setIsPausedByPointer(true)}
          onMouseLeave={() => setIsPausedByPointer(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start"
        >
          {/* LEFT RAIL: 6 Core Engineering Categories (Primary Focus emphasized) */}
          <div ref={rowsRef} className="lg:col-span-5 space-y-2.5">
            {visibleCategories.map((cat, idx) => {
              const isSelected = cat.id === activeCategory.id;
              const ItemIcon = cat.icon;
              const isPrimary = cat.tier === "primary";

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  onMouseEnter={() => setSelectedId(cat.id)}
                  className={`w-full text-left px-4 py-4 border-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer relative overflow-hidden ${idx % 2 === 0 ? "arch-box-a" : "arch-box-b"} ${
                    isSelected
                      ? "bg-[#F3EEE4] text-[#0B1A24] border-[#E8900C] shadow-[5px_5px_0px_#E8900C] lg:translate-x-1.5"
                      : isPrimary
                        ? "bg-[#0E2230] text-[#F3EEE4] border-[#E8900C]/45 hover:border-[#E8900C] hover:bg-[#112939]"
                        : "bg-[#08131B] text-[#F3EEE4] border-[#F3EEE4]/15 hover:border-[#D9B878]/55 hover:bg-[#0D1E29]"
                  }`}
                >
                  {/* Active Auto-Swap Countdown Bar on Selected Row */}
                  {isSelected && isRunning && (
                    <span
                      key={`${cat.id}-${filter}-bar`}
                      style={{ animation: `deckCountdown ${AUTO_SWAP_MS}ms linear forwards` }}
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E8900C] origin-left"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`d text-xl sm:text-2xl leading-none shrink-0 mt-0.5 transition-colors ${
                          isSelected
                            ? "text-[#E8900C]"
                            : isPrimary
                              ? "text-[#E8900C]/90"
                              : "text-[#D9B878]/65"
                        }`}
                      >
                        {cat.num}
                      </span>

                      <div className="min-w-0 space-y-1">
                        <span
                          className={`caps text-[9px] block ${
                            isSelected
                              ? "text-[#7A5A1E]"
                              : isPrimary
                                ? "text-[#2DD4BF]"
                                : "text-[#AEB4B8]"
                          }`}
                        >
                          {isPrimary ? "Primary Focus" : "Engineering Practice"} ·{" "}
                          {cat.capabilities.length} Capabilities
                        </span>

                        <h3 className="font-semibold tracking-tight text-lg sm:text-xl leading-snug">
                          {cat.cardTitle}
                        </h3>

                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide transition-colors ${
                            isSelected
                              ? "text-[#0B1A24]"
                              : isPrimary
                                ? "text-[#D9B878]"
                                : "text-[#AEB4B8]"
                          }`}
                        >
                          <span>Explore our capabilities</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    <span
                      className={`w-9 h-9 flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isSelected
                          ? "bg-[#0B1A24] text-[#E8900C] border-[#0B1A24]"
                          : isPrimary
                            ? "bg-[#0B1A24] text-[#2DD4BF] border-[#2DD4BF]/35"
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

          {/* RIGHT PANE: Sticky Auto-Swapping Stacked Card Deck */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-3.5">
            {/* Deck Auto-Swap Controls + Progress Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#08131B] border border-[#D9B878]/30 arch-sub">
              <div className="flex items-center gap-3 min-w-0">
                <span className="caps text-[10px] px-2 py-0.5 bg-[#E8900C] text-[#0B1A24] font-bold shrink-0">
                  CARD {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(visibleCategories.length).padStart(2, "0")}
                </span>
                <span className="caps text-[9.5px] text-[#AEB4B8] truncate">
                  Next: {nextCategory.num} {nextCategory.cardTitle}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#F3EEE4]/20 hover:border-[#2DD4BF] text-[#F3EEE4] caps text-[9.5px] cursor-pointer transition-colors"
                  aria-label={autoPlay ? "Pause automatic card swap" : "Resume automatic card swap"}
                >
                  {autoPlay ? (
                    <>
                      <Pause className="w-3 h-3 text-[#2DD4BF]" />
                      <span>{isPausedByPointer ? "Paused (Hover)" : "Auto-Swap"}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-[#E8900C]" />
                      <span>Paused</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => stepCard(-1)}
                  className="w-7 h-7 flex items-center justify-center border border-[#F3EEE4]/20 hover:border-[#E8900C] text-[#F3EEE4] cursor-pointer transition-colors"
                  aria-label="Previous service card"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCard(1)}
                  className="w-7 h-7 flex items-center justify-center border border-[#F3EEE4]/20 hover:border-[#E8900C] text-[#F3EEE4] cursor-pointer transition-colors"
                  aria-label="Next service card"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Deck Timer Fill Bar */}
              <div className="w-full h-[2px] bg-[#F3EEE4]/10 overflow-hidden">
                {isRunning ? (
                  <div
                    key={`${activeCategory.id}-${filter}-deck-progress`}
                    style={{ animation: `deckCountdown ${AUTO_SWAP_MS}ms linear forwards` }}
                    className="h-full bg-[#2DD4BF] origin-left"
                  />
                ) : (
                  <div className="h-full w-full bg-[#D9B878]/35" />
                )}
              </div>
            </div>

            {/* Physical Stacked Card Layers + Interactive Front Card */}
            <div className="relative pb-4 pr-2 sm:pb-6 sm:pr-4">
              {visibleCategories.length >= 3 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-x-0 top-5 bottom-1 translate-x-4 bg-[#08131B] border-2 border-[#D9B878]/30 arch-panel-lg pointer-events-none"
                />
              )}
              {visibleCategories.length >= 2 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-x-0 top-2.5 bottom-3 translate-x-2 bg-[#122634] border-2 border-[#E8900C]/45 arch-panel-lg pointer-events-none"
                />
              )}

              <article
                key={activeCategory.id}
                onPointerDown={handleCardPointerDown}
                onPointerMove={handleCardPointerMove}
                onPointerUp={handleCardPointerUp}
                onPointerCancel={handleCardPointerUp}
                style={
                  isDragging
                    ? {
                        transform: `translate3d(${dragOffset}px, 0, 0) rotate(${dragOffset * 0.025}deg)`,
                      }
                    : undefined
                }
                className="relative z-10 bg-[#EAE3D5] text-[#0B1A24] border-2 border-[#D9B878] arch-panel-lg p-6 sm:p-9 shadow-[8px_8px_0px_#E8900C] space-y-6 select-none touch-pan-y cursor-grab active:cursor-grabbing animate-[cardDeckSwap_0.42s_cubic-bezier(0.22,1,0.36,1)]"
              >
              {/* Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b-2 border-[#0B1A24]/15">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 border border-[#0B1A24]/25 bg-[#F3EEE4] text-[#0B1A24] arch-sub flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="caps text-[10px] text-[#7A5A1E] block">
                      Practice {activeCategory.num}
                    </span>
                    <h3 className="d text-2xl sm:text-4xl text-[#0B1A24] leading-none mt-1">
                      {activeCategory.fullTitle}
                    </h3>
                  </div>
                </div>

                <span className="caps text-[10px] px-3 py-1.5 border border-[#0B1A24]/25 bg-[#F3EEE4] text-[#0B1A24]">
                  Timeline: {activeCategory.engagementWindow}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#3A4852] leading-relaxed">
                {activeCategory.shortDesc}
              </p>

              {/* Engineering Stack Chips */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="caps text-[9.5px] text-[#7A5A1E] mr-1">
                  Core Stack:
                </span>
                {activeCategory.platforms.map((plat) => (
                  <span
                    key={plat}
                    className="caps text-[9.5px] px-2.5 py-1 bg-[#F3EEE4] border border-[#0B1A24]/20 text-[#0B1A24]"
                  >
                    {plat}
                  </span>
                ))}
              </div>

              {/* Complete Capabilities Breakdown */}
              <div className="space-y-3">
                <span className="caps text-[10px] text-[#7A5A1E] block">
                  Deliverables Included
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeCategory.capabilities.map((cap, idx) => (
                    <div
                      key={cap}
                      className={`flex items-start gap-2.5 p-3 bg-[#F3EEE4]/90 border border-[#0B1A24]/15 ${idx % 2 === 0 ? "arch-sub" : "arch-box-b"}`}
                    >
                      <Check className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#0B1A24] font-medium leading-snug">
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Execution Flow */}
              <div className="space-y-2.5">
                <span className="caps text-[10px] text-[#7A5A1E] block">
                  How We Deliver
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeCategory.architectureFlow.map((st, idx) => (
                    <div
                      key={st.step}
                      className={`relative bg-[#F3EEE4] border border-[#0B1A24]/20 p-4 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5 ${idx % 2 === 0 ? "arch-sub" : "arch-box-b"}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] font-semibold text-[#7A5A1E]">
                          0{idx + 1}
                        </span>
                        {idx < 2 && (
                          <ArrowRight className="w-3.5 h-3.5 text-[#7A5A1E] hidden sm:block" />
                        )}
                      </div>
                      <b className="font-semibold tracking-tight text-base text-[#0B1A24] leading-snug">
                        {st.step}
                      </b>
                      <span className="text-xs text-[#3A4852] mt-1">
                        {st.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcome + CTA Footer */}
              <div className="pt-5 border-t-2 border-[#0B1A24]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#3A4852] max-w-md">
                  <strong className="text-[#0B1A24]">Built For:</strong>{" "}
                  {activeCategory.outcomeSummary}
                </p>

                <a
                  href={`https://wa.me/917432934247?text=${encodeURIComponent(
                    `Hi Tessimo Technology, I want to explore capabilities for: ${activeCategory.fullTitle}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#E8900C] hover:text-[#0B1A24] transition-colors duration-300 caps text-[10.5px] font-bold shrink-0"
                >
                  <span>Discuss Architecture</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
              </article>
            </div>
          </div>
        </div>

        {/* 4. ADDITIONAL RECURRING SERVICES (Continuous Engineering & AI Retainers) */}
        <div className="border border-[#D9B878]/30 bg-[#08131B] arch-panel-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F3EEE4]/12 pb-5">
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="w-10 h-10 bg-[#2DD4BF] text-[#0B1A24] flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5" />
              </span>
              <div>
                <span className="caps text-[9.5px] text-[#2DD4BF] block">
                  RECURRING ENGINEERING RETAINERS · CONTINUOUS RELIABILITY
                </span>
                <h4 className="d text-xl sm:text-2xl text-[#F3EEE4] mt-0.5">
                  Managed Maintenance, AI Monitoring &amp; Ongoing Support
                </h4>
              </div>
            </div>

            <a
              href="https://wa.me/917432934247?text=Hi%20Tessimo%20Technology%2C%20we%20are%20interested%20in%20a%20monthly%20engineering%20and%20maintenance%20retainer."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ed btn-ivory caps text-[10.5px] !py-2.5 !px-4 self-start md:self-auto"
            >
              <span>Request Retainer Scope</span>
              <span className="ar">→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RECURRING_ENGINEERING_SERVICES.map((item, idx) => (
              <div
                key={item.title}
                className="border-t border-[#D9B878]/35 pt-3.5 space-y-1.5"
              >
                <span className="font-mono text-[10px] text-[#D9B878] block">
                  0{idx + 1}
                </span>
                <b className="font-semibold tracking-tight text-base sm:text-lg text-[#F3EEE4] block">
                  {item.title}
                </b>
                <p className="text-xs text-[#AEB4B8] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. CUSTOM SOLUTION BLUEPRINTS (Demonstrable Custom Architectures — Not Off-the-Shelf SaaS) */}
        <div className="border border-[#D9B878]/30 bg-[#08131B] arch-panel-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#F3EEE4]/12 pb-5">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 bg-[#E8900C] text-[#0B1A24] flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </span>
              <div>
                <span className="caps text-[9.5px] text-[#E8900C] block">
                  DEMONSTRABLE SOLUTION BLUEPRINTS · ENGINEERED TO ORDER
                </span>
                <h4 className="d text-xl sm:text-2xl text-[#F3EEE4] mt-0.5">
                  Custom Flagship Solutions We Architect For Clients
                </h4>
              </div>
            </div>

            <p className="text-xs text-[#AEB4B8] max-w-md leading-relaxed">
              Every system below is a proven architectural blueprint that we custom-engineer and deploy specifically around your team&apos;s workflows and security boundaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SOLUTION_BLUEPRINTS.map((bp, idx) => (
              <div
                key={bp.solution}
                className={`bg-[#0B1A24] border border-[#F3EEE4]/14 hover:border-[#E8900C]/65 transition-colors p-5 flex flex-col justify-between gap-4 ${idx % 2 === 0 ? "arch-box-a" : "arch-box-b"}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-[#D9B878]">
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] font-medium px-2.5 py-0.5 bg-[#E8900C]/12 text-[#D9B878] border border-[#D9B878]/30 rounded-full">
                      For {bp.targetCustomer}
                    </span>
                  </div>
                  <h5 className="font-semibold tracking-tight text-lg text-[#F3EEE4] leading-snug">
                    {bp.solution}
                  </h5>
                  <p className="text-xs text-[#AEB4B8] leading-relaxed">
                    {bp.focus}
                  </p>
                </div>

                <a
                  href={`https://wa.me/917432934247?text=${encodeURIComponent(
                    `Hi Tessimo Technology, I want to discuss a custom ${bp.solution} build for ${bp.targetCustomer}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between pt-3 border-t border-[#F3EEE4]/10 text-[10px] caps text-[#2DD4BF] hover:text-[#E8900C] transition-colors"
                >
                  <span>Custom Build Inquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 6. SIGNATURE THESIS FOOTER BAR */}
        <div className="border-t-2 border-b-2 border-[#D9B878]/35 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#2DD4BF] shrink-0" />
            <p className="caps text-[10.5px] sm:text-xs tracking-[0.18em] text-[#F3EEE4] font-semibold">
              TESSIMO TECHNOLOGY · BEYOND SOFTWARE. INTO INTELLIGENCE.
            </p>
          </div>
          <span className="caps text-[10px] text-[#D9B878]">
            100% Custom IP Handover · Direct Engineering Access
          </span>
        </div>
      </div>
    </section>
  );
}
