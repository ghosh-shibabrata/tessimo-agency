"use client";

import React, { useState, useEffect } from "react";
import { TessimoAIModal } from "./TessimoAIModal";
import { RobotBotIcon } from "@/components/brand/RobotBotIcon";

export function TessimoAIWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleOpenAI = (event: CustomEvent<{ query?: string }>) => {
      if (event.detail?.query) {
        setInitialQuery(event.detail.query);
      }
      setIsOpen(true);
    };

    window.addEventListener("open-tessimo-ai" as keyof WindowEventMap, handleOpenAI as EventListener);
    return () => {
      window.removeEventListener("open-tessimo-ai" as keyof WindowEventMap, handleOpenAI as EventListener);
    };
  }, []);

  return (
    <>
      {/* Robot-Style Floating AI Assistant Launcher */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          type="button"
          onClick={() => {
            setInitialQuery(undefined);
            setIsOpen(true);
          }}
          className="group relative flex items-center justify-center gap-2.5 p-2.5 sm:px-4 sm:py-2.5 rounded-2xl bg-[#0B1A24] text-[#F3EEE4] hover:bg-[#102635] transition-all duration-300 shadow-[0_14px_34px_rgba(0,0,0,0.4)] hover:shadow-[0_18px_44px_rgba(232,144,12,0.28)] hover:-translate-y-1 active:translate-y-0 border border-[#D9B878]/45 focus:outline-none cursor-pointer"
          aria-label="Open Tessimo AI Robot Assistant"
        >
          {/* Online Beacon */}
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD4BF] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#2DD4BF] ring-2 ring-[#0B1A24]" />
          </span>

          {/* Robot Head Emblem */}
          <span className="transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
            <RobotBotIcon size={30} />
          </span>

          {/* Desktop Label */}
          <div className="hidden sm:flex flex-col items-start text-left pr-1">
            <span className="d text-xs font-semibold tracking-tight text-[#F3EEE4] leading-none">
              Tessimo Bot
            </span>
            <span className="text-[9px] font-mono text-[#2DD4BF] uppercase tracking-wider mt-1 leading-none">
              AI Assistant
            </span>
          </div>
        </button>
      </div>

      {/* Full Modal Drawer */}
      <TessimoAIModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        initialQuery={initialQuery}
      />
    </>
  );
}
