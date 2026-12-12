"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Check, X, ArrowUpRight, MessageSquare } from "lucide-react";

type FilterMode = "both" | "legacy" | "tessimo";

interface ComparisonRow {
  num: string;
  tag: string;
  headline: string;
  oldWay: string;
  tessimoWay: string;
  badge: string;
}

const COMPARISONS: ComparisonRow[] = [
  {
    num: "01",
    tag: "VELOCITY OVER BLOAT",
    headline: "Zero three-month delays.",
    oldWay: "Six weeks of slide decks, stalled wireframes, and recurring status meetings before a single line of code ships.",
    tessimoWay: "Production code starting Day 2. Live staging links you can inspect directly on your own phone.",
    badge: "FAST DELIVERY",
  },
  {
    num: "02",
    tag: "FULL AUTONOMY",
    headline: "Your code. Zero lock-in.",
    oldWay: "Bloated generic themes and restrictive agency hosting setups that hold your platform hostage.",
    tessimoWay: "Complete repository, theme files, assets, and workflows handed over 100%. Zero vendor lock-in.",
    badge: "100% IP OWNERSHIP",
  },
  {
    num: "03",
    tag: "DIRECT ARCHITECT",
    headline: "Zero junior handoffs.",
    oldWay: "Senior partners pitch on the discovery call, then delegate your entire build to outsourced juniors.",
    tessimoWay: "Shibabrata architects and reviews every system directly with under 2-hour WhatsApp & email replies.",
    badge: "FOUNDER LED",
  },
  {
    num: "04",
    tag: "REAL ENGINEERING",
    headline: "Built to convert, not perform.",
    oldWay: "Sluggish multi-second themes, dead contact forms, and fabricated client case metrics.",
    tessimoWay: "Sub-second Next.js 16 interfaces paired with 24/7 WhatsApp & calendar AI that capture real inquiries.",
    badge: "VERIFIED CRAFT",
  },
];

export function WhyDifferentSection() {
  const [mode, setMode] = useState<FilterMode>("both");
  const [siteUrl, setSiteUrl] = useState("");
  const gridRef = useRef<HTMLDivElement>(null);
  const auditRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.from(gridRef.current.children, {
          y: 24,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 90%",
            once: true,
          },
        });
      }
      if (auditRef.current) {
        gsap.from(auditRef.current, {
          y: 22,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: auditRef.current,
            start: "top 92%",
            once: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const handleAuditLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = siteUrl.trim() || "my current website";
    const msg = `Hello Tessimo, I'd like a free 5-minute website & AI conversion audit for: ${cleanUrl}`;
    window.open(
      `https://wa.me/917432934247?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="why-different"
      className="sec bg-[#F3EEE4] text-[#0B1A24] py-[clamp(80px,10vw,150px)]"
    >
      <div className="wrap space-y-12 sm:space-y-16">
        {/* Header + Filter Mode Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="eyebrow caps text-[#7A5A1E]">
              Difference · Why Tessimo
            </div>

            <SplitHeadline
              text="Why we build"
              emText="differently."
              className="big text-[#0B1A24] [&_em]:text-[#E8900C]"
            />

            <p className="lede text-[#3A4852]">
              Traditional agencies rely on bloated cookie-cutter setups, layered middlemen, and lock-in retainers. Tessimo is structured for long-term client partnerships, direct engineering velocity, and full ownership.
            </p>
          </div>

          {/* Interactive Comparison Filter Pills */}
          <div className="grid grid-cols-3 sm:inline-flex gap-1.5 sm:gap-2 w-full sm:w-auto self-start lg:self-end bg-[#EAE3D5] p-1.5 border border-[#0B1A24]/15">
            <button
              type="button"
              onClick={() => setMode("both")}
              className={`px-2 sm:px-3.5 py-2.5 sm:py-2 caps text-[9.5px] sm:text-[10px] transition-colors cursor-pointer text-center whitespace-nowrap ${
                mode === "both"
                  ? "bg-[#0B1A24] text-[#F3EEE4]"
                  : "text-[#3A4852] hover:text-[#0B1A24]"
              }`}
            >
              Compare
            </button>
            <button
              type="button"
              onClick={() => setMode("legacy")}
              className={`px-2 sm:px-3.5 py-2.5 sm:py-2 caps text-[9.5px] sm:text-[10px] transition-colors cursor-pointer text-center whitespace-nowrap ${
                mode === "legacy"
                  ? "bg-red-700 text-white"
                  : "text-[#3A4852] hover:text-[#0B1A24]"
              }`}
            >
              Legacy
            </button>
            <button
              type="button"
              onClick={() => setMode("tessimo")}
              className={`px-2 sm:px-3.5 py-2.5 sm:py-2 caps text-[9.5px] sm:text-[10px] transition-colors cursor-pointer text-center whitespace-nowrap ${
                mode === "tessimo"
                  ? "bg-[#0D9488] text-white"
                  : "text-[#3A4852] hover:text-[#0B1A24]"
              }`}
            >
              Tessimo
            </button>
          </div>
        </div>

        {/* 2x2 Bento Contrast Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPARISONS.map((item, idx) => (
            <article
              key={item.num}
              className={`bg-[#EAE3D5] border-2 border-[#0B1A24] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[10px_10px_0px_#E8900C] shadow-[6px_6px_0px_#0B1A24] ${idx % 2 === 0 ? "arch-box-a" : "arch-box-b"}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="caps text-[#7A5A1E]">
                    {item.num} // {item.tag}
                  </span>
                  <span className="caps text-[9.5px] px-2.5 py-1 bg-[#0B1A24] text-[#E8900C]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="d text-2xl sm:text-3xl text-[#0B1A24] leading-tight">
                  {item.headline}
                </h3>
              </div>

              <div className="space-y-3">
                {(mode === "both" || mode === "legacy") && (
                  <div className="p-4 bg-[#F3EEE4] border border-red-700/30 arch-sub flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-red-700/15 text-red-700 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <span className="caps text-[9.5px] text-red-700 block mb-0.5">
                        Conventional Agencies
                      </span>
                      <p className="text-sm text-[#3A4852] leading-snug">
                        {item.oldWay}
                      </p>
                    </div>
                  </div>
                )}

                {(mode === "both" || mode === "tessimo") && (
                  <div className="p-4 bg-[#0B1A24] text-[#F3EEE4] border border-[#0B1A24] arch-sub flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#2DD4BF]/20 text-[#2DD4BF] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <span className="caps text-[9.5px] text-[#2DD4BF] block mb-0.5">
                        The Tessimo Standard
                      </span>
                      <p className="text-sm text-[#F3EEE4] leading-snug font-medium">
                        {item.tessimoWay}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Free 5-Minute Teardown Audit Bar */}
        <div
          ref={auditRef}
          className="bg-[#0B1A24] text-[#F3EEE4] border-2 border-[#0B1A24] arch-panel-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 sm:gap-8 items-center"
        >
          <div className="space-y-2">
            <span className="caps text-[#2DD4BF] block">
              FREE 5-MINUTE ARCHITECTURE AUDIT
            </span>
            <h3 className="d text-2xl sm:text-4xl text-[#F3EEE4] leading-tight">
              Share your link. Identify where your site is losing leads.
            </h3>
            <p className="text-sm text-[#AEB4B8]">
              Receive an objective founder teardown covering load speed, UI friction, and WhatsApp automation opportunities.
            </p>
          </div>

          <form
            onSubmit={handleAuditLaunch}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={siteUrl}
              onChange={(e) => setSiteUrl(e.target.value)}
              placeholder="yourwebsite.com or business name"
              aria-label="Website URL or business name for free audit"
              className="flex-1 h-12 px-4 bg-[#060D12] border border-[#D9B878]/40 text-sm text-[#F3EEE4] placeholder:text-[#8E969C] focus:outline-none focus:border-[#E8900C]"
            />
            <button
              type="submit"
              className="h-12 px-6 bg-[#E8900C] text-[#0B1A24] hover:bg-[#F3EEE4] transition-colors caps font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Audit on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
