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
          className="group relative flex items-center justify-center gap-3 p-2.5 sm:px-4 sm:py-2.5 bg-[#08131B]/95 backdrop-blur-md text-[#F3EEE4] hover:bg-[#0E2230] transition-all duration-300 shadow-[8px_8px_0px_#E8900C] hover:shadow-[10px_10px_0px_#2DD4BF] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-y-0 border-2 border-[#D9B878]/65 hover:border-[#2DD4BF] focus:outline-none cursor-pointer"
          aria-label="Open Tessimo AI Robot Assistant"
        >
          {/* Online Beacon */}
          <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD4BF] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#2DD4BF] ring-2 ring-[#08131B]" />
          </span>

          {/* Cyber Robot Emblem */}
          <span className="w-9 h-9 bg-[#0B1A24] border border-[#D9B878]/40 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105">
            <RobotBotIcon size={28} />
          </span>

          {/* Desktop Telemetry Label */}
          <div className="hidden sm:flex flex-col items-start text-left pr-1">
            <span className="d text-xs font-semibold tracking-tight text-[#F3EEE4] leading-none">
              Tessimo AI
            </span>
            <span className="text-[9px] font-mono text-[#2DD4BF] uppercase tracking-wider mt-1 leading-none">
              Engineering Core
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
