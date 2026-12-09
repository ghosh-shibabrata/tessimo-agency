"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { TessimoIcon } from "@/components/brand/TessimoIcon";

interface SystemNode {
  id: string;
  label: string;
  sub: string;
  tip: string;
  angle: number; // degrees around seal
}

const SYSTEM_NODES: SystemNode[] = [
  { id: "nextjs", label: "Next.js 16", sub: "Frontend Engine", tip: "Sub-second edge rendering", angle: 205 },
  { id: "whatsapp", label: "WhatsApp AI", sub: "Instant Replies", tip: "24/7 lead qualification", angle: 235 },
  { id: "calendar", label: "Cal.com Sync", sub: "Auto Booking", tip: "Direct slot scheduling", angle: 265 },
  { id: "crm", label: "CRM Sync", sub: "HubSpot / Sheets", tip: "Zero manual data entry", angle: 295 },
  { id: "seo", label: "SEO & Schema", sub: "Search Ready", tip: "Structured metadata", angle: 325 },
  { id: "mobile", label: "Mobile UI", sub: "Touch First", tip: "Built for 90% phone users", angle: 165 },
  { id: "security", label: "100% IP", sub: "Full Ownership", tip: "Zero vendor lock-in", angle: 15 },
  { id: "support", label: "< 2 Hr SLA", sub: "Founder Direct", tip: "Direct architect access", angle: 35 },
];

const REEL_CARDS = [
  { num: "01", title: "Sub-Second Edge Speed", tag: "Next.js 16 • App Router", bg: "#0B1A24", fg: "#F3EEE4", accent: "#E8900C" },
  { num: "02", title: "24/7 WhatsApp Qualification", tag: "Instant Client Routing", bg: "#E8900C", fg: "#0B1A24", accent: "#0B1A24" },
  { num: "03", title: "Automated Calendar Booking", tag: "Cal.com & Google Meet", bg: "#12609C", fg: "#F3EEE4", accent: "#D9B878" },
  { num: "04", title: "Zero-Friction CRM Pipelines", tag: "HubSpot • Notion • Sheets", bg: "#EAE3D5", fg: "#0B1A24", accent: "#12609C" },
  { num: "05", title: "100% Source Code Ownership", tag: "GitHub Handover • No Lock-In", bg: "#060708", fg: "#F3EEE4", accent: "#E8900C" },
];

export function ArchitectureGroveSection() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [sealFlipped, setSealFlipped] = useState(false);
  const reelRowRef = useRef<HTMLDivElement>(null);
  const nodesGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (nodesGridRef.current) {
        gsap.from(nodesGridRef.current.children, {
          y: 20,
          duration: 0.6,
          stagger: 0.05,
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

  // Subtle horizontal scroll drift on the reel strip
  useEffect(() => {
    const onScroll = () => {
      const row = reelRowRef.current;
      if (!row) return;
      const rect = row.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const shift = (progress - 0.5) * -140;
        row.style.transform = `translate3d(${shift}px, 0, 0)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* =================================================================
          CHAPTER I: OUR ARCHITECTURE (Deep Midnight Ink #0B1A24)
         ================================================================= */}
      <section
        id="architecture"
        className="sec bg-[#0B1A24] text-[#F3EEE4] py-[clamp(96px,11vw,160px)]"
      >
        <div className="wrap grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          {/* Left Narrative */}
          <div>
            <div className="eyebrow caps text-[#D9B878]">
              I · Our Architecture
            </div>

            <SplitHeadline
              text="Engineered websites."
              emText="Autonomous workflows."
              className="big text-[#F3EEE4] [&_em]:text-[#E8900C]"
            />

            <p className="lede text-[#C9C4B9] mt-7">
              Tessimo is your dedicated technical partner for digital architecture and AI automation. We replace disconnected tools and slow brochure templates with unified systems that capture, qualify, and book clients cleanly.
            </p>

            {/* 3 Factual Architecture Specs (No mock numbers) */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-10 max-w-[560px]">
              <div className="border-t-2 border-[#E8900C] pt-3.5">
                <b className="d block text-[clamp(30px,3vw,46px)] text-[#F3EEE4]">
                  02
                </b>
                <span className="caps block mt-2 text-[#AEB4B8]">
                  Core Disciplines
                </span>
              </div>

              <div className="border-t-2 border-[#E8900C] pt-3.5">
                <b className="d block text-[clamp(30px,3vw,46px)] text-[#F3EEE4]">
                  24/7
                </b>
                <span className="caps block mt-2 text-[#AEB4B8]">
                  Automated Intake
                </span>
              </div>

              <div className="border-t-2 border-[#E8900C] pt-3.5">
                <b className="d block text-[clamp(30px,3vw,46px)] text-[#F3EEE4]">
                  100%
                </b>
                <span className="caps block mt-2 text-[#AEB4B8]">
                  IP Ownership
                </span>
              </div>
            </div>

            <p className="mt-8 text-[12px] text-[#8E969C] font-medium">
              The central emblem anchors your digital flagship, while every root connects directly to a live automation layer. Hover any node to inspect.
            </p>
          </div>

          {/* Right Column: Interactive Architecture Grove */}
          <div className="space-y-6">
            <div className="relative rounded-none border border-[#D9B878]/25 bg-[#08131B] p-6 sm:p-8 overflow-hidden">
              {/* Top Canopy Strip */}
              <div className="border border-[#D9B878]/30 bg-[#0B1A24] p-4 sm:p-5 mb-8">
                <span className="caps text-[#D9B878] block mb-3">
                  CORE ENGINE · TESSIMO STACK
                </span>
                <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                  <div className="p-2 sm:p-2.5 border border-[#F3EEE4]/10 bg-[#08131B]">
                    <b className="d text-sm sm:text-base text-[#F3EEE4] block">
                      Web UI
                    </b>
                    <span className="text-[10px] caps text-[#AEB4B8]">
                      Next.js 16
                    </span>
                  </div>
                  <div className="p-2.5 border border-[#E8900C]/40 bg-[#08131B]">
                    <b className="d text-sm sm:text-base text-[#E8900C] block">
                      AI Agent
                    </b>
                    <span className="text-[10px] caps text-[#AEB4B8]">
                      Qualification
                    </span>
                  </div>
                  <div className="p-2.5 border border-[#F3EEE4]/10 bg-[#08131B]">
                    <b className="d text-sm sm:text-base text-[#F3EEE4] block">
                      Workflows
                    </b>
                    <span className="text-[10px] caps text-[#AEB4B8]">
                      WhatsApp &amp; CRM
                    </span>
                  </div>
                </div>
              </div>

              {/* Center Interactive Gold Medal Seal */}
              <div className="flex flex-col items-center justify-center my-6 relative z-10">
                <button
                  type="button"
                  onClick={() => setSealFlipped((p) => !p)}
                  className="group relative w-32 h-32 rounded-full border-2 border-[#D9B878] bg-gradient-to-br from-[#132C3C] to-[#08131B] flex items-center justify-center shadow-[0_0_50px_rgba(232,144,12,0.2)] transition-transform duration-700 cursor-pointer"
                  style={{
                    transform: sealFlipped ? "rotateY(360deg) scale(1.06)" : "rotateY(0deg)",
                  }}
                  aria-label="Tessimo Architecture Seal. Click to spin."
                >
                  <div className="absolute inset-1.5 rounded-full border border-[#D9B878]/40 pointer-events-none" />
                  <TessimoIcon size={54} variant="teal" />
                </button>
                <span className="caps text-[10px] text-[#D9B878]/80 mt-3">
                  Unified Client Core · Tap emblem
                </span>
              </div>

              {/* 8 Radiating Architecture Root Nodes */}
              <div
                ref={nodesGridRef}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#D9B878]/20"
              >
                {SYSTEM_NODES.map((node) => {
                  const active = hoveredNode === node.id;
                  return (
                    <div
                      key={node.id}
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className={`p-3 border transition-all duration-300 cursor-default ${
                        active
                          ? "border-[#E8900C] bg-[#E8900C]/10 -translate-y-1"
                          : "border-[#F3EEE4]/12 bg-[#0B1A24]"
                      }`}
                    >
                      <b className="d text-sm text-[#F3EEE4] block">
                        {node.label}
                      </b>
                      <span className="text-[11px] text-[#AEB4B8] block mt-0.5">
                        {node.sub}
                      </span>
                      <span
                        className={`block mt-2 text-[10px] font-bold tracking-[0.12em] uppercase transition-colors ${
                          active ? "text-[#E8900C]" : "text-[#D9B878]/60"
                        }`}
                      >
                        {node.tip}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Dual Root Summary Strip (exact grove-teams equivalent) */}
            <div className="flex flex-wrap items-center justify-between gap-4 border border-[#D9B878]/20 bg-[#08131B] p-4">
              <span className="caps text-[#D9B878]">Growing from one core</span>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#disciplines"
                  className="px-4 py-2 border border-[#F3EEE4]/15 bg-[#0B1A24] hover:border-[#E8900C] transition-colors flex items-center gap-3"
                >
                  <b className="d text-sm text-[#F3EEE4]">02 Disciplines</b>
                  <span className="text-xs text-[#AEB4B8]">Web &amp; AI</span>
                </a>
                <a
                  href="#capabilities"
                  className="px-4 py-2 border border-[#F3EEE4]/15 bg-[#0B1A24] hover:border-[#E8900C] transition-colors flex items-center gap-3"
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
          HORIZONTAL DRIFTING SHOWCASE STRIP (Replaces Forest Reel)
         ================================================================= */}
      <section
        className="relative bg-[#F3EEE4] text-[#0B1A24] py-20 sm:py-28 overflow-hidden border-y border-[#D5CBB8]"
        aria-label="Platform capabilities in motion"
      >
        <div
          ref={reelRowRef}
          className="flex gap-6 px-6 w-max transition-transform duration-100 ease-out will-change-transform"
        >
          {REEL_CARDS.map((card) => (
            <figure
              key={card.num}
              className="w-[290px] sm:w-[360px] h-[220px] sm:h-[260px] p-7 flex flex-col justify-between shrink-0 border border-[#0B1A24]/15 shadow-sm"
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
          ))}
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
