"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Mail, ExternalLink, RotateCw, ArrowUpRight } from "lucide-react";

interface FlipCardItem {
  id: string;
  code: string;
  num: string;
  watermark: string;
  title: string;
  subtitle: string;
  bgColor: string;
  discColor: string;
  isFounder?: boolean;
  duty: string;
  badges: string[];
}

const FLIP_CARDS: FlipCardItem[] = [
  {
    id: "founder",
    code: "FOUNDER",
    num: "01",
    watermark: "ARCHITECT",
    title: "Shibabrata Ghosh",
    subtitle: "Founder & Lead Technologist",
    bgColor: "#0B1A24",
    discColor: "#E8900C",
    isFounder: true,
    duty: "Personally leads every client build from initial system audit to production launch. Guarantees under 2-hour communication and zero junior handoffs.",
    badges: ["100% Client IP", "< 2 Hr SLA"],
  },
  {
    id: "interfaces",
    code: "WEB",
    num: "02",
    watermark: "INTERFACES",
    title: "Visual Flagships",
    subtitle: "Conversational & Editorial UI",
    bgColor: "#12609C",
    discColor: "#D9B878",
    duty: "Sub-second Next.js platforms crafted with book-grade typography and mobile-first ergonomics that establish immediate authority and convert visitors cleanly.",
    badges: ["Next.js 16", "Sub-Second Load"],
  },
  {
    id: "workflows",
    code: "AI",
    num: "03",
    watermark: "AUTONOMOUS",
    title: "24/7 Workflows",
    subtitle: "WhatsApp, Calendar & CRM",
    bgColor: "#060708",
    discColor: "#E8900C",
    duty: "Intelligent background agents that answer customer questions, qualify scope on WhatsApp and web, book calendar slots, and sync your CRM automatically.",
    badges: ["WhatsApp AI", "Auto Booking"],
  },
];

const DELIVERY_BRANCHES = [
  {
    num: "01",
    title: "Frontend & Visual Experience",
    desc: "Sub-second interfaces built for clarity, mobile ergonomics, and high conversion.",
    items: [
      { tag: "NX", name: "Next.js 16 & React 19", role: "App Router & Edge" },
      { tag: "TS", name: "TypeScript Strict", role: "Zero-fragility code" },
      { tag: "UI", name: "Editorial Design", role: "GSAP & Motion" },
      { tag: "SE", name: "SEO & Schema.org", role: "Search indexation" },
    ],
  },
  {
    num: "02",
    title: "Autonomous AI & Agents",
    desc: "Always-on customer routing, qualification, and instant scheduling.",
    items: [
      { tag: "WA", name: "WhatsApp Business AI", role: "24/7 instant chat" },
      { tag: "CL", name: "Cal.com & Google Meet", role: "Auto slot booking" },
      { tag: "LQ", name: "Lead Qualification", role: "Scope filtering" },
      { tag: "NB", name: "Instant Alerts", role: "Zero missed leads" },
    ],
  },
  {
    num: "03",
    title: "Integrations & Ownership",
    desc: "Clean data handoff across your business tools with full IP ownership.",
    items: [
      { tag: "DB", name: "HubSpot / Sheets CRM", role: "Live record sync" },
      { tag: "PM", name: "Stripe / Razorpay", role: "Optional checkout" },
      { tag: "GH", name: "100% GitHub Handover", role: "Zero vendor lock-in" },
    ],
  },
];

export function LeadershipDisciplinesSection() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const branchesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (branchesRef.current) {
        gsap.from(branchesRef.current.children, {
          y: 24,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: branchesRef.current,
            start: "top 90%",
            once: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="disciplines"
      className="sec bg-[#E8900C] text-[#0B1A24] py-[clamp(96px,11vw,160px)]"
    >
      <div className="wrap space-y-16">
        {/* Top Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="eyebrow caps text-[#0B1A24]">
              II · Leadership &amp; Disciplines
            </div>
            <SplitHeadline
              text="Built by the founder,"
              emText="up close."
              className="big text-[#0B1A24]"
            />
          </div>
          <p className="lede text-[#0B1A24]/85 font-medium">
            No bloated agency hierarchy or junior handoffs. Every platform and autonomous system is personally architected with craft. Hover or tap any card to turn it over.
          </p>
        </div>

        {/* =================================================================
            TIER 01: 3D FLIPPABLE ARCHITECT CARDS (Hover or Tap)
           ================================================================= */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-[#0B1A24]/20 pb-4">
            <div className="flex items-center gap-4">
              <span className="d text-3xl text-[#0B1A24]/50">01</span>
              <span className="caps px-2.5 py-1 bg-[#0B1A24] text-[#F3EEE4]">
                Direct Execution
              </span>
              <h3 className="d text-2xl sm:text-3xl text-[#0B1A24]">
                Leadership &amp; Core Pillars
              </h3>
            </div>
            <span className="caps text-[#0B1A24]/70">
              ↻ Hover or tap card to flip
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {FLIP_CARDS.map((card) => {
              const isFlipped = !!flippedIds[card.id];
              return (
                <article
                  key={card.id}
                  onClick={() => toggleFlip(card.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleFlip(card.id);
                    }
                  }}
                  tabIndex={0}
                  aria-label={`${card.title}, ${card.subtitle}. Click or press Enter to flip.`}
                  className={`flip-card h-[410px] sm:h-[470px] cursor-pointer ${
                    isFlipped ? "flipped" : ""
                  }`}
                >
                  <div className="flip-inner shadow-[0_24px_50px_-20px_rgba(11,26,36,0.45)]">
                    {/* FRONT FACE */}
                    <div
                      className="flip-face absolute inset-0 flex flex-col justify-between overflow-hidden border-2 border-[#0B1A24] arch-panel-lg"
                      style={{ backgroundColor: card.bgColor, color: "#F3EEE4" }}
                    >
                      {/* Top Art Zone */}
                      <div className="relative flex-1 overflow-hidden flex items-center justify-center p-6">
                        {/* Giant Watermark Behind */}
                        <span
                          className="d absolute text-[74px] sm:text-[90px] leading-none opacity-[0.07] select-none pointer-events-none tracking-tight"
                          aria-hidden="true"
                        >
                          {card.watermark}
                        </span>

                        {/* Colored Orbital Disc */}
                        <span
                          className="w-44 h-44 rounded-full opacity-90 transition-transform duration-500"
                          style={{ backgroundColor: card.discColor }}
                          aria-hidden="true"
                        />

                        {/* Concentric Ring */}
                        <span
                          className="absolute w-56 h-56 rounded-full border border-[#F3EEE4]/25 pointer-events-none"
                          aria-hidden="true"
                        />

                        {/* Portrait or Discipline Monogram */}
                        {card.isFounder ? (
                          <div className="relative z-10 w-40 h-48 overflow-hidden border-2 border-[#F3EEE4] shadow-xl bg-[#0B1A24]">
                            <Image
                              src="/images/founder.jpg"
                              alt="Shibabrata Ghosh"
                              fill
                              priority
                              sizes="180px"
                              className="object-cover object-top"
                            />
                          </div>
                        ) : (
                          <span className="d relative z-10 text-6xl text-[#0B1A24] tracking-tighter">
                            {card.code}
                          </span>
                        )}

                        {/* Top Left / Right Badges */}
                        <div className="absolute top-4 left-4 right-4 flex justify-between caps text-[#F3EEE4]/80">
                          <span>{card.code}</span>
                          <span>{card.num}</span>
                        </div>

                        {/* Flip Hint Icon */}
                        <span
                          className="absolute bottom-3 right-4 w-7 h-7 rounded-full border border-[#F3EEE4]/30 flex items-center justify-center text-[#F3EEE4]/80"
                          aria-hidden="true"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      {/* Bottom Name Plate */}
                      <div className="bg-[#F3EEE4] text-[#0B1A24] p-5 border-t-2 border-[#0B1A24]">
                        <h4 className="d text-2xl sm:text-[26px] leading-tight">
                          {card.title}
                        </h4>
                        <p className="caps text-[#5E676E] mt-1">{card.subtitle}</p>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div className="flip-face flip-back absolute inset-0 bg-[#0B1A24] text-[#F3EEE4] border-2 border-[#0B1A24] arch-panel-lg p-6 sm:p-7 flex flex-col justify-between">
                      <div className="flex justify-between caps text-[#D9B878] border-b border-[#F3EEE4]/15 pb-3">
                        <span>
                          {card.code} · {card.num}
                        </span>
                        <span>Tessimo</span>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3.5">
                          {card.isFounder ? (
                            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#D9B878] shrink-0">
                              <Image
                                src="/images/founder.jpg"
                                alt="Shibabrata Ghosh"
                                fill
                                sizes="48px"
                                className="object-cover object-top"
                              />
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-[#E8900C] text-[#0B1A24] flex items-center justify-center d text-lg shrink-0">
                              {card.code}
                            </div>
                          )}
                          <div>
                            <h4 className="d text-2xl text-[#F3EEE4]">{card.title}</h4>
                            <p className="caps text-[#D9B878] mt-0.5">{card.subtitle}</p>
                          </div>
                        </div>

                        <p className="text-sm sm:text-base text-[#CFC8BB] leading-relaxed">
                          {card.duty}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {card.badges.map((b) => (
                            <span
                              key={b}
                              className="caps px-2.5 py-1 border border-[#D9B878]/35 text-[#D9B878] text-[10px]"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer Links */}
                      <div
                        className="pt-4 border-t border-[#F3EEE4]/15 flex flex-wrap items-center justify-between gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {card.isFounder ? (
                          <div className="flex flex-wrap gap-2">
                            <a
                              href="mailto:shibabrataghosh@tessimo.in"
                              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-[#F3EEE4] text-[#0B1A24] caps text-[9.5px] sm:text-[10px] hover:bg-[#E8900C] transition-colors break-all"
                            >
                              <Mail className="w-3 h-3" />
                              <span>shibabrataghosh@tessimo.in</span>
                            </a>
                            <a
                              href="https://www.linkedin.com/in/shibabrata-ghosh/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#F3EEE4]/25 text-[#F3EEE4] caps text-[10px] hover:border-[#E8900C] transition-colors"
                            >
                              <span>LinkedIn</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <a
                              href="https://github.com/ghosh-shibabrata"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#F3EEE4]/25 text-[#F3EEE4] caps text-[10px] hover:border-[#E8900C] transition-colors"
                            >
                              <span>GitHub</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        ) : (
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#E8900C] text-[#0B1A24] caps text-[10px] hover:bg-[#F3EEE4] transition-colors"
                          >
                            <span>Discuss {card.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* =================================================================
            TIER 02: BRANCHING ARCHITECTURE STACK MAP (Exact .womap replica)
           ================================================================= */}
        <div className="pt-8 space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-[#0B1A24]/20 pb-4">
            <div className="flex items-center gap-4">
              <span className="d text-3xl text-[#0B1A24]/50">02</span>
              <span className="caps px-2.5 py-1 bg-[#0B1A24] text-[#F3EEE4]">
                Delivery Stack
              </span>
              <h3 className="d text-2xl sm:text-3xl text-[#0B1A24]">
                How Every Build Is Engineered
              </h3>
            </div>
          </div>

          <div className="flex flex-col items-center">
            {/* Root Node */}
            <div className="inline-flex items-center gap-3.5 bg-[#0B1A24] text-[#F3EEE4] px-5 py-3 border-2 border-[#0B1A24] arch-sub shadow-lg">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E8900C]">
                <Image
                  src="/images/founder.jpg"
                  alt="Shibabrata Ghosh"
                  fill
                  sizes="40px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <span className="caps text-[#D9B878] block text-[10px]">
                  Principal Architect
                </span>
                <b className="d text-lg">Shibabrata Ghosh</b>
              </div>
            </div>

            {/* Vertical Trunk Line */}
            <div className="w-[2px] h-8 bg-[#0B1A24]" aria-hidden="true" />

            {/* Horizontal Branch Connector Bar (Desktop) */}
            <div
              className="hidden lg:block w-[72%] h-[2px] bg-[#0B1A24]"
              aria-hidden="true"
            />

            {/* 3 Stack Columns */}
            <div ref={branchesRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full pt-0 lg:pt-6">
              {DELIVERY_BRANCHES.map((branch, idx) => (
                <section
                  key={branch.num}
                  className={`bg-[#F3EEE4] text-[#0B1A24] border-2 border-[#0B1A24] p-6 relative ${idx % 2 === 0 ? "arch-box-a" : "arch-box-b"}`}
                >
                  <header className="border-b border-[#D5CBB8] pb-4 mb-4">
                    <span className="caps text-[#7A5A1E] block mb-1">
                      Branch {branch.num}
                    </span>
                    <h4 className="d text-2xl">{branch.title}</h4>
                    <p className="text-sm text-[#3A4852] mt-1.5 leading-relaxed">
                      {branch.desc}
                    </p>
                  </header>

                  <ul className="space-y-3">
                    {branch.items.map((item) => (
                      <li key={item.name} className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-[#0B1A24] text-[#E8900C] d text-xs flex items-center justify-center shrink-0">
                          {item.tag}
                        </span>
                        <div>
                          <b className="text-sm font-bold block leading-tight">
                            {item.name}
                          </b>
                          <small className="caps text-[#5E676E] text-[9.5px]">
                            {item.role}
                          </small>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
