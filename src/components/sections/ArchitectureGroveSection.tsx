"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { TessimoIcon } from "@/components/brand/TessimoIcon";
import { GlobalCoreGlobe } from "@/components/brand/GlobalCoreGlobe";
import {
  Code2,
  BrainCircuit,
  Workflow,
  Smartphone,
  ServerCog,
  Compass,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

interface SystemNode {
  id: string;
  label: string;
  sub: string;
  tip: string;
  layer: "software" | "ai" | "automation";
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SYSTEM_NODES: SystemNode[] = [
  {
    id: "software",
    label: "Web & SaaS",
    sub: "Custom Software",
    tip: "APIs & Platforms",
    layer: "software",
    detail: "Custom web apps, multi-tenant SaaS platforms, admin dashboards, and REST/GraphQL APIs engineered with clean ownership.",
    icon: Code2,
  },
  {
    id: "ai-rag",
    label: "AI & RAG Core",
    sub: "Agents & Docs",
    tip: "Grounded Reasoning",
    layer: "ai",
    detail: "Custom AI agents, RAG knowledge assistants, document processing pipelines, and 24/7 AI support trained strictly on your data.",
    icon: BrainCircuit,
  },
  {
    id: "automation",
    label: "Automation",
    sub: "WhatsApp & CRM",
    tip: "Zero Manual Work",
    layer: "automation",
    detail: "End-to-end WhatsApp Business, CRM, email, lead routing, and automated booking workflows orchestrated around the clock.",
    icon: Workflow,
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    sub: "iOS & Android",
    tip: "Cross-Platform",
    layer: "software",
    detail: "Responsive Android, iOS, and cross-platform business applications synced directly to your backend APIs.",
    icon: Smartphone,
  },
  {
    id: "cloud",
    label: "Cloud & Infra",
    sub: "DB & CI/CD",
    tip: "99.9% Uptime Ops",
    layer: "software",
    detail: "Scalable database architecture, hardened server provisioning, automated CI/CD releases, and API infrastructure.",
    icon: ServerCog,
  },
  {
    id: "uiux",
    label: "Product UI/UX",
    sub: "Design Systems",
    tip: "Figma & Prototypes",
    layer: "software",
    detail: "Interactive SaaS product design, component design systems, website redesigns, and pre-build product consulting.",
    icon: Compass,
  },
  {
    id: "ownership",
    label: "100% IP Rights",
    sub: "Full Codebase",
    tip: "Zero Lock-In",
    layer: "ai",
    detail: "Every GitHub repository, AI prompt logic, database schema, and cloud configuration transfers 100% to your company.",
    icon: ShieldCheck,
  },
  {
    id: "retainer",
    label: "Managed Care",
    sub: "AI & App Ops",
    tip: "< 2 Hr Eng SLA",
    layer: "automation",
    detail: "Recurring maintenance, AI agent monitoring, performance tuning, cloud security, and monthly feature enhancements.",
    icon: RefreshCw,
  },
];

const ENGINE_LAYERS = [
  {
    id: "software" as const,
    num: "01",
    name: "Software & Cloud",
    sub: "Web, SaaS, Mobile & APIs",
    accent: "#2DD4BF",
  },
  {
    id: "ai" as const,
    num: "02",
    name: "AI & RAG Core",
    sub: "Custom Agents & Knowledge",
    accent: "#E8900C",
  },
  {
    id: "automation" as const,
    num: "03",
    name: "Workflow Bus",
    sub: "WhatsApp, CRM & Bookings",
    accent: "#D9B878",
  },
];

const REEL_CARDS = [
  { num: "01", title: "Custom Software & SaaS", tag: "Web Apps · APIs · Dashboards", bg: "#0B1A24", fg: "#F3EEE4", accent: "#E8900C" },
  { num: "02", title: "AI Agents & RAG Systems", tag: "Grounded Support · Document AI", bg: "#E8900C", fg: "#0B1A24", accent: "#0B1A24" },
  { num: "03", title: "Business & CRM Automation", tag: "WhatsApp AI · Lead Routing", bg: "#12609C", fg: "#F3EEE4", accent: "#D9B878" },
  { num: "04", title: "Mobile Apps & Cloud Ops", tag: "iOS / Android · CI/CD Infra", bg: "#EAE3D5", fg: "#0B1A24", accent: "#12609C" },
  { num: "05", title: "100% Source IP Ownership", tag: "GitHub Handover · No Lock-In", bg: "#060708", fg: "#F3EEE4", accent: "#2DD4BF" },
];

export function ArchitectureGroveSection() {
  const [activeLayer, setActiveLayer] = useState<"all" | "software" | "ai" | "automation">("all");
  const [selectedNodeId, setSelectedNodeId] = useState<string>("ai-rag");
  const [corePulsing, setCorePulsing] = useState(false);
  const nodesGridRef = useRef<HTMLDivElement>(null);

  const selectedNode =
    SYSTEM_NODES.find((n) => n.id === selectedNodeId) || SYSTEM_NODES[1];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (nodesGridRef.current) {
        gsap.from(nodesGridRef.current.children, {
          y: 16,
          duration: 0.55,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: nodesGridRef.current,
            start: "top 90%",
            once: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const triggerCorePulse = () => {
    setCorePulsing(true);
    setActiveLayer((prev) =>
      prev === "all" ? "ai" : prev === "ai" ? "software" : prev === "software" ? "automation" : "all"
    );
    window.setTimeout(() => setCorePulsing(false), 650);
  };

  return (
    <>
      {/* =================================================================
          CHAPTER I: SYSTEM ARCHITECTURE (Deep Midnight Ink #0B1A24)
         ================================================================= */}
      <section
        id="architecture"
        className="sec bg-[#0B1A24] text-[#F3EEE4] py-[clamp(96px,11vw,156px)]"
      >
        <div className="wrap grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-10 lg:gap-14 items-center">
          {/* Left Engineering Narrative + Live Selected Telemetry */}
          <div>
            <div className="eyebrow caps text-[#2DD4BF]">
              I · System Architecture
            </div>

            <SplitHeadline
              text="Intelligent software."
              emText="Autonomous workflows."
              className="big text-[#F3EEE4] [&_em]:text-[#E8900C]"
            />

            <p className="lede text-[#C9C4B9] mt-6">
              Tessimo Technology is an AI and Software Engineering Company. We unite custom full-stack software, RAG AI agents, cloud infrastructure, and operational automations inside one connected client architecture.
            </p>

            {/* 3 Factual Engineering Metrics */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-9 max-w-[540px]">
              <div className="border-t-2 border-[#E8900C] pt-3.5">
                <b className="d block text-[clamp(28px,3vw,44px)] text-[#F3EEE4]">
                  06
                </b>
                <span className="caps block mt-1.5 text-[#AEB4B8]">
                  Core Practices
                </span>
              </div>

              <div className="border-t-2 border-[#2DD4BF] pt-3.5">
                <b className="d block text-[clamp(28px,3vw,44px)] text-[#F3EEE4]">
                  24/7
                </b>
                <span className="caps block mt-1.5 text-[#AEB4B8]">
                  AI &amp; Ops Runtime
                </span>
              </div>

              <div className="border-t-2 border-[#D9B878] pt-3.5">
                <b className="d block text-[clamp(28px,3vw,44px)] text-[#F3EEE4]">
                  100%
                </b>
                <span className="caps block mt-1.5 text-[#AEB4B8]">
                  IP Ownership
                </span>
              </div>
            </div>

            {/* Live Selected Layer Overview */}
            <div className="mt-8 border border-[#D9B878]/30 bg-[#08131B] arch-box-b p-4 sm:p-5 space-y-2 transition-all">
              <div className="flex items-center justify-between gap-2">
                <span className="caps text-[9.5px] text-[#2DD4BF]">
                  Selected Capability
                </span>
                <span className="caps text-[9px] text-[#D9B878]/85">
                  {selectedNode.sub} · {selectedNode.tip}
                </span>
              </div>
              <b className="font-semibold tracking-tight text-lg sm:text-xl text-[#F3EEE4] block">
                {selectedNode.label}
              </b>
              <p className="text-xs sm:text-sm text-[#AEB4B8] leading-relaxed">
                {selectedNode.detail}
              </p>
            </div>
          </div>

          {/* Right Column: Live Animated System Topology */}
          <div className="space-y-4">
            <div className="relative border border-[#D9B878]/30 bg-[#061017] arch-panel-lg p-5 sm:p-7 overflow-hidden">
              {/* Subtle Architectural Dot Backdrop inside Topology */}
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(rgba(217, 184, 120, 0.25) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
                aria-hidden="true"
              />

              {/* Top Layer Filter Triad */}
              <div className="relative z-10 border border-[#D9B878]/25 bg-[#0B1A24]/95 arch-box-a p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="caps text-[9.5px] text-[#D9B878]">
                    Core Stack Layers
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveLayer("all")}
                    className={`caps text-[9px] px-2.5 py-0.5 border cursor-pointer transition-colors ${
                      activeLayer === "all"
                        ? "border-[#2DD4BF] text-[#2DD4BF] bg-[#2DD4BF]/10"
                        : "border-[#F3EEE4]/15 text-[#AEB4B8] hover:text-[#F3EEE4]"
                    }`}
                  >
                    All Layers
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {ENGINE_LAYERS.map((layer, idx) => {
                    const isFocused = activeLayer === layer.id;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() =>
                          setActiveLayer((prev) => (prev === layer.id ? "all" : layer.id))
                        }
                        className={`p-3 text-left border transition-all cursor-pointer ${idx % 2 === 0 ? "arch-sub" : "arch-box-b"} ${
                          isFocused
                            ? "border-[#E8900C] bg-[#E8900C]/12 shadow-[0_0_20px_rgba(232,144,12,0.16)]"
                            : "border-[#F3EEE4]/12 bg-[#08131B] hover:border-[#D9B878]/45"
                        }`}
                      >
                        <span className="caps text-[9px] block mb-1" style={{ color: layer.accent }}>
                          {layer.num} · Pillar
                        </span>
                        <b className="font-semibold tracking-tight text-sm sm:text-base text-[#F3EEE4] block leading-snug">
                          {layer.name}
                        </b>
                        <span className="text-[11px] text-[#AEB4B8] block mt-0.5">
                          {layer.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated SVG Signal Bus Top -> Central Core -> 8 Nodes */}
              <div className="relative z-10 flex flex-col items-center justify-center py-6 sm:py-7">
                <svg
                  className="hidden sm:block absolute inset-x-0 top-0 w-full h-full pointer-events-none"
                  viewBox="0 0 600 180"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {/* Top incoming traces to central core (300, 90) */}
                  <path
                    d="M 100 0 C 100 45, 270 40, 300 72"
                    fill="none"
                    stroke="#2DD4BF"
                    strokeOpacity={activeLayer === "all" || activeLayer === "software" ? "0.6" : "0.15"}
                    strokeWidth="1.5"
                    className="circuit-stream"
                  />
                  <path
                    d="M 300 0 L 300 70"
                    fill="none"
                    stroke="#E8900C"
                    strokeOpacity={activeLayer === "all" || activeLayer === "ai" ? "0.75" : "0.18"}
                    strokeWidth="1.7"
                    className="circuit-stream"
                  />
                  <path
                    d="M 500 0 C 500 45, 330 40, 300 72"
                    fill="none"
                    stroke="#D9B878"
                    strokeOpacity={activeLayer === "all" || activeLayer === "automation" ? "0.6" : "0.15"}
                    strokeWidth="1.5"
                    className="circuit-stream"
                  />

                  {/* Bottom outgoing traces from core (300, 110) to 4 columns */}
                  <path
                    d="M 300 110 C 260 142, 75 135, 75 180"
                    fill="none"
                    stroke="#2DD4BF"
                    strokeOpacity="0.45"
                    strokeWidth="1.4"
                    className="circuit-stream"
                  />
                  <path
                    d="M 300 110 C 285 145, 225 142, 225 180"
                    fill="none"
                    stroke="#E8900C"
                    strokeOpacity="0.5"
                    strokeWidth="1.4"
                    className="circuit-stream"
                  />
                  <path
                    d="M 300 110 C 315 145, 375 142, 375 180"
                    fill="none"
                    stroke="#D9B878"
                    strokeOpacity="0.45"
                    strokeWidth="1.4"
                    className="circuit-stream"
                  />
                  <path
                    d="M 300 110 C 340 142, 525 135, 525 180"
                    fill="none"
                    stroke="#2DD4BF"
                    strokeOpacity="0.45"
                    strokeWidth="1.4"
                    className="circuit-stream"
                  />
                </svg>

                {/* Central Orbiting Engineering Core Button */}
                <button
                  type="button"
                  onClick={triggerCorePulse}
                  className={`group relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#D9B878] bg-gradient-to-br from-[#102938] to-[#07131B] flex items-center justify-center transition-all duration-500 cursor-pointer ${
                    corePulsing
                      ? "scale-110 shadow-[0_0_64px_rgba(45,212,191,0.55)]"
                      : "shadow-[0_0_40px_rgba(232,144,12,0.22)] hover:shadow-[0_0_56px_rgba(45,212,191,0.38)]"
                  }`}
                  aria-label="Tessimo Engineering Core. Click to cycle architecture layer."
                >
                  <span
                    className="absolute -inset-3 rounded-full border border-dashed border-[#2DD4BF]/35 animate-spin pointer-events-none"
                    style={{ animationDuration: "24s" }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute inset-1 rounded-full border border-[#3776AB]/45 pointer-events-none"
                    aria-hidden="true"
                  />
                  <GlobalCoreGlobe pulsing={corePulsing} />
                </button>
                <span className="caps text-[9.5px] text-[#D9B878] bg-[#061017] px-3 py-1 border border-[#D9B878]/25 mt-3 text-center">
                  Global Client Core · US · EU · MENA · APAC · Tap
                </span>
              </div>

              {/* 8 Connected Engineering Capability Nodes */}
              <div
                ref={nodesGridRef}
                className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-[#D9B878]/20"
              >
                {SYSTEM_NODES.map((node, idx) => {
                  const isSelected = selectedNode.id === node.id;
                  const layerMatches = activeLayer === "all" || activeLayer === node.layer;
                  const NodeIcon = node.icon;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setSelectedNodeId(node.id)}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`p-3.5 text-left border transition-all duration-300 cursor-pointer ${idx % 2 === 0 ? "arch-sub" : "arch-box-b"} ${
                        isSelected
                          ? "border-[#2DD4BF] bg-[#2DD4BF]/10 -translate-y-0.5"
                          : layerMatches
                            ? "border-[#F3EEE4]/14 bg-[#0B1A24] hover:border-[#D9B878]/55"
                            : "border-[#F3EEE4]/5 bg-[#08131B]/60 opacity-45 hover:opacity-90"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <NodeIcon
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? "text-[#2DD4BF]" : "text-[#D9B878]"
                          }`}
                        />
                        <span className="font-mono text-[10px] text-[#8E969C]">
                          0{idx + 1}
                        </span>
                      </div>
                      <b className="font-semibold tracking-tight text-sm text-[#F3EEE4] block leading-snug">
                        {node.label}
                      </b>
                      <span className="text-[11px] text-[#AEB4B8] block mt-0.5">
                        {node.sub}
                      </span>
                      <span
                        className={`block mt-2 text-[9px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                          isSelected ? "text-[#2DD4BF]" : "text-[#D9B878]/70"
                        }`}
                      >
                        {node.tip}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Dual Root Summary Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[#D9B878]/25 bg-[#08131B] arch-box-a p-4">
              <span className="caps text-[#D9B878] text-[10px]">
                Beyond Software · Into Intelligence
              </span>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="#services"
                  className="px-3.5 py-2 border border-[#F3EEE4]/15 bg-[#0B1A24] hover:border-[#2DD4BF] transition-colors flex items-center gap-2.5"
                >
                  <b className="d text-sm text-[#2DD4BF]">06 Practices</b>
                  <span className="text-xs text-[#AEB4B8]">Auto-Swap Deck</span>
                </a>
                <a
                  href="#capabilities"
                  className="px-3.5 py-2 border border-[#F3EEE4]/15 bg-[#0B1A24] hover:border-[#E8900C] transition-colors flex items-center gap-2.5"
                >
                  <b className="d text-sm text-[#E8900C]">08 Pillars</b>
                  <span className="text-xs text-[#AEB4B8]">Interactive Arena</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          HORIZONTAL SLOW-MOTION CONTINUOUS SHOWCASE STRIP
         ================================================================= */}
      <section
        className="relative bg-[#F3EEE4] text-[#0B1A24] py-20 sm:py-28 overflow-hidden border-t border-[#D5CBB8]"
        aria-label="Platform capabilities in slow motion"
      >
        <div className="flex flex-nowrap w-max gap-6 pr-6 animate-marquee-slowmo">
          {[...REEL_CARDS, ...REEL_CARDS].map((card, idx) => {
            const isClone = idx >= REEL_CARDS.length;
            return (
              <figure
                key={`${card.num}-${idx}`}
                aria-hidden={isClone}
                className="w-[290px] sm:w-[360px] h-[220px] sm:h-[260px] rounded-tl-[26px] rounded-br-[26px] p-7 flex flex-col justify-between shrink-0 border border-[#0B1A24]/15 shadow-sm transition-transform duration-300 hover:-translate-y-1"
                style={{ backgroundColor: card.bg, color: card.fg }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="caps"
                    style={{ color: card.accent }}
                  >
                    {card.num} // SYSTEM
                  </span>
                  <TessimoIcon size={20} variant={card.bg === "#0B1A24" || card.bg === "#060708" ? "teal" : "solid"} />
                </div>
                <div>
                  <h3 className="d text-2xl sm:text-3xl leading-[1.02]">
                    {card.title}
                  </h3>
                  <figcaption className="caps mt-3 opacity-75">
                    {card.tag}
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>

        <div className="wrap mt-12">
          <p className="d text-[clamp(36px,5.2vw,84px)] text-[#0B1A24] leading-[0.95]">
            Systems engineered <em className="text-[#E8900C]">to run quietly.</em>
          </p>
        </div>
      </section>
    </>
  );
}
