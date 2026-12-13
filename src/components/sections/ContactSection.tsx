"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Mail,
  Plus,
  Minus,
  Copy,
  Check,
} from "lucide-react";

import {
  WhatsAppLogo,
  InstagramLogo,
  FacebookLogo,
  XLogo,
} from "@/components/brand/SocialIcons";
import { GlobalSettlementCard } from "./GlobalSettlementCard";

type ServiceType = "Web & Software" | "AI & RAG Systems" | "Business Automation" | "Mobile / Cloud / Care";
type TimelineType = "< 1 Week" | "1–3 Weeks" | "Flexible";

const WHATSAPP_NUMBER = "917432934247";
const WHATSAPP_DISPLAY = "+91 74329 34247";
const SUPPORT_EMAIL = "hello@tessimo.in";
const FOUNDER_EMAIL = "shibabrataghosh@tessimo.in";
const INSTAGRAM_URL = "https://www.instagram.com/tessimo.ai/";
const FACEBOOK_URL = "https://www.facebook.com/tessimo.ai";
const X_URL = "https://x.com/tessimoai";

const PACKAGE_TIERS = [
  { id: "web-software", title: "Web & Software Flagship", timeline: "1–3 Weeks" },
  { id: "ai-rag", title: "AI Agents & RAG Systems", timeline: "1–2 Weeks" },
  { id: "automation", title: "Business & CRM Automation", timeline: "5–10 Days" },
  { id: "retainer", title: "Mobile, Cloud & Retainer", timeline: "Monthly / Sprint" },
  { id: "custom", title: "Custom Engineering Scope", timeline: "Milestone-based" },
];

const ONBOARDING_STEPS = [
  "Send your project brief on WhatsApp or via the form",
  "Receive a founder architecture audit within 2 business hours",
  "Align on scope, deliverables, and exact milestones",
  "Test live staging builds directly on your phone from Day 2",
  "Launch with 100% source code & intellectual property ownership",
];

const FAQS = [
  {
    q: "Do I 100% own the website and automation workflows?",
    a: "Yes. You retain 100% ownership of all source code, GitHub repositories, design assets, and automation workflows with zero vendor lock-in.",
  },
  {
    q: "Why are plan prices not listed directly?",
    a: "Every business needs a different mix of pages, WhatsApp/CRM integrations, and AI automation logic. We quote transparently after reviewing your brief so you never overpay for unused bloat.",
  },
  {
    q: "How does the WhatsApp contact brief work?",
    a: "Submitting the form opens WhatsApp (+91 74329 34247) directly with your formatted brief pre-filled so you can start chatting with Shibabrata immediately.",
  },
  {
    q: "What domestic & international payment methods are accepted?",
    a: "We accept all major Domestic India channels (UPI, NEFT/RTGS/IMPS, NetBanking, Indian Debit/Credit Cards & RuPay with GST tax invoice) and International channels (SWIFT Wire, US ACH, EU SEPA, Wise, Payoneer & International Cards in USD, EUR, GBP, AED, SGD).",
  },
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: ServiceType;
  timeline: TimelineType;
  packageTierId: string;
  description: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "AI & RAG Systems",
    timeline: "1–3 Weeks",
    packageTierId: "ai-rag",
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [lastWaUrl, setLastWaUrl] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = (val: string, key: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Please enter your name.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      e.email = "Please enter a valid business email.";
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      e.description = "Please describe what you want to build or automate (min 10 chars).";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    const selectedTier =
      PACKAGE_TIERS.find((t) => t.id === formData.packageTierId) || PACKAGE_TIERS[1];

    const messageLines = [
      "Hello Tessimo, I'd like to start a project inquiry:",
      "",
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Phone / WhatsApp: ${formData.phone.trim() || "Not provided"}`,
      `Company: ${formData.company.trim() || "N/A"}`,
      `Service Focus: ${formData.service}`,
      `Package Tier: ${selectedTier.title}`,
      `Target Timeline: ${formData.timeline}`,
      "",
      "Project Brief:",
      formData.description.trim(),
    ];

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;
    setLastWaUrl(waUrl);

    // Open WhatsApp immediately inside user submit gesture
    window.open(waUrl, "_blank", "noopener,noreferrer");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "Not provided",
          company: formData.company || "N/A",
          service: formData.service,
          timeline: formData.timeline,
          scope: selectedTier.title,
          description: formData.description,
        }),
      });
      const data = await res.json();
      setSubmittedId(res.ok && data.leadId ? data.leadId : `WA-${Date.now().toString().slice(-4)}`);
    } catch {
      setSubmittedId(`WA-${Date.now().toString().slice(-4)}`);
    }
  };

  const services: ServiceType[] = [
    "Web & Software",
    "AI & RAG Systems",
    "Business Automation",
    "Mobile / Cloud / Care",
  ];
  const timelines: TimelineType[] = ["< 1 Week", "1–3 Weeks", "Flexible"];

  return (
    <section
      id="contact"
      className="sec bg-[#D9B878] text-[#0B1A24] py-[clamp(96px,11vw,160px)]"
    >
      <div className="wrap space-y-12">
        <div className="eyebrow caps text-[#0B1A24]">
          VII · Initiate Partnership
        </div>

        {/* Giant Outline + Solid Title (Exact .jw replica) */}
        <h2
          className="d uppercase select-none text-[clamp(36px,11vw,180px)] leading-[0.86] tracking-[-0.03em]"
          aria-label="Start a Project"
        >
          <span
            className="block whitespace-nowrap"
            style={{
              color: "transparent",
              WebkitTextStroke: "2px #0B1A24",
            }}
          >
            Start a
          </span>
          <span className="block whitespace-nowrap text-[#0B1A24]">
            Project
          </span>
        </h2>

        {/* 2-Column Editorial Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-4">
          {/* Left Column: Narrative, Steps, Direct Channels, FAQ */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <p className="lede text-[#2A2418] font-medium">
                Ready to eliminate manual bottlenecks and upgrade your web presence? Send your project brief directly to our WhatsApp, email our support desk, or reach Shibabrata directly.
              </p>

              {/* Direct Channels Box */}
              <div className="border-2 border-[#0B1A24] bg-[#F3EEE4] arch-box-a p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#0B1A24]/15">
                  <div>
                    <span className="caps text-[9.5px] text-[#7A5A1E] block">
                      Support &amp; Inquiries
                    </span>
                    <a href={`mailto:${SUPPORT_EMAIL}`} className="font-mono text-sm font-bold text-[#0B1A24] hover:underline">
                      {SUPPORT_EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(SUPPORT_EMAIL, "support")}
                    className="p-2 border border-[#0B1A24]/20 hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors cursor-pointer"
                    aria-label="Copy support email"
                  >
                    {copiedKey === "support" ? <Check className="w-3.5 h-3.5 text-[#0D9488]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#0B1A24]/15">
                  <div>
                    <span className="caps text-[9.5px] text-[#7A5A1E] block">
                      Founder Direct
                    </span>
                    <a href={`mailto:${FOUNDER_EMAIL}`} className="font-mono text-sm font-bold text-[#0B1A24] hover:underline break-all">
                      {FOUNDER_EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(FOUNDER_EMAIL, "founder")}
                    className="p-2 border border-[#0B1A24]/20 hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors cursor-pointer shrink-0"
                    aria-label="Copy founder email"
                  >
                    {copiedKey === "founder" ? <Check className="w-3.5 h-3.5 text-[#0D9488]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#0B1A24]/90 border border-[#0B1A24] transition-colors caps text-[10px] rounded-lg"
                  >
                    <InstagramLogo size={14} branded />
                    <span>@tessimo.ai</span>
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#0B1A24]/90 border border-[#0B1A24] transition-colors caps text-[10px] rounded-lg"
                  >
                    <FacebookLogo size={14} branded />
                    <span>@tessimo.ai</span>
                  </a>
                  <a
                    href={X_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#0B1A24]/90 border border-[#0B1A24] transition-colors caps text-[10px] rounded-lg"
                  >
                    <XLogo size={13} branded />
                    <span>@tessimoai</span>
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      "Hi Tessimo, I'd like to schedule a consultation."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#0B1A24]/90 border border-[#0B1A24] transition-colors caps text-[10px] font-bold rounded-lg"
                  >
                    <WhatsAppLogo size={14} branded />
                    <span>{WHATSAPP_DISPLAY}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 01-05 Numbered Onboarding Steps */}
            <ol className="list-none border-t-2 border-[#0B1A24]">
              {ONBOARDING_STEPS.map((step, i) => (
                <li
                  key={step}
                  className="grid grid-cols-[44px_1fr] py-4 border-b border-[#0B1A24]/25 text-[16px] font-medium items-baseline"
                >
                  <span className="font-bold tracking-[0.1em] text-xs">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {/* Compact FAQ Accordion */}
            <div className="space-y-3 pt-2">
              <span className="caps text-[#0B1A24]/80 block">
                Common Questions
              </span>
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`border border-[#0B1A24]/30 bg-[#F3EEE4]/65 ${idx % 2 === 0 ? "arch-sub" : "arch-box-b"}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-4 text-left flex items-center justify-between gap-3 font-bold text-sm cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-sm text-[#3A4852] leading-relaxed border-t border-[#0B1A24]/10 pt-2">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: WhatsApp-Connected Project Brief Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#F3EEE4] text-[#0B1A24] border-2 border-[#0B1A24] arch-panel-lg p-6 sm:p-10 shadow-[0_24px_60px_-20px_rgba(11,26,36,0.35)]">
              {submittedId ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-[#0B1A24] text-[#E8900C] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="d text-3xl sm:text-4xl">
                      Brief Prepared for WhatsApp
                    </h3>
                    <p className="text-sm text-[#3A4852] max-w-md mx-auto">
                      Thank you, <strong>{formData.name}</strong>. Reference{" "}
                      <code className="font-mono font-bold text-[#0B1A24]">
                        {submittedId}
                      </code>{" "}
                      is ready to send directly to{" "}
                      <span className="font-mono font-bold">{WHATSAPP_DISPLAY}</span>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {lastWaUrl && (
                      <a
                        href={lastWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ed btn-solid caps"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Open WhatsApp Chat</span>
                        <span className="ar">→</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedId(null);
                        setLastWaUrl("");
                      }}
                      className="btn-ed btn-ink caps"
                    >
                      <span>Send Another Brief</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0B1A24]/15 pb-4">
                    <div>
                      <h3 className="d text-2xl sm:text-3xl">
                        Project Consultation Brief
                      </h3>
                      <p className="text-xs text-[#5E676E] mt-1">
                        Submits directly to WhatsApp {WHATSAPP_DISPLAY} · Zero prices listed · Scope-based quote
                      </p>
                    </div>
                    <span className="caps px-3 py-1 bg-[#0B1A24] text-[#E8900C] text-[10px]">
                      WhatsApp Connected
                    </span>
                  </div>

                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="caps text-[10px] block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full h-11 px-3.5 bg-[#EAE3D5] border border-[#0B1A24]/25 text-sm text-[#0B1A24] focus:outline-none focus:border-[#0B1A24]"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-email" className="caps text-[10px] block mb-1.5">
                        Business Email *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full h-11 px-3.5 bg-[#EAE3D5] border border-[#0B1A24]/25 text-sm text-[#0B1A24] focus:outline-none focus:border-[#0B1A24]"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Company & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-company" className="caps text-[10px] block mb-1.5">
                        Company (Optional)
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Business name"
                        className="w-full h-11 px-3.5 bg-[#EAE3D5] border border-[#0B1A24]/25 text-sm text-[#0B1A24] focus:outline-none focus:border-[#0B1A24]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="caps text-[10px] block mb-1.5">
                        Your WhatsApp / Phone
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91..."
                        className="w-full h-11 px-3.5 bg-[#EAE3D5] border border-[#0B1A24]/25 text-sm text-[#0B1A24] focus:outline-none focus:border-[#0B1A24]"
                      />
                    </div>
                  </div>

                  {/* Row 3: Service Focus */}
                  <div>
                    <span className="caps text-[10px] block mb-2">
                      Service Focus *
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {services.map((svc) => {
                        const active = formData.service === svc;
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => setFormData({ ...formData, service: svc })}
                            className={`py-2.5 px-3 text-xs font-bold border transition-colors cursor-pointer ${
                              active
                                ? "bg-[#0B1A24] text-[#F3EEE4] border-[#0B1A24]"
                                : "bg-[#EAE3D5] text-[#3A4852] border-[#0B1A24]/20 hover:border-[#0B1A24]"
                            }`}
                          >
                            {svc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 4: Architecture Package (No Prices) */}
                  <div>
                    <span className="caps text-[10px] block mb-2">
                      Architecture Package (Custom Quote on Scope)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {PACKAGE_TIERS.map((tier) => {
                        const active = formData.packageTierId === tier.id;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, packageTierId: tier.id })}
                            className={`p-3 text-left border transition-colors cursor-pointer ${
                              active
                                ? "bg-[#0B1A24] text-[#F3EEE4] border-[#0B1A24]"
                                : "bg-[#EAE3D5] text-[#0B1A24] border-[#0B1A24]/20 hover:border-[#0B1A24]"
                            }`}
                          >
                            <b className="d text-sm block leading-tight">{tier.title}</b>
                            <span
                              className={`caps text-[9px] block mt-1 ${
                                active ? "text-[#E8900C]" : "text-[#5E676E]"
                              }`}
                            >
                              {tier.timeline}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 5: Target Timeline */}
                  <div>
                    <span className="caps text-[10px] block mb-2">
                      Target Timeline
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {timelines.map((tl) => {
                        const active = formData.timeline === tl;
                        return (
                          <button
                            key={tl}
                            type="button"
                            onClick={() => setFormData({ ...formData, timeline: tl })}
                            className={`py-2.5 px-3 text-xs font-bold border transition-colors cursor-pointer ${
                              active
                                ? "bg-[#E8900C] text-[#0B1A24] border-[#0B1A24]"
                                : "bg-[#EAE3D5] text-[#3A4852] border-[#0B1A24]/20 hover:border-[#0B1A24]"
                            }`}
                          >
                            {tl}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 6: Project Brief */}
                  <div>
                    <label htmlFor="c-desc" className="caps text-[10px] block mb-1.5">
                      Project Brief *
                    </label>
                    <textarea
                      id="c-desc"
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe your business, what website or AI automation you need, and your goals..."
                      className="w-full p-3.5 bg-[#EAE3D5] border border-[#0B1A24]/25 text-sm text-[#0B1A24] focus:outline-none focus:border-[#0B1A24] resize-none"
                    />
                    {errors.description && (
                      <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.description}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn-ed btn-solid w-full justify-center caps"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Inquiry on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Dedicated Domestic & International Settlement Showcase */}
        <div id="payment-methods" className="mt-14 sm:mt-16 scroll-mt-24 sm:scroll-mt-28">
          <GlobalSettlementCard />
        </div>
      </div>
    </section>
  );
}
