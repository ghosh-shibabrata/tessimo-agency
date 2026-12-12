"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  X,
  ArrowUpRight,
  RotateCcw,
  CheckCircle2,
  Calculator,
  Sparkles,
  Copy,
  Check,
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

type PracticeTrack = "web-saas" | "ai-rag" | "automation" | "mobile-cloud" | "retainer";

const TRACK_LABELS: Record<PracticeTrack, { short: string; title: string; window: string }> = {
  "web-saas": {
    short: "Web & SaaS",
    title: "Web & Software Flagship",
    window: "1–3 Weeks",
  },
  "ai-rag": {
    short: "AI & RAG",
    title: "AI Agents & RAG Systems",
    window: "1–2 Weeks",
  },
  automation: {
    short: "Automation",
    title: "Business & CRM Automation",
    window: "5–10 Days",
  },
  "mobile-cloud": {
    short: "Apps & Cloud",
    title: "Mobile App & Cloud Infrastructure",
    window: "2–4 Weeks",
  },
  retainer: {
    short: "Retainer",
    title: "Monthly Engineering & AI Care",
    window: "Ongoing Retainer",
  },
};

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
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Scope Configurator State (6 Engineering Practices + Retainer)
  const [estTrack, setEstTrack] = useState<PracticeTrack>("ai-rag");
  const [estBundleAI, setEstBundleAI] = useState<boolean>(true);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial-welcome",
      sender: "ai",
      text: "Hello! I am **Tessimo AI**, the engineering assistant for **Tessimo Technology**.\n\nExplore our 6 engineering practices, RAG & AI agent solutions, custom solution blueprints, or build your project scope cleanly right here in the side panel.",
      timestamp: "ONLINE",
      responseMeta: {
        id: "welcome-meta",
        intent: "WELCOME",
        text: "",
        suggestedPills: [
          "6 Engineering Practices",
          "AI Agents & RAG",
          "Monthly Retainers",
          "Custom Blueprints",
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
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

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
        text: "Engineering core reset. Ask anything about **Tessimo Technology**, our 6 practices, RAG AI agents, blueprints, or recurring maintenance retainers.",
        timestamp: "READY",
        responseMeta: {
          id: "cleared-meta",
          intent: "WELCOME",
          text: "",
          suggestedPills: [
            "6 Engineering Practices",
            "AI Agents & RAG",
            "Monthly Retainers",
            "Custom Blueprints",
          ],
        },
      },
    ]);
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard?.writeText(text.replace(/\*\*/g, "")).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const selectedConfig = TRACK_LABELS[estTrack];
  const recommendedTitle =
    estTrack === "retainer" || estTrack === "ai-rag" || !estBundleAI
      ? selectedConfig.title
      : `${selectedConfig.title} + AI Core`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Tessimo Bot Assistant"
        >
          {/* Left Dimmed Glass Overlay (Click outside drawer to dismiss) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050C12]/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Right-Side Aligned Docked AI Copilot Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full sm:w-[460px] md:w-[500px] h-[100dvh] bg-[#F3EEE4] text-[#0B1A24] border-l-2 border-[#0B1A24] sm:rounded-tl-[32px] shadow-[-28px_0_70px_-20px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden"
          >
            {/* Top Gradient Accent Bar */}
            <div
              className="h-[3px] w-full bg-gradient-to-r from-[#2DD4BF] via-[#D9B878] to-[#E8900C] shrink-0"
              aria-hidden="true"
            />

            {/* Drawer Editorial Header */}
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-[#0B1A24] text-[#F3EEE4] border-b border-[#D9B878]/30 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 bg-[#08131B] border border-[#D9B878]/45 rounded-xl flex items-center justify-center shrink-0">
                  <RobotBotIcon size={26} />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#2DD4BF] ring-2 ring-[#0B1A24]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="d text-base sm:text-lg text-[#F3EEE4] leading-none">
                      Tessimo AI
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.14em] bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/35 rounded-full">
                      Side Copilot
                    </span>
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#D9B878]/85 mt-1">
                    AI &amp; Software Engineering Core • Instant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="w-8 h-8 rounded-lg flex items-center justify-center border border-[#D9B878]/35 text-[#D9B878] hover:bg-[#E8900C] hover:text-[#0B1A24] hover:border-[#E8900C] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Tessimo Bot"
                  className="w-8 h-8 rounded-lg flex items-center justify-center border border-[#D9B878]/35 text-[#F3EEE4] hover:bg-[#E8900C] hover:text-[#0B1A24] hover:border-[#E8900C] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Action Strip */}
            <div className="px-4 sm:px-6 py-2.5 bg-[#EAE3D5] border-b border-[#0B1A24]/15 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
              <button
                type="button"
                onClick={() => handleSend("6 engineering practices")}
                className="px-3 py-1.5 bg-[#F3EEE4] border border-[#0B1A24]/25 rounded-full caps text-[9.5px] text-[#0B1A24] hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors whitespace-nowrap cursor-pointer"
              >
                01 · 6 Practices
              </button>
              <button
                type="button"
                onClick={() => handleSend("AI agents and RAG knowledge systems")}
                className="px-3 py-1.5 bg-[#F3EEE4] border border-[#0B1A24]/25 rounded-full caps text-[9.5px] text-[#0B1A24] hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors whitespace-nowrap cursor-pointer"
              >
                02 · AI &amp; RAG
              </button>
              <button
                type="button"
                onClick={() => handleSend("Monthly maintenance retainers")}
                className="px-3 py-1.5 bg-[#F3EEE4] border border-[#0B1A24]/25 rounded-full caps text-[9.5px] text-[#0B1A24] hover:bg-[#0B1A24] hover:text-[#F3EEE4] transition-colors whitespace-nowrap cursor-pointer"
              >
                03 · Retainers
              </button>
              <button
                type="button"
                onClick={() => setShowEstimator(!showEstimator)}
                className={`px-3 py-1.5 border rounded-full caps text-[9.5px] transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  showEstimator
                    ? "bg-[#E8900C] text-[#0B1A24] border-[#0B1A24] font-bold"
                    : "bg-[#0B1A24] text-[#D9B878] border-[#0B1A24] hover:bg-[#E8900C] hover:text-[#0B1A24]"
                }`}
              >
                <Calculator className="w-3 h-3" />
                <span>Scope Builder</span>
              </button>
            </div>

            {/* Interactive Scope & Retainer Builder */}
            {showEstimator && (
              <div className="p-4 sm:px-6 bg-[#EAE3D5] border-b-2 border-[#0B1A24] shrink-0 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 caps text-[10px] text-[#0B1A24]">
                    <Calculator className="w-3.5 h-3.5 text-[#E8900C]" />
                    <span>Engineering Scope Builder</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowEstimator(false)}
                    className="caps text-[10px] text-[#5E676E] hover:text-[#0B1A24] cursor-pointer"
                  >
                    Hide ×
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(TRACK_LABELS) as PracticeTrack[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setEstTrack(key)}
                      className={`px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer arch-sub ${
                        estTrack === key
                          ? "bg-[#0B1A24] text-[#F3EEE4] border-[#0B1A24]"
                          : "bg-[#F3EEE4] border-[#0B1A24]/20 text-[#3A4852] hover:border-[#0B1A24]"
                      }`}
                    >
                      {TRACK_LABELS[key].short}
                    </button>
                  ))}
                </div>

                {estTrack !== "retainer" && estTrack !== "ai-rag" && (
                  <label className="flex items-center gap-2 text-xs text-[#0B1A24] font-medium cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={estBundleAI}
                      onChange={(e) => setEstBundleAI(e.target.checked)}
                      className="accent-[#0B1A24] w-3.5 h-3.5"
                    />
                    <span>Include 24/7 AI Agent / WhatsApp Automation</span>
                  </label>
                )}

                <div className="p-3.5 bg-[#0B1A24] text-[#F3EEE4] border border-[#0B1A24] arch-box-a flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="caps text-[9px] text-[#2DD4BF] block">
                        Recommended Build
                      </span>
                      <span className="d text-base text-[#F3EEE4] block mt-0.5">
                        {recommendedTitle}
                      </span>
                      <span className="text-[10.5px] font-mono text-[#D9B878] block mt-0.5">
                        Window: {selectedConfig.window} • Custom Quote
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const msg = `Hi Tessimo Technology, I want to scope: ${recommendedTitle} (Window: ${selectedConfig.window}).`;
                        setShowEstimator(false);
                        window.open(
                          `https://wa.me/917432934247?text=${encodeURIComponent(msg)}`,
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#E8900C] text-[#0B1A24] hover:bg-[#F3EEE4] transition-colors caps text-[9.5px] font-bold shrink-0 cursor-pointer arch-sub"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Conversation Stream */}
            <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-5 bg-[#F3EEE4]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[88%] p-4 text-xs sm:text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#0B1A24] text-[#F3EEE4] border-2 border-[#0B1A24] arch-box-a shadow-[4px_4px_0px_#E8900C]"
                        : "bg-[#EAE3D5]/80 border-2 border-[#0B1A24] text-[#0B1A24] arch-box-b shadow-[4px_4px_0px_rgba(11,26,36,0.16)]"
                    }`}
                  >
                    {msg.sender === "ai" && (
                      <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#0B1A24]/15">
                        <div className="flex items-center gap-1.5">
                          <RobotBotIcon size={15} />
                          <span className="caps text-[9.5px] text-[#7A5A1E]">
                            Tessimo Engineering Core
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyMessage(msg.id, msg.text)}
                          aria-label="Copy response"
                          className="text-[#5E676E] hover:text-[#0B1A24] transition-colors cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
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
                      <div className="mt-3 p-3.5 bg-[#0B1A24] text-[#F3EEE4] border border-[#D9B878]/35 arch-sub space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="d text-sm text-[#F3EEE4]">
                            {msg.responseMeta.highlightCard.title}
                          </span>
                          <span className="caps text-[9px] px-2 py-0.5 bg-[#E8900C] text-[#0B1A24] rounded-full">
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
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#E8900C] hover:text-[#0B1A24] caps text-[10px] font-bold transition-colors cursor-pointer arch-sub"
                        >
                          <span>{msg.responseMeta.action.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {msg.responseMeta?.suggestedPills && msg.responseMeta.suggestedPills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5 max-w-[94%]">
                      {msg.responseMeta.suggestedPills.map((pill, pIdx) => (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => handleSend(pill)}
                          className="px-2.5 py-1 bg-[#EAE3D5] border border-[#0B1A24]/25 rounded-full caps text-[9.5px] text-[#0B1A24] hover:bg-[#E8900C] hover:border-[#0B1A24] transition-colors cursor-pointer"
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
                <div className="flex items-center gap-2 p-3 bg-[#EAE3D5] border-2 border-[#0B1A24] arch-sub w-fit">
                  <span className="w-2 h-2 rounded-full bg-[#E8900C] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-bounce [animation-delay:0.18s]" />
                  <span className="w-2 h-2 rounded-full bg-[#0B1A24] animate-bounce [animation-delay:0.36s]" />
                  <span className="caps text-[10px] text-[#0B1A24] ml-1">
                    Querying engineering core...
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Footer Input */}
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
                    placeholder="Ask about AI agents, SaaS, automation, retainers..."
                    className="w-full h-11 pl-3.5 pr-9 bg-[#F3EEE4] border-2 border-[#0B1A24] rounded-xl text-xs sm:text-sm text-[#0B1A24] placeholder:text-[#5E676E] focus:outline-none focus:border-[#E8900C] transition-colors"
                  />
                  <Sparkles className="w-3.5 h-3.5 text-[#E8900C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-11 h-11 bg-[#E8900C] text-[#0B1A24] border-2 border-[#0B1A24] rounded-xl flex items-center justify-center hover:bg-[#0B1A24] hover:text-[#E8900C] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0 cursor-pointer"
                  aria-label="Send query"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[9.5px] font-mono text-[#5E676E] uppercase tracking-wider">
                <span>Tessimo AI Side Copilot • Zero-API Core</span>
                <span>hello@tessimo.in · +91 74329 34247</span>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
