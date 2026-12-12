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
      {/* Flush Bottom-Right Side-Aligned AI Launcher (Clears Hero & Section Cards) */}
      <div className="fixed right-0 bottom-4 sm:bottom-5 z-40">
        <button
          type="button"
          onClick={() => {
            setInitialQuery(undefined);
            setIsOpen(true);
          }}
          className="group relative flex flex-col items-center justify-center gap-1 w-[50px] sm:w-[58px] py-2.5 sm:py-3 px-1 rounded-l-[20px] rounded-r-none bg-[#08131B]/95 backdrop-blur-md text-[#F3EEE4] hover:bg-[#0E2230] border-2 border-r-0 border-[#D9B878]/65 hover:border-[#2DD4BF] transition-all duration-300 shadow-[-5px_5px_0px_#E8900C] hover:shadow-[-7px_7px_0px_#2DD4BF] hover:-translate-x-1 focus:outline-none cursor-pointer"
          aria-label="Open Tessimo AI Robot Assistant"
        >
          {/* Live Beacon */}
          <span className="flex items-center gap-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD4BF] opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#2DD4BF]" />
            </span>
            <span className="text-[7.5px] font-mono font-bold tracking-[0.12em] text-[#2DD4BF] uppercase">
              AI
            </span>
          </span>

          {/* Cyber Robot Head */}
          <span className="w-8 h-8 sm:w-9 sm:h-9 bg-[#0B1A24] border border-[#D9B878]/35 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6">
            <RobotBotIcon size={24} />
          </span>

          <span className="hidden sm:block text-[7.5px] font-mono text-[#D9B878] uppercase tracking-[0.14em] leading-none mt-0.5">
            Core
          </span>
        </button>
      </div>

      {/* Right-Side Aligned AI Drawer */}
      <TessimoAIModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        initialQuery={initialQuery}
      />
    </>
  );
}
