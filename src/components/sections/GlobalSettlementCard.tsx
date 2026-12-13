"use client";

import React, { useState, useRef } from "react";
import {
  Globe2,
  Landmark,
  Smartphone,
  CreditCard,
  ShieldCheck,
  FileCheck2,
  Wifi,
  ArrowUpRight,
} from "lucide-react";
import { TessimoIcon } from "@/components/brand/TessimoIcon";

type RailMode = "all" | "domestic" | "international";

const DOMESTIC_RAILS = [
  {
    name: "UPI & Instant QR",
    meta: "GPay · PhonePe · Paytm · BHIM",
    icon: Smartphone,
    accent: "#2DD4BF",
  },
  {
    name: "NEFT / RTGS / IMPS",
    meta: "Zero-fee Direct INR Bank Transfer",
    icon: Landmark,
    accent: "#FFD43B",
  },
  {
    name: "All Indian Cards & NetBanking",
    meta: "Visa · Mastercard · RuPay · 50+ Banks",
    icon: CreditCard,
    accent: "#3776AB",
  },
  {
    name: "GST-Compliant B2B Billing",
    meta: "Tax Invoice & Milestone Receipts",
    icon: FileCheck2,
    accent: "#E8900C",
  },
];

const INTERNATIONAL_RAILS = [
  {
    name: "SWIFT / Global Wire",
    meta: "USD · EUR · GBP · AED · SGD · AUD",
    icon: Globe2,
    accent: "#FFD43B",
  },
  {
    name: "US ACH & EU SEPA Rails",
    meta: "Fast Low-Fee Regional Settlement",
    icon: Landmark,
    accent: "#2DD4BF",
  },
  {
    name: "Wise · Payoneer · Cross-Border",
    meta: "Multi-Currency FX Lock Settlement",
    icon: ShieldCheck,
    accent: "#3776AB",
  },
  {
    name: "International Cards & Pay Links",
    meta: "Visa · Mastercard · Amex · Apple Pay",
    icon: CreditCard,
    accent: "#E8900C",
  },
];

export function GlobalSettlementCard() {
  const [mode, setMode] = useState<RailMode>("all");
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const activeCurrencyBanner =
    mode === "domestic"
      ? "INR (₹) · DOMESTIC RAILS ACTIVE"
      : mode === "international"
        ? "USD · EUR · GBP · AED · SGD ACTIVE"
        : "INR + USD · EUR · GBP · AED · SGD";

  return (
    <div className="bg-[#08131B] text-[#F3EEE4] border-2 border-[#0B1A24] arch-panel-lg p-6 sm:p-9 lg:p-11 shadow-[0_24px_60px_-20px_rgba(11,26,36,0.45)] space-y-8">
      {/* Top Header + Interactive Rail Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#F3EEE4]/12">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 caps text-[10px] text-[#2DD4BF]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Global & Domestic Settlement · All Major Rails Accepted</span>
          </div>
          <h3 className="d text-[clamp(24px,3vw,36px)] leading-[1.08] text-[#F3EEE4]">
            Frictionless billing across{" "}
            <em className="text-[#FFD43B]">India & international borders.</em>
          </h3>
          <p className="text-sm text-[#CFC8BB] leading-relaxed">
            Whether you are an Indian enterprise paying with GST-ready UPI/NEFT or an international partner settling in USD, EUR, GBP, AED, or SGD — every engagement uses verified commercial invoicing.
          </p>
        </div>

        {/* Interactive Rail Filter Pills */}
        <div className="flex flex-wrap gap-2 shrink-0" role="group" aria-label="Filter payment rails">
          {(
            [
              { id: "all", label: "All Rails" },
              { id: "domestic", label: "Domestic (India)" },
              { id: "international", label: "International" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] border transition-colors cursor-pointer arch-sub ${
                  active
                    ? "bg-[#E8900C] text-[#0B1A24] border-[#E8900C]"
                    : "bg-[#0B1A24] text-[#D9B878] border-[#D9B878]/35 hover:border-[#2DD4BF] hover:text-[#2DD4BF]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Interactive Metallic Bank-Card Vibe (Left) + Domestic & Global Rails (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
        {/* Left: Interactive 3D Metallic Corporate Settlement Card Vibe (Conceptual — No Real Card Digits) */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-stretch gap-3">
          <div
            ref={cardRef}
            onMouseMove={handleMove}
            onMouseLeave={resetTilt}
            className="w-full max-w-[410px] mx-auto aspect-[1.586/1] rounded-[22px] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden border border-[#FFD43B]/40 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.75),0_0_28px_-8px_rgba(45,212,191,0.3)] transition-transform duration-200 ease-out select-none"
            style={{
              background:
                "linear-gradient(135deg, #07131C 0%, #0E2636 46%, #0B1B27 72%, #050C12 100%)",
              transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            }}
          >
            {/* Dynamic Interactive Light Sheen Following Cursor */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(45, 212, 191, 0.24), rgba(255, 212, 59, 0.12) 42%, transparent 72%)`,
              }}
              aria-hidden="true"
            />

            {/* Subtle Geometric Micro-Grid Lines on Card Surface */}
            <div
              className="absolute inset-0 opacity-[0.07] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #2DD4BF 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
              aria-hidden="true"
            />

            {/* Top Card Header: Emblem + Contactless NFC Icon */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#060D12]/90 border border-[#2DD4BF]/50 flex items-center justify-center">
                  <TessimoIcon size={17} variant="teal" />
                </span>
                <div>
                  <span className="block d text-[15px] leading-none text-[#F3EEE4] font-semibold">
                    Tessimo
                  </span>
                  <span className="block font-mono text-[8px] tracking-[0.22em] uppercase text-[#2DD4BF] mt-0.5">
                    Treasury Core
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[8.5px] tracking-[0.18em] uppercase px-2 py-0.5 rounded-full border border-[#FFD43B]/45 bg-[#060E15]/75 text-[#FFD43B]">
                  Multi-FX
                </span>
                <Wifi className="w-4 h-4 text-[#D9B878] rotate-90 opacity-85" />
              </div>
            </div>

            {/* Middle Row: Brushed Gold Metallic EMV Chip + Symbolic Rail Markers */}
            <div className="relative z-10 flex items-center justify-between gap-3 my-1">
              {/* Custom Brushed Metallic Gold EMV Chip SVG */}
              <svg
                width="44"
                height="32"
                viewBox="0 0 44 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)] shrink-0"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="chipGold" x1="0" y1="0" x2="44" y2="32" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFE27A" />
                    <stop offset="50%" stopColor="#D9B878" />
                    <stop offset="100%" stopColor="#9D7628" />
                  </linearGradient>
                </defs>
                <rect x="0.75" y="0.75" width="42.5" height="30.5" rx="5.5" fill="url(#chipGold)" stroke="#0B1A24" strokeOpacity="0.45" />
                <path d="M14 1V31M30 1V31M1 11H14M1 21H14M30 11H43M30 21H43M14 16H30" stroke="#0B1A24" strokeOpacity="0.45" strokeWidth="1.2" />
              </svg>

              <div className="text-right font-mono">
                <span className="block text-[9px] tracking-[0.2em] uppercase text-[#9AB0BE]">
                  Accepted Channels
                </span>
                <span className="block text-[11px] sm:text-xs font-bold tracking-[0.12em] text-[#F3EEE4] mt-0.5">
                  {activeCurrencyBanner}
                </span>
              </div>
            </div>

            {/* Bottom Corporate Card Strip: Entity Title + Dual Interlocking Emblem Discs */}
            <div className="relative z-10 flex items-end justify-between gap-2 pt-2 border-t border-[#F3EEE4]/12">
              <div>
                <span className="block font-mono text-[8.5px] tracking-[0.22em] uppercase text-[#2DD4BF]">
                  Verified Commercial Settlement
                </span>
                <span className="block font-mono text-xs sm:text-[13px] tracking-[0.18em] text-[#F3EEE4] uppercase font-bold mt-0.5">
                  TESSIMO TECHNOLOGY
                </span>
              </div>

              {/* Symbolic Overlapping Settlement Discs (Teal + Gold) */}
              <div className="flex items-center -space-x-2 shrink-0" aria-hidden="true">
                <span className="w-6 h-6 rounded-full bg-[#3776AB]/85 border border-[#2DD4BF]/70" />
                <span className="w-6 h-6 rounded-full bg-[#E8900C]/90 border border-[#FFD43B]/80 mix-blend-screen" />
              </div>
            </div>
          </div>

          <p className="text-[11px] font-mono text-center text-[#9AB0BE] tracking-[0.06em]">
            Conceptual settlement preview · Verified invoices shared post-scope signoff
          </p>
        </div>

        {/* Right: Structured Domestic (India) & International Rails Breakdown */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Domestic Rails Column */}
          <div
            className={`space-y-3 transition-opacity duration-300 ${
              mode === "international" ? "opacity-40" : "opacity-100"
            }`}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#2DD4BF]/30">
              <span className="caps text-[10.5px] text-[#2DD4BF] font-bold">
                Domestic · India (INR)
              </span>
              <span className="font-mono text-[9.5px] text-[#9AB0BE]">INSTANT / GST</span>
            </div>

            <div className="space-y-2.5">
              {DOMESTIC_RAILS.map((rail, idx) => {
                const Icon = rail.icon;
                return (
                  <div
                    key={rail.name}
                    className={`p-3.5 bg-[#0B1A24] border border-[#F3EEE4]/12 flex items-start gap-3 ${
                      idx % 2 === 0 ? "arch-sub" : "arch-box-b"
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-lg bg-[#060E15] border border-[#F3EEE4]/12 flex items-center justify-center shrink-0"
                      style={{ color: rail.accent }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[#F3EEE4] leading-snug">
                        {rail.name}
                      </span>
                      <span className="block text-[11px] text-[#9AB0BE] mt-0.5 leading-snug">
                        {rail.meta}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* International Rails Column */}
          <div
            className={`space-y-3 transition-opacity duration-300 ${
              mode === "domestic" ? "opacity-40" : "opacity-100"
            }`}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#FFD43B]/35">
              <span className="caps text-[10.5px] text-[#FFD43B] font-bold">
                International · Global
              </span>
              <span className="font-mono text-[9.5px] text-[#9AB0BE]">USD · EUR · GBP</span>
            </div>

            <div className="space-y-2.5">
              {INTERNATIONAL_RAILS.map((rail, idx) => {
                const Icon = rail.icon;
                return (
                  <div
                    key={rail.name}
                    className={`p-3.5 bg-[#0B1A24] border border-[#F3EEE4]/12 flex items-start gap-3 ${
                      idx % 2 === 0 ? "arch-box-a" : "arch-sub"
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-lg bg-[#060E15] border border-[#F3EEE4]/12 flex items-center justify-center shrink-0"
                      style={{ color: rail.accent }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[#F3EEE4] leading-snug">
                        {rail.name}
                      </span>
                      <span className="block text-[11px] text-[#9AB0BE] mt-0.5 leading-snug">
                        {rail.meta}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust & Billing Guarantee Row */}
      <div className="pt-5 border-t border-[#F3EEE4]/12 flex flex-wrap items-center justify-between gap-3 text-xs text-[#C9C4B9]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-[#2DD4BF] font-mono text-[10.5px] uppercase tracking-[0.12em]">
            <ShieldCheck className="w-3.5 h-3.5" /> Milestone-Based Escrow / Stage Billing
          </span>
          <span className="font-mono text-[10.5px] text-[#D9B878] uppercase tracking-[0.12em]">
            · Formal Tax & Commercial Invoices Included
          </span>
        </div>

        <a
          href="https://wa.me/917432934247?text=Hi%20Tessimo%20Technology%2C%20I%27d%20like%20to%20confirm%20payment%20%26%20billing%20details%20for%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FFD43B] hover:text-[#2DD4BF] transition-colors"
        >
          <span>Request Custom Billing Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
