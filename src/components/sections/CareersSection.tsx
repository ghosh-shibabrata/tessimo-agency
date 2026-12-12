"use client";

import React, { useState } from "react";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import {
  Code2,
  BrainCircuit,
  Compass,
  Handshake,
  ArrowUpRight,
  Mail,
  MessageSquare,
  CheckCircle2,
  Briefcase,
} from "lucide-react";

interface CareerTrack {
  id: string;
  num: string;
  dept: string;
  title: string;
  mode: string;
  stack: string[];
  summary: string;
  proofHint: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CAREER_TRACKS: CareerTrack[] = [
  {
    id: "fullstack-eng",
    num: "01",
    dept: "ENGINEERING",
    title: "Full-Stack Software Engineer",
    mode: "Remote · Full-Time / Project",
    stack: ["Next.js 16", "TypeScript", "Node.js", "PostgreSQL / APIs"],
    summary:
      "Architect production web applications, multi-tenant SaaS dashboards, custom business software, and high-throughput APIs with strict TypeScript craft.",
    proofHint: "GitHub repositories, live deployed apps, or system architecture samples",
    icon: Code2,
  },
  {
    id: "ai-automation",
    num: "02",
    dept: "AI & AUTOMATION",
    title: "AI Systems & Automation Engineer",
    mode: "Remote · Full-Time / Contract",
    stack: ["Custom AI Agents", "RAG Pipelines", "n8n / Webhooks", "WhatsApp API"],
    summary:
      "Engineer grounded RAG assistants, autonomous multi-step agents, document intelligence workflows, and reliable CRM / WhatsApp integrations.",
    proofHint: "Working AI demos, RAG notebooks, or real workflow automation builds",
    icon: BrainCircuit,
  },
  {
    id: "product-uiux",
    num: "03",
    dept: "PRODUCT DESIGN",
    title: "UI/UX & Motion Product Designer",
    mode: "Remote · Project / Contract",
    stack: ["Figma Systems", "SaaS UX", "Prototyping", "Motion Specs"],
    summary:
      "Design bold sculptural web interfaces, multi-screen SaaS workflows, reusable design token libraries, and clickable interactive Figma prototypes.",
    proofHint: "Figma community files, live shipped sites, or case-study walkthroughs",
    icon: Compass,
  },
  {
    id: "solutions-growth",
    num: "04",
    dept: "SOLUTIONS & GROWTH",
    title: "Technical Growth & Solutions Partner",
    mode: "Remote · Performance / Part-Time",
    stack: ["B2B Discovery", "Tech Audits", "Solution Framing", "Client Partnerships"],
    summary:
      "Identify growing businesses bottlenecked by manual workflows, run practical architecture audits, and partner directly with founders to close high-value builds.",
    proofHint: "B2B outreach experience, agency partnerships, or enterprise closing track",
    icon: Handshake,
  },
];

const CULTURE_PILLARS = [
  "Remote-First & Async",
  "Ship Production AI & SaaS",
  "Zero Endless Status Calls",
  "Outcome-Driven Growth",
];

export function CareersSection() {
  const [selectedId, setSelectedId] = useState<string>(CAREER_TRACKS[0].id);
  const [name, setName] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [note, setNote] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [prepared, setPrepared] = useState(false);

  const activeTrack =
    CAREER_TRACKS.find((t) => t.id === selectedId) || CAREER_TRACKS[0];
  const ActiveIcon = activeTrack.icon;

  const buildPayload = () => {
    const cleanName = name.trim();
    const cleanUrl = portfolioUrl.trim();
    const cleanNote = note.trim();
    if (!cleanName || !cleanUrl) {
      setErrorMsg("Please add your name and a GitHub, Portfolio, or LinkedIn link.");
      return null;
    }
    setErrorMsg("");
    const body = [
      `Hello Shibabrata / Tessimo Technology, I'm applying for: ${activeTrack.title}`,
      "",
      `Name: ${cleanName}`,
      `Track: ${activeTrack.num} · ${activeTrack.title} (${activeTrack.mode})`,
      `Portfolio / GitHub / LinkedIn: ${cleanUrl}`,
      `Proof of Work / Note: ${cleanNote || "Available to share details on chat."}`,
    ].join("\n");
    return { cleanName, body };
  };

  const handleApplyWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = buildPayload();
    if (!payload) return;
    setPrepared(true);
    window.open(
      `https://wa.me/917432934247?text=${encodeURIComponent(payload.body)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleApplyEmail = () => {
    const payload = buildPayload();
    if (!payload) return;
    setPrepared(true);
    window.location.href = `mailto:shibabrataghosh@tessimo.in?subject=${encodeURIComponent(
      `[Tessimo Careers] ${activeTrack.title} — ${payload.cleanName}`
    )}&body=${encodeURIComponent(payload.body)}`;
  };

  return (
    <section
      id="careers"
      className="sec bg-[#F3EEE4] text-[#0B1A24] py-[clamp(88px,10vw,150px)]"
    >
      <div className="wrap space-y-12 sm:space-y-14">
        {/* Header & Engineering Culture Pillars */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="eyebrow caps text-[#7A5A1E]">
              VI · Careers &amp; Talent Tracks
            </div>
            <SplitHeadline
              text="Build real systems."
              emText="Zero corporate theater."
              className="big text-[#0B1A24] [&_em]:text-[#E8900C]"
            />
          </div>

          <div className="space-y-4 max-w-xl">
            <p className="lede text-[#3A4852]">
              We work with sharp engineers, AI builders, product designers, and solution partners who prefer shipping live software over sitting in status meetings.
            </p>
            <div className="flex flex-wrap gap-2">
              {CULTURE_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="caps text-[9.5px] px-3 py-1 bg-[#EAE3D5] border border-[#0B1A24]/25 text-[#0B1A24] arch-sub"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Open Tracks + Sculptural Application Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* LEFT: 4 Open Talent Tracks */}
          <div className="lg:col-span-6 space-y-3">
            {CAREER_TRACKS.map((track, idx) => {
              const isSelected = track.id === activeTrack.id;
              const TrackIcon = track.icon;

              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(track.id);
                    setPrepared(false);
                  }}
                  className={`w-full text-left p-5 border-2 transition-all duration-300 cursor-pointer ${
                    idx % 2 === 0 ? "arch-box-a" : "arch-box-b"
                  } ${
                    isSelected
                      ? "bg-[#0B1A24] text-[#F3EEE4] border-[#0B1A24] shadow-[6px_6px_0px_#E8900C] lg:translate-x-1.5"
                      : "bg-[#EAE3D5] text-[#0B1A24] border-[#0B1A24]/25 hover:border-[#0B1A24] hover:bg-[#F3EEE4]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`caps text-[9.5px] ${
                            isSelected ? "text-[#2DD4BF]" : "text-[#7A5A1E]"
                          }`}
                        >
                          {track.num} // {track.dept}
                        </span>
                        <span
                          className={`caps text-[9px] px-2 py-0.5 rounded-full ${
                            isSelected
                              ? "bg-[#E8900C]/20 text-[#E8900C]"
                              : "bg-[#0B1A24]/10 text-[#3A4852]"
                          }`}
                        >
                          {track.mode}
                        </span>
                      </div>

                      <h3 className="font-semibold tracking-tight text-xl sm:text-2xl leading-snug">
                        {track.title}
                      </h3>

                      <p
                        className={`text-xs leading-relaxed ${
                          isSelected ? "text-[#C9C4B9]" : "text-[#3A4852]"
                        }`}
                      >
                        {track.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {track.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`text-[9.5px] font-mono px-2 py-0.5 border ${
                              isSelected
                                ? "border-[#D9B878]/35 text-[#D9B878] bg-[#08131B]"
                                : "border-[#0B1A24]/15 text-[#0B1A24] bg-[#F3EEE4]"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span
                      className={`w-9 h-9 flex items-center justify-center shrink-0 border arch-sub ${
                        isSelected
                          ? "bg-[#E8900C] text-[#0B1A24] border-[#E8900C]"
                          : "bg-[#F3EEE4] text-[#0B1A24] border-[#0B1A24]/25"
                      }`}
                    >
                      <TrackIcon className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Instant Proof-of-Work Application Drawer Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#0B1A24] text-[#F3EEE4] border-2 border-[#0B1A24] arch-panel-lg p-6 sm:p-9 shadow-[10px_10px_0px_#E8900C] space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#F3EEE4]/15">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 bg-[#08131B] border border-[#D9B878]/40 text-[#D9B878] arch-sub flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="caps text-[9.5px] text-[#E8900C] block">
                      Selected Role · {activeTrack.num}
                    </span>
                    <h4 className="font-semibold tracking-tight text-xl sm:text-2xl text-[#F3EEE4] leading-snug mt-0.5">
                      {activeTrack.title}
                    </h4>
                  </div>
                </div>
              </div>

              <div className="p-3.5 bg-[#08131B] border border-[#D9B878]/25 arch-sub text-xs text-[#C9C4B9] leading-relaxed flex items-start gap-2.5">
                <Briefcase className="w-4 h-4 text-[#D9B878] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#F3EEE4]">No formal resumes required:</strong>{" "}
                  Send {activeTrack.proofHint}. Founder Shibabrata Ghosh reviews every link directly.
                </span>
              </div>

              <form onSubmit={handleApplyWhatsApp} className="space-y-4">
                <div>
                  <label htmlFor="car-name" className="caps text-[9.5px] text-[#D9B878] block mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    id="car-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Verma"
                    className="w-full h-11 px-3.5 bg-[#08131B] border border-[#F3EEE4]/20 rounded-xl text-sm text-[#F3EEE4] placeholder:text-[#8E969C] focus:outline-none focus:border-[#2DD4BF]"
                  />
                </div>

                <div>
                  <label htmlFor="car-url" className="caps text-[9.5px] text-[#D9B878] block mb-1.5">
                    GitHub / Portfolio / LinkedIn URL *
                  </label>
                  <input
                    id="car-url"
                    type="text"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://github.com/yourhandle or portfolio link"
                    className="w-full h-11 px-3.5 bg-[#08131B] border border-[#F3EEE4]/20 rounded-xl text-sm text-[#F3EEE4] placeholder:text-[#8E969C] focus:outline-none focus:border-[#2DD4BF]"
                  />
                </div>

                <div>
                  <label htmlFor="car-note" className="caps text-[9.5px] text-[#D9B878] block mb-1.5">
                    Best Thing You&apos;ve Built or Closed
                  </label>
                  <textarea
                    id="car-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="2–3 lines about a SaaS app, AI workflow, design system, or client project you're proud of..."
                    className="w-full p-3.5 bg-[#08131B] border border-[#F3EEE4]/20 rounded-xl text-sm text-[#F3EEE4] placeholder:text-[#8E969C] focus:outline-none focus:border-[#2DD4BF]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-[#E8900C] font-medium">{errorMsg}</p>
                )}

                {prepared && (
                  <p className="text-xs text-[#2DD4BF] flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Application brief prepared — complete send in WhatsApp or Email.</span>
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="submit"
                    className="h-12 px-4 bg-[#E8900C] text-[#0B1A24] hover:bg-[#F3EEE4] transition-colors caps text-[10px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer arch-sub"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Apply via WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleApplyEmail}
                    className="h-12 px-4 border border-[#D9B878]/45 text-[#F3EEE4] hover:border-[#2DD4BF] hover:text-[#2DD4BF] transition-colors caps text-[10px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer arch-sub"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
