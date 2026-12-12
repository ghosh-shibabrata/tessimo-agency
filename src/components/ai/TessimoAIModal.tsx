"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Send,
  X,
  ArrowUpRight,
  RotateCcw,
  CheckCircle2,
  Calculator,
  Sparkles,
} from "lucide-react";
import { RobotBotIcon } from "@/components/brand/RobotBotIcon";
import { processTessimoAIQuery, TessimoAIResponse } from "@/lib/tessimo-ai/engine";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  responseMeta?: TessimoAIResponse;
  timestamp: string;
}

interface TessimoAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function TessimoAIModal({ isOpen, onClose, initialQuery }: TessimoAIModalProps) {
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showEstimator, setShowEstimator] = useState(false);

  // Scope Estimator State (No prices, scope & timeline focused)
  const [estService, setEstService] = useState<"website" | "automation" | "both">("both");
  const [estWebTier, setEstWebTier] = useState<"essential" | "flagship" | "enterprise">("flagship");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial-welcome",
      sender: "ai",
      text: "Hello! I am **Tessimo Bot**, the zero-API engineering assistant for **Tessimo Technology**.\n\nAsk anything about our 6 practices (Web & Software, AI & RAG Agents, Business Automation, Mobile Apps, Cloud/Backend, UI/UX Engineering), recurring engineering retainers, or configure your project scope below.",
      timestamp: "ONLINE",
      responseMeta: {
        id: "welcome-meta",
        intent: "WELCOME",
        text: "",
        suggestedPills: [
          "Engagement Packages",
          "AI Automation Systems",
          "Turnaround Timelines",
          "Contact on WhatsApp",
        ],
        action: {
          label: "Open Project Brief",
          type: "scroll",
          value: "#contact",
        },
      },
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    if (initialQuery && isOpen) {
      handleSend(initialQuery);
    }
  }, [initialQuery, isOpen]);

  const handleSend = (userText: string) => {
    const query = userText.trim();
    if (!query) return;

    const userMessage: Message = {
      id: "user-" + Date.now(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = processTessimoAIQuery(query);

      const aiMessage: Message = {
        id: "ai-" + Date.now(),
        sender: "ai",
        text: aiResponse.text,
        responseMeta: aiResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 180);
  };

  const handleAction = (action: { type: string; value: string }) => {
    if (action.type === "scroll") {
      onClose();
      const element = document.querySelector(action.value);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else if (action.type === "email") {
      window.location.href = action.value;
    } else if (action.type === "link") {
      window.open(action.value, "_blank", "noopener,noreferrer");
    } else if (action.type === "calculator") {
      setShowEstimator(true);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "cleared-welcome",
        sender: "ai",
        text: "System core reset. Ask anything about **Tessimo Technology**, our architecture tiers, or automation systems.",
        timestamp: "READY",
        responseMeta: {
          id: "cleared-meta",
          intent: "WELCOME",
          text: "",
          suggestedPills: [
            "Engagement Packages",
            "AI Automation Systems",
            "Turnaround Timelines",
            "Contact & Support",
          ],
        },
      },
    ]);
  };

  if (!isOpen) return null;

  const getRecommendedPackageName = () => {
    if (estService === "automation") return "Custom AI & Systems";
    const tierName =
      estWebTier === "essential"
        ? "Essential Architecture"
        : estWebTier === "flagship"
        ? "Bespoke Digital Flagship"
        : "Enterprise Infrastructure";
    return estService === "both" ? `${tierName} + AI Automation` : tierName;
  };

  const getEstimatedTimeline = () => {
    if (estService === "website" && estWebTier === "essential") return "< 1 Week (3–5 Days)";
    if (estService === "website" && estWebTier === "flagship") return "1–2 Weeks (7–10 Days)";
    if (estService === "automation") return "1–2 Weeks";
    if (estWebTier === "enterprise" || estService === "both") return "2–3 Weeks";
    return "1–2 Weeks";
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-5 bg-[#060D12]/75 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Tessimo Bot Assistant"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="relative w-full max-w-[660px] h-[92dvh] sm:h-[85vh] max-h-[760px] bg-[#F3EEE4] text-[#0B1A24] border-t-2 sm:border-2 border-[#0B1A24] sm:shadow-[12px_12px_0px_#0B1A24] flex flex-col overflow-hidden"
      >
        {/* TOP HAIRLINE GOLD GLOW */}
        <div
          className="h-[2px] w-full bg-gradient-to-r from-[#0B1A24] via-[#E8900C] to-[#2DD4BF] shrink-0"
          aria-hidden="true"
        />

        {/* MODAL HEADER — INK #0B1A24 EDITORIAL HEADER */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-[#0B1A24] text-[#F3EEE4] border-b border-[#D9B878]/30 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 bg-[#08131B] border border-[#D9B878]/45 flex items-center justify-center shrink-0">
              <RobotBotIcon size={26} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2DD4BF] ring-2 ring-[#0B1A24]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="d text-base sm:text-lg text-[#F3EEE4] leading-none">
                  Tessimo Bot
                </h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.14em] bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/35">
                  Zero-API Core
                </span>
              </div>
              <p className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.16em] text-[#D9B878]/85 mt-1">
                AI &amp; Software Engineering Core • Instant Latency
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClearChat}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="w-8 h-8 flex items-center justify-center border border-[#D9B878]/35 text-[#D9B878] hover:bg-[#E8900C] hover:text-[#0B1A24] hover:border-[#E8900C] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Tessimo Bot"
              className="w-8 h-8 flex items-center justify-center border border-[#D9B878]/35 text-[#F3EEE4] hover:bg-[#E8900C] hover:text-[#0B1A24] hover:border-[#E8900C] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* QUICK PROMPTS STRIP */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#EAE3D5] border-b border-[#0B1A24]/15 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          <button
            type="button"
            onClick={() => handleSend("Engagement packages")}
            className="px-3 py-1.5 bg-[#F3EEE4] border border-[#0B1A24]/25 caps text-[10px] text-[#0B1A24] hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors whitespace-nowrap cursor-pointer"
          >
            01 · Packages
          </button>
          <button
            type="button"
            onClick={() => handleSend("AI Automation systems")}
            className="px-3 py-1.5 bg-[#F3EEE4] border border-[#0B1A24]/25 caps text-[10px] text-[#0B1A24] hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors whitespace-nowrap cursor-pointer"
          >
            02 · AI Systems
          </button>
          <button
            type="button"
            onClick={() => handleSend("Delivery and turnaround timeline")}
            className="px-3 py-1.5 bg-[#F3EEE4] border border-[#0B1A24]/25 caps text-[10px] text-[#0B1A24] hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors whitespace-nowrap cursor-pointer"
          >
            03 · Timelines
          </button>
          <button
            type="button"
            onClick={() => setShowEstimator(!showEstimator)}
            className={`px-3 py-1.5 border caps text-[10px] transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              showEstimator
                ? "bg-[#E8900C] text-[#0B1A24] border-[#0B1A24]"
                : "bg-[#0B1A24] text-[#D9B878] border-[#0B1A24] hover:bg-[#E8900C] hover:text-[#0B1A24]"
            }`}
          >
            <Calculator className="w-3 h-3" />
            <span>Scope Estimator</span>
          </button>
          <button
            type="button"
            onClick={() => handleSend("Contact WhatsApp and email")}
            className="px-3 py-1.5 bg-[#F3EEE4] border border-[#0B1A24]/25 caps text-[10px] text-[#0B1A24] hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors whitespace-nowrap cursor-pointer"
          >
            04 · WhatsApp
          </button>
        </div>

        {/* OPTIONAL: INTERACTIVE PROJECT SCOPE ESTIMATOR */}
        {showEstimator && (
          <div className="p-4 sm:px-6 bg-[#F3EEE4] border-b-2 border-[#0B1A24] shrink-0 animate-fade-in space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 caps text-[10px] text-[#0B1A24]">
                <Calculator className="w-3.5 h-3.5 text-[#E8900C]" />
                <span>Scope &amp; Timeline Configurator</span>
              </div>
              <button
                type="button"
                onClick={() => setShowEstimator(false)}
                className="caps text-[10px] text-[#5E676E] hover:text-[#0B1A24] cursor-pointer"
              >
                Hide ×
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="caps text-[9.5px] text-[#7A5A1E] block mb-1.5">
                  Deliverable Track
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {(["website", "automation", "both"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setEstService(s)}
                      className={`h-8 px-2 text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                        estService === s
                          ? "bg-[#0B1A24] text-[#F3EEE4] border-[#0B1A24]"
                          : "bg-[#EAE3D5] border-[#0B1A24]/20 text-[#3A4852] hover:border-[#0B1A24]"
                      }`}
                    >
                      {s === "both" ? "Web + AI" : s}
                    </button>
                  ))}
                </div>
              </div>

              {estService !== "automation" && (
                <div>
                  <label className="caps text-[9.5px] text-[#7A5A1E] block mb-1.5">
                    Architecture Tier
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    {(["essential", "flagship", "enterprise"] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setEstWebTier(t)}
                        className={`h-8 px-2 text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                          estWebTier === t
                            ? "bg-[#E8900C] text-[#0B1A24] border-[#0B1A24]"
                            : "bg-[#EAE3D5] border-[#0B1A24]/20 text-[#3A4852] hover:border-[#0B1A24]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Scope Summary Box */}
            <div className="p-3.5 bg-[#0B1A24] text-[#F3EEE4] border border-[#0B1A24] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="caps text-[9px] text-[#2DD4BF] block">
                  Recommended Architecture
                </span>
                <span className="d text-base text-[#F3EEE4] block mt-0.5">
                  {getRecommendedPackageName()}
                </span>
                <span className="text-[11px] font-mono text-[#D9B878] block mt-0.5">
                  Est. Delivery: {getEstimatedTimeline()} • Scope-based quote
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  const msg = `Hi Tessimo, I'm interested in the ${getRecommendedPackageName()} package (Timeline: ${getEstimatedTimeline()}).`;
                  setShowEstimator(false);
                  window.open(
                    `https://wa.me/917432934247?text=${encodeURIComponent(msg)}`,
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#E8900C] text-[#0B1A24] hover:bg-[#F3EEE4] transition-colors caps text-[10px] font-bold shrink-0 cursor-pointer"
              >
                <span>Quote on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* CONVERSATION STREAM */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-5 bg-[#F3EEE4]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[85%] p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-[#0B1A24] text-[#F3EEE4] border-2 border-[#0B1A24] shadow-[4px_4px_0px_#E8900C]"
                    : "bg-[#EAE3D5]/75 border-2 border-[#0B1A24] text-[#0B1A24] shadow-[4px_4px_0px_rgba(11,26,36,0.16)]"
                }`}
              >
                {msg.sender === "ai" && (
                  <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b border-[#0B1A24]/15">
                    <RobotBotIcon size={15} />
                    <span className="caps text-[9.5px] text-[#7A5A1E]">
                      Tessimo Core
                    </span>
                  </div>
                )}

                <div className="space-y-2 whitespace-pre-wrap">
                  {msg.text.split("\n\n").map((paragraph, idx) => {
                    if (paragraph.startsWith("### ")) {
                      return (
                        <h4
                          key={idx}
                          className="d text-base text-[#0B1A24] border-b border-[#0B1A24]/15 pb-1.5 mb-1.5"
                        >
                          {paragraph.replace("### ", "")}
                        </h4>
                      );
                    }
                    return (
                      <p key={idx} className="leading-relaxed">
                        {renderFormattedText(paragraph)}
                      </p>
                    );
                  })}
                </div>

                {msg.responseMeta?.highlightCard && (
                  <div className="mt-3 p-3.5 bg-[#0B1A24] text-[#F3EEE4] border border-[#D9B878]/35 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="d text-sm text-[#F3EEE4]">
                        {msg.responseMeta.highlightCard.title}
                      </span>
                      <span className="caps text-[9px] px-2 py-0.5 bg-[#E8900C] text-[#0B1A24]">
                        {msg.responseMeta.highlightCard.badge}
                      </span>
                    </div>

                    <div className="text-xs font-bold text-[#2DD4BF] font-mono">
                      {msg.responseMeta.highlightCard.scope}
                    </div>

                    <p className="text-[11px] text-[#C9C4B9]">
                      {msg.responseMeta.highlightCard.subtext}
                    </p>

                    <div className="pt-2 border-t border-[#F3EEE4]/15 space-y-1">
                      {msg.responseMeta.highlightCard.features.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-1.5 text-[11px] text-[#F3EEE4]"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#2DD4BF] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {msg.responseMeta?.action && (
                  <div className="mt-3 pt-2.5 border-t border-[#0B1A24]/15">
                    <button
                      type="button"
                      onClick={() => handleAction(msg.responseMeta!.action!)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#E8900C] hover:text-[#0B1A24] caps text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      <span>{msg.responseMeta.action.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {msg.responseMeta?.suggestedPills && msg.responseMeta.suggestedPills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5 max-w-[92%]">
                  {msg.responseMeta.suggestedPills.map((pill, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => handleSend(pill)}
                      className="px-2.5 py-1 bg-[#EAE3D5] border border-[#0B1A24]/25 caps text-[9.5px] text-[#0B1A24] hover:bg-[#E8900C] hover:border-[#0B1A24] transition-colors cursor-pointer"
                    >
                      {pill} →
                    </button>
                  ))}
                </div>
              )}

              <span className="text-[9.5px] font-mono text-[#5E676E] mt-1.5 px-0.5 uppercase tracking-wider">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 p-3 bg-[#EAE3D5] border-2 border-[#0B1A24] w-fit">
              <span className="w-2 h-2 rounded-full bg-[#E8900C] animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-bounce [animation-delay:0.18s]" />
              <span className="w-2 h-2 rounded-full bg-[#0B1A24] animate-bounce [animation-delay:0.36s]" />
              <span className="caps text-[10px] text-[#0B1A24] ml-1">
                Querying architecture core...
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* MODAL INPUT FOOTER */}
        <div className="p-3.5 sm:p-4 bg-[#EAE3D5] border-t-2 border-[#0B1A24] shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about scope, AI systems, timelines, WhatsApp..."
                className="w-full h-11 pl-3.5 pr-9 bg-[#F3EEE4] border-2 border-[#0B1A24] text-xs sm:text-sm text-[#0B1A24] placeholder:text-[#5E676E] focus:outline-none focus:border-[#E8900C] transition-colors"
              />
              <Sparkles className="w-3.5 h-3.5 text-[#E8900C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              type="submit"
              disabled={!input.trim()}
              className="w-11 h-11 bg-[#E8900C] text-[#0B1A24] border-2 border-[#0B1A24] flex items-center justify-center hover:bg-[#0B1A24] hover:text-[#E8900C] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0 cursor-pointer"
              aria-label="Send query"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[9.5px] font-mono text-[#5E676E] uppercase tracking-wider">
            <span>Tessimo Bot • Zero-API Knowledge Engine</span>
            <span>hello@tessimo.in · @tessimo.ai</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
