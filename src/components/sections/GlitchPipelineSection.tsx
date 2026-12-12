"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, Cpu, ShieldCheck, Database, Send, Play, Pause, CheckCircle2 } from "lucide-react";

const PIPELINE_STAGES = [
  {
    id: 1,
    num: "01",
    label: "Inbound Capture",
    badge: "WEB & WHATSAPP",
    icon: FileText,
    title: "Client inquiry captured across your platform",
    detail: "Whether a prospect messages on WhatsApp at 11 PM or submits a project brief on mobile, the workflow triggers immediately with zero inbox delay.",
    output: "Source: Website Form / WhatsApp Business • Trigger: Immediate",
  },
  {
    id: 2,
    num: "02",
    label: "Context Analysis",
    badge: "STRUCTURED AI",
    icon: Cpu,
    title: "Requirements & scope parsed automatically",
    detail: "Your trained agent identifies the required service (Website, AI Automation, or Full Stack), answers initial questions accurately, and extracts key goals.",
    output: "Parsed Intent: Scope & Timeline • Knowledge Base Grounded",
  },
  {
    id: 3,
    num: "03",
    label: "Qualification",
    badge: "PRIORITY ROUTING",
    icon: ShieldCheck,
    title: "Qualified prospects routed to the right calendar",
    detail: "High-intent leads receive an instant consultation link tailored to your timezone and team availability—eliminating manual back-and-forth.",
    output: "Fit Verified • Calendar Slot Offered Automatically",
  },
  {
    id: 4,
    num: "04",
    label: "CRM Sync",
    badge: "DATABASE",
    icon: Database,
    title: "Clean record written directly to your tools",
    detail: "Name, email, phone, and summary are written directly into HubSpot, Notion, Airtable, or Google Sheets with zero manual copy-pasting.",
    output: "Synced: HubSpot / Notion / Google Sheets • Zero Manual Entry",
  },
  {
    id: 5,
    num: "05",
    label: "Instant Follow-Up",
    badge: "OUTBOUND",
    icon: Send,
    title: "Confirmation dispatched to client & team",
    detail: "Prospect receives calendar & WhatsApp confirmation immediately while your phone receives a clean executive alert.",
    output: "Status: Scheduled & Confirmed • 24/7 Autonomous Loop",
  },
];

const MARQUEE_ITEMS = [
  "NEXT.JS 16",
  "WHATSAPP AI",
  "CALENDAR SYNC",
  "CRM PIPELINES",
  "SUB-SECOND SPEED",
  "100% IP OWNERSHIP",
  "NEXT.JS 16",
  "WHATSAPP AI",
  "CALENDAR SYNC",
  "CRM PIPELINES",
  "SUB-SECOND SPEED",
  "100% IP OWNERSHIP",
];

export function GlitchPipelineSection() {
  const [step, setStep] = useState<number>(1);
  const [playing, setPlaying] = useState<boolean>(true);
  const glitchTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (glitchTitleRef.current) {
        gsap.fromTo(
          glitchTitleRef.current,
          { letterSpacing: "0.06em", opacity: 0.7 },
          {
            letterSpacing: "-0.03em",
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: glitchTitleRef.current,
              start: "top 90%",
              end: "top 35%",
              scrub: 0.8,
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setStep((s) => (s < 5 ? s + 1 : 1));
    }, 4000);
    return () => clearInterval(id);
  }, [playing]);

  const activeStage = PIPELINE_STAGES.find((s) => s.id === step) || PIPELINE_STAGES[0];
  const IconComp = activeStage.icon;

  return (
    <section
      id="pipeline"
      className="sec bg-[#060708] text-[#F3EEE4] py-[clamp(96px,10vw,150px)]"
    >
      {/* Scanlines Overlay */}
      <div className="glitch-scan absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="wrap relative z-10">
        <div className="eyebrow caps text-[#E8900C]">
          V · Autonomous Pipeline
        </div>
      </div>

      {/* Giant Glitch Wordmark */}
      <h2
        ref={glitchTitleRef}
        className="glitch-wrap d relative text-center uppercase select-none text-[clamp(28px,10.8vw,190px)] leading-[0.84] my-6 sm:my-10 tracking-[-0.03em] px-2"
        aria-label="Autonomous"
      >
        <span className="relative inline-block">
          AUTONOMOUS
          <span
            className="glitch-r1 absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            AUTONOMOUS
          </span>
          <span
            className="glitch-r2 absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            AUTONOMOUS
          </span>
        </span>
      </h2>

      {/* Interactive 5-Stage Blueprint Console */}
      <div className="wrap relative z-10 mt-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
          <p className="lede text-[#C9C4B9]">
            A transparent walkthrough of how Tessimo bridges your website, WhatsApp, calendar, and CRM so no customer inquiry ever sits unattended.
          </p>

          <div className="grid grid-cols-2 sm:flex sm:items-center lg:justify-end gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="btn-ed btn-ivory caps text-[10px] sm:text-[11px] !py-3 !px-3.5 sm:!px-5 justify-center"
            >
              {playing ? (
                <>
                  <Pause className="w-3.5 h-3.5 shrink-0" />
                  <span>Pause Flow</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 shrink-0" />
                  <span>Play Flow</span>
                </>
              )}
            </button>
            <a href="#contact" className="btn-ed btn-ivory caps text-[10px] sm:text-[11px] !py-3 !px-3.5 sm:!px-5 justify-center">
              <span>Build This</span>
              <span className="ar">→</span>
            </a>
          </div>
        </div>

        {/* 5-Stage Selector Tabs + Display */}
        <div className="border border-[#F3EEE4]/20 bg-[#0B1116] arch-panel-lg overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-[#F3EEE4]/15">
            {PIPELINE_STAGES.map((st) => {
              const isSelected = st.id === step;
              const StIcon = st.icon;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setStep(st.id);
                    setPlaying(false);
                  }}
                  className={`p-4 text-left border-b sm:border-b-0 sm:border-r border-[#F3EEE4]/15 last:border-r-0 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#E8900C] text-[#0B1A24]"
                      : "bg-transparent text-[#C9C4B9] hover:bg-[#F3EEE4]/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="caps text-[10px]">{st.num}</span>
                    <StIcon className="w-3.5 h-3.5" />
                  </div>
                  <b className="d text-sm sm:text-base block">{st.label}</b>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#E8900C]/40 text-[#E8900C] caps text-[10px]">
                <IconComp className="w-3.5 h-3.5" />
                <span>
                  Stage {activeStage.num} · {activeStage.badge}
                </span>
              </div>
              <h3 className="d text-2xl sm:text-4xl text-[#F3EEE4] leading-tight">
                {activeStage.title}
              </h3>
              <p className="text-base text-[#C9C4B9] leading-relaxed max-w-2xl">
                {activeStage.detail}
              </p>
            </div>

            <div className="border border-[#F3EEE4]/15 bg-[#060708] arch-box-b p-5 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-[#D9B878] border-b border-[#F3EEE4]/10 pb-2">
                <span>EXAMPLE SYSTEM OUTPUT</span>
                <span>STAGE {activeStage.num}/05</span>
              </div>
              <p className="text-[#F3EEE4] flex items-start gap-2 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#E8900C] shrink-0 mt-0.5" />
                <span>{activeStage.output}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dual-Tone Marquee Band (Exact .pmq replica) */}
      <div className="overflow-hidden border-y border-[#222] mt-16 py-5">
        <div className="animate-marquee-slow d uppercase text-[clamp(28px,3.2vw,44px)] tracking-[-0.02em]">
          {MARQUEE_ITEMS.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="pr-10 shrink-0"
              style={
                idx % 2 === 1
                  ? {
                      color: "transparent",
                      WebkitTextStroke: "1.5px #E8900C",
                    }
                  : undefined
              }
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
