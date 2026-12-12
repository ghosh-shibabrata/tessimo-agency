"use client";

import React, { useState, useRef } from "react";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { ArrowUpRight } from "lucide-react";

interface PackageTicket {
  id: string;
  num: string;
  title: string;
  timeline: string;
  badge: string;
  desc: string;
  scopeNote: string;
  colorClass: string;
  stubBorder: string;
  tagBg: string;
}

const PACKAGE_TICKETS: PackageTicket[] = [
  {
    id: "web-software",
    num: "01",
    title: "Web & Software Flagship",
    timeline: "1–3 Weeks",
    badge: "Core Practice",
    desc: "Custom business web applications, SaaS platforms, admin dashboards, e-commerce (Custom, Shopify & WordPress), and scalable REST APIs with full IP ownership.",
    scopeNote: "Custom Quote • Architecture Scope",
    colorClass: "bg-[#0B1A24] text-[#F3EEE4]",
    stubBorder: "border-[#F3EEE4]/35",
    tagBg: "bg-black/25",
  },
  {
    id: "ai-rag-systems",
    num: "02",
    title: "AI Agents & RAG Systems",
    timeline: "1–2 Weeks",
    badge: "Recommended",
    desc: "Custom AI agents, RAG-based internal knowledge assistants, 24/7 AI customer support, and intelligent document processing grounded on your company data.",
    scopeNote: "Tailored AI Implementation",
    colorClass: "bg-[#E8900C] text-[#0B1A24]",
    stubBorder: "border-[#0B1A24]/30",
    tagBg: "bg-[#0B1A24]/15",
  },
  {
    id: "automation-crm",
    num: "03",
    title: "Business & CRM Automation",
    timeline: "5–10 Days",
    badge: "24/7 Autopilot",
    desc: "End-to-end workflow automation linking WhatsApp Business AI, CRM pipelines, automated booking, email triggers, and structured data routing.",
    scopeNote: "Custom Quote • Workflow Scope",
    colorClass: "bg-[#12609C] text-[#F3EEE4]",
    stubBorder: "border-[#F3EEE4]/35",
    tagBg: "bg-black/25",
  },
  {
    id: "cloud-apps-retainer",
    num: "04",
    title: "Mobile, Cloud & Retainers",
    timeline: "Monthly / Sprint",
    badge: "Continuous Ops",
    desc: "Android/iOS cross-platform apps, database & CI/CD cloud architecture, plus monthly maintenance, AI agent monitoring, optimization, and feature sprints.",
    scopeNote: "Retainer or Sprint Engagement",
    colorClass: "bg-[#D9B878] text-[#0B1A24]",
    stubBorder: "border-[#0B1A24]/30",
    tagBg: "bg-[#0B1A24]/15",
  },
];

interface IndustryStrip {
  id: string;
  num: string;
  name: string;
  category: string;
  problem: string;
  solution: string;
  bg: string;
  accent: string;
}

const INDUSTRY_STRIPS: IndustryStrip[] = [
  {
    id: "clinics",
    num: "01",
    name: "Private Clinics",
    category: "Dental, Aesthetics & Healthcare",
    problem: "Missed patient inquiries after clinic hours & slow phone scheduling.",
    solution: "24/7 WhatsApp triage AI + instant appointment slot booking.",
    bg: "#0B1A24",
    accent: "#E8900C",
  },
  {
    id: "realestate",
    num: "02",
    name: "Real Estate",
    category: "Developers & Luxury Brokers",
    problem: "Unqualified property inquiries wasting sales team call hours.",
    solution: "Automated buyer qualification + instant site-visit calendar sync.",
    bg: "#12609C",
    accent: "#D9B878",
  },
  {
    id: "consultancies",
    num: "03",
    name: "B2B Agencies",
    category: "Consultancies & Advisory Firms",
    problem: "Outdated brochure websites failing to establish premium authority.",
    solution: "Editorial Next.js flagship + automated client onboarding brief.",
    bg: "#182936",
    accent: "#E8900C",
  },
  {
    id: "ecommerce",
    num: "04",
    name: "High-Ticket Brands",
    category: "Bespoke D2C & Boutiques",
    problem: "Sluggish template themes hurting mobile checkout conversions.",
    solution: "Sub-second custom storefronts + instant WhatsApp order concierge.",
    bg: "#2A1F10",
    accent: "#D9B878",
  },
  {
    id: "founders",
    num: "05",
    name: "Service Founders",
    category: "Coaches, Studios & Experts",
    problem: "Manual back-and-forth DMs to book discovery consultations.",
    solution: "One-tap WhatsApp intake routed directly into Google Calendar.",
    bg: "#0D3B4C",
    accent: "#E8900C",
  },
];

export function PackagesIndustriesSection() {
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3]);
  const [activeStrip, setActiveStrip] = useState<string>("clinics");
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartX = useRef<number>(0);

  const nextTicket = () => {
    setOrder((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a")) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(dragOffset) > 65 || Math.abs(dragOffset) < 6) {
      nextTicket();
    }
    setDragOffset(0);
  };

  return (
    <section
      id="packages"
      className="sec bg-[#F3EEE4] text-[#0B1A24] py-[clamp(96px,11vw,160px)]"
    >
      <div className="wrap space-y-24 sm:space-y-32">
        {/* =================================================================
            PART A: PERFORATED TICKET STACK (ENGAGEMENT PACKAGES — NO PRICES)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-center">
          <div>
            <div className="eyebrow caps text-[#7A5A1E]">
              III · Engagement Packages
            </div>
            <SplitHeadline
              text="Tailored engineering,"
              emText="zero guesswork."
              className="big text-[#0B1A24]"
            />
            <p className="lede text-[#3A4852] mt-6">
              We do not sell generic off-the-shelf site templates because every business requires its own architecture across software, AI agents, automations, and ongoing maintenance. Swipe the engagement stack to inspect how we scope projects and retainers.
            </p>
            <div className="flex flex-wrap gap-3 mt-9">
              <button
                type="button"
                onClick={nextTicket}
                className="btn-ed btn-ink caps"
              >
                <span>Next package</span>
                <span className="ar">→</span>
              </button>
              <a
                href="https://wa.me/917432934247?text=Hi%20Tessimo%2C%20I%27d%20like%20a%20custom%20quote%20for%20my%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ed btn-solid caps"
              >
                <span>Quote on WhatsApp</span>
                <span className="ar">→</span>
              </a>
            </div>
          </div>

          {/* Swipeable Perforated Ticket Stack */}
          <div className="relative">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative h-[340px] sm:h-[380px] select-none cursor-grab active:cursor-grabbing touch-pan-y"
            >
              {order.map((ticketIdx, stackPos) => {
                const ticket = PACKAGE_TICKETS[ticketIdx];
                const isTop = stackPos === 0;
                const translateY = stackPos * 12;
                const translateX = isTop ? dragOffset : 0;
                const scale = 1 - stackPos * 0.04;
                const rotate = isTop
                  ? dragOffset * 0.04
                  : stackPos % 2 === 1
                  ? 1.8
                  : -1.4;
                const zIndex = PACKAGE_TICKETS.length - stackPos;
                const opacity = stackPos > 3 ? 0 : 1 - stackPos * 0.14;

                return (
                  <article
                    key={ticket.id}
                    style={{
                      transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                      zIndex,
                      opacity,
                      transition: isTop && isDragging ? "none" : "transform 0.5s var(--out), opacity 0.4s",
                    }}
                    className={`ticket-mask absolute inset-0 grid grid-cols-1 sm:grid-cols-[30%_70%] shadow-[0_24px_50px_-16px_rgba(11,26,36,0.35)] ${ticket.colorClass}`}
                  >
                    {/* Left Stub */}
                    <div
                      className={`hidden sm:flex flex-col justify-between p-6 border-r-2 border-dashed ${ticket.stubBorder}`}
                    >
                      <span className="caps opacity-80">TIER</span>
                      <b className="d text-[clamp(60px,5.5vw,90px)] leading-[0.85]">
                        {ticket.num}
                      </b>
                      <span className="caps text-[10px] opacity-80">
                        {ticket.timeline}
                      </span>
                    </div>

                    {/* Right Main Ticket Body */}
                    <div className="p-5 sm:p-8 flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`caps px-2.5 py-1 text-[9.5px] sm:text-[10px] ${ticket.tagBg}`}>
                          {ticket.badge}
                        </span>
                        <span className="caps text-[9.5px] sm:text-[10px] opacity-80">
                          {isTop ? "Tap to cycle →" : ticket.timeline}
                        </span>
                      </div>

                      <div>
                        <h3 className="d text-xl sm:text-4xl leading-tight mb-2 sm:mb-3">
                          {ticket.title}
                        </h3>
                        <p className="text-xs sm:text-base opacity-90 leading-relaxed">
                          {ticket.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-3 border-t border-current/15">
                        <span className="caps text-[10px] font-bold">
                          {ticket.scopeNote}
                        </span>
                        <a
                          href="#contact"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 caps text-[10px] underline underline-offset-4"
                        >
                          <span>Select</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-between gap-2 caps text-[#5E676E]">
              <span>100% Intellectual Property Ownership</span>
              <span>
                {PACKAGE_TICKETS[order[0]].num} / 0{PACKAGE_TICKETS.length}
              </span>
            </div>
          </div>
        </div>

        {/* =================================================================
            PART B: EXPANDABLE INDUSTRY STRIPS ("WHO WE HELP")
           ================================================================= */}
        <div id="industries" className="scroll-mt-24 sm:scroll-mt-28 space-y-10 pt-8 border-t border-[#D5CBB8]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="eyebrow caps text-[#7A5A1E]">
                III.B · Who We Help
              </div>
              <SplitHeadline
                text="Industries built for"
                emText="high-value clients."
                className="big text-[#0B1A24]"
              />
            </div>
            <p className="lede text-[#3A4852]">
              If your business relies on booked appointments, qualified inquiries, or authoritative brand trust, Tessimo removes the digital friction holding your pipeline back.
            </p>
          </div>

          {/* Tall Interactive Accordion Strips (Exact rgrid replica) */}
          <div className="strip-grid">
            {INDUSTRY_STRIPS.map((strip, idx) => {
              const isActive = activeStrip === strip.id;
              return (
                <div
                  key={strip.id}
                  onMouseEnter={() => setActiveStrip(strip.id)}
                  onClick={() => setActiveStrip(strip.id)}
                  style={{ backgroundColor: strip.bg }}
                  className={`strip-tile p-6 flex flex-col justify-between cursor-pointer ${idx % 2 === 0 ? "arch-box-a" : "arch-box-b"} ${
                    isActive ? "active" : ""
                  }`}
                >
                  {/* Top Row */}
                  <div className="flex items-center justify-between caps text-[#F3EEE4]/70">
                    <span style={{ color: strip.accent }}>{strip.num}</span>
                    <span className="text-[10px]">{isActive ? "Active Focus" : "Hover"}</span>
                  </div>

                  {/* Vertical Label when collapsed on Desktop */}
                  {!isActive && (
                    <b
                      className="hidden lg:block d text-3xl text-[#F3EEE4]/80 self-center whitespace-nowrap"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      {strip.name}
                    </b>
                  )}

                  {/* Expanded Body */}
                  <div
                    className={`space-y-3 transition-opacity duration-300 ${
                      isActive ? "block opacity-100" : "block lg:hidden lg:opacity-0 lg:pointer-events-none"
                    }`}
                  >
                    <span className="caps block" style={{ color: strip.accent }}>
                      {strip.category}
                    </span>
                    <h4 className="d text-3xl sm:text-4xl text-[#F3EEE4] leading-none">
                      {strip.name}
                    </h4>
                    <div className="space-y-2 pt-2 border-t border-[#F3EEE4]/15 text-sm">
                      <p className="text-[#CFC8BB]">
                        <strong className="text-[#F3EEE4]">Bottleneck:</strong> {strip.problem}
                      </p>
                      <p className="text-[#D9B878]">
                        <strong>Tessimo Fix:</strong> {strip.solution}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
