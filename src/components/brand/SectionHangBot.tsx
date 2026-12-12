"use client";

import React, { useState } from "react";

export type HangPose = "dangle" | "onehand" | "peek" | "hoist";
export type SurfaceTone = "dark" | "light" | "saffron" | "blue";

interface SectionHangBotProps {
  pose?: HangPose;
  surface?: SurfaceTone;
  tag: string;
  alignClass?: string;
  delaySec?: number;
  withHoistCables?: boolean;
  inlineMode?: boolean;
  isLeaping?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

const PALETTE: Record<
  SurfaceTone,
  {
    shell: string;
    stroke: string;
    visor: string;
    eye: string;
    accent: string;
    limb: string;
    pillBg: string;
    pillText: string;
  }
> = {
  dark: {
    shell: "#0E2330",
    stroke: "#D9B878",
    visor: "#050B10",
    eye: "#2DD4BF",
    accent: "#E8900C",
    limb: "#D9B878",
    pillBg: "#EAE3D5",
    pillText: "#0B1A24",
  },
  light: {
    shell: "#0B1A24",
    stroke: "#0B1A24",
    visor: "#050B10",
    eye: "#2DD4BF",
    accent: "#E8900C",
    limb: "#0B1A24",
    pillBg: "#0B1A24",
    pillText: "#F3EEE4",
  },
  saffron: {
    shell: "#0B1A24",
    stroke: "#0B1A24",
    visor: "#050B10",
    eye: "#2DD4BF",
    accent: "#F3EEE4",
    limb: "#0B1A24",
    pillBg: "#0B1A24",
    pillText: "#F3EEE4",
  },
  blue: {
    shell: "#0B1A24",
    stroke: "#F3EEE4",
    visor: "#050B10",
    eye: "#E8900C",
    accent: "#2DD4BF",
    limb: "#F3EEE4",
    pillBg: "#F3EEE4",
    pillText: "#0B1A24",
  },
};

export function SectionHangBot({
  pose = "hoist",
  surface = "dark",
  tag,
  alignClass = "right-[6%] sm:right-[10%]",
  delaySec = 0,
  withHoistCables = true,
  inlineMode = false,
  isLeaping = false,
  onHoverChange,
}: SectionHangBotProps) {
  const [hovered, setHovered] = useState(false);
  const c = PALETTE[surface];

  const handleHover = (val: boolean) => {
    setHovered(val);
    onHoverChange?.(val);
  };

  const botContent = (
    <div
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
      onClick={() => handleHover(!hovered)}
      className="relative pointer-events-auto cursor-pointer group"
    >
      {/* Speech Tag on Hover / Tap */}
      <span
        className={`absolute left-1/2 -translate-x-1/2 -top-8 px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-[0.14em] whitespace-nowrap border border-[#D9B878]/50 shadow-sm transition-all duration-300 ${
          hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 pointer-events-none"
        }`}
        style={{ backgroundColor: c.pillBg, color: c.pillText }}
      >
        {tag}
      </span>

      {/* Swinging Acrobatic Monkey Cyber-Bot */}
      <div
        className="hang-bot-sway transition-transform duration-300 group-hover:scale-110"
        style={{ animationDelay: `${delaySec}s` }}
      >
        <svg
          width="74"
          height="96"
          viewBox="0 0 74 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[60px] h-[78px] sm:w-[76px] sm:h-[98px] overflow-visible drop-shadow-[0_10px_20px_rgba(0,0,0,0.38)]"
        >
          {/* Mid-Air Kinetic Speed Streaks behind Monkey-Bot */}
          {isLeaping && (
            <g className="opacity-80">
              <path
                d="M14 34C6 36 0 39 -6 43"
                stroke="#2DD4BF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="6 4"
              />
              <path
                d="M18 47C8 49 1 53 -4 57"
                stroke="#FFD43B"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeDasharray="5 4"
              />
              <circle cx="-2" cy="40" r="1.6" fill="#2DD4BF" />
              <circle cx="-1" cy="54" r="1.4" fill="#FFD43B" />
            </g>
          )}

          {/* Optional Hoist Tension Cables down into the crest */}
          {withHoistCables && (
            <g className={isLeaping ? "opacity-35" : "opacity-90"}>
              <line
                x1="22"
                y1="42"
                x2="18"
                y2="78"
                stroke={c.accent}
                strokeWidth="1.5"
                strokeDasharray="3 2.5"
              />
              <line
                x1="52"
                y1="42"
                x2="56"
                y2="78"
                stroke={c.eye}
                strokeWidth="1.5"
                strokeDasharray="3 2.5"
              />
              <circle cx="18" cy="79" r="2.6" fill={c.shell} stroke={c.accent} strokeWidth="1.4" />
              <circle cx="56" cy="79" r="2.6" fill={c.shell} stroke={c.eye} strokeWidth="1.4" />
            </g>
          )}

          {/* Expressive Acrobatic Arms (forward parkour vault reach when leaping!) */}
          {isLeaping ? (
            <>
              <path
                d="M27 41C18 33 13 24 12 16"
                stroke={c.limb}
                strokeWidth="2.9"
                strokeLinecap="round"
              />
              <path
                d="M47 41C57 31 63 22 65 14"
                stroke={c.limb}
                strokeWidth="2.9"
                strokeLinecap="round"
              />
              <circle cx="12" cy="15" r="2.7" fill="#FFD43B" />
              <circle cx="65" cy="14" r="2.7" fill="#2DD4BF" />
            </>
          ) : pose === "onehand" ? (
            <>
              <path
                d="M28 42C24 44 22 45 21 41"
                stroke={c.limb}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M46 42C53 38 58 32 60 27"
                stroke={c.limb}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle cx="60.5" cy="26" r="2.4" fill={c.accent} />
            </>
          ) : (
            <>
              <path
                d="M27 42C24 44 22 45 22 42"
                stroke={c.limb}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M47 42C50 44 52 45 52 42"
                stroke={c.limb}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx="22" cy="42" r="2.4" fill={c.accent} />
              <circle cx="52" cy="42" r="2.4" fill={c.eye} />
            </>
          )}

          {/* Coiled Cyber Monkey Tail */}
          <path
            className="hang-bot-tail"
            d="M46 49C58 49 66 38 61 30C57 24 51 29 55 34"
            stroke="#FFD43B"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Main Cute Monkey-Bot Chassis */}
          <g transform="translate(3, 0)">
            {/* Round Cyber Monkey Ears */}
            <circle cx="19" cy="28" r="4.8" fill={c.shell} stroke={c.stroke} strokeWidth="1.6" />
            <circle cx="19" cy="28" r="2" fill={c.accent} />
            <circle cx="49" cy="28" r="4.8" fill={c.shell} stroke={c.stroke} strokeWidth="1.6" />
            <circle cx="49" cy="28" r="2" fill={c.accent} />

            {/* Antenna Sprout with Python Dual Beacon */}
            <line x1="34" y1="13" x2="34" y2="18.5" stroke={c.stroke} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="34" cy="11.5" r="2.6" fill={isLeaping ? "#FFD43B" : c.eye} />

            {/* Rounded Bot Head */}
            <rect
              x="21"
              y="18.5"
              width="26"
              height="21"
              rx="8"
              fill={c.shell}
              stroke={c.stroke}
              strokeWidth="1.75"
            />

            {/* Curved Dark OLED Visor */}
            <rect x="24" y="22.5" width="20" height="10.5" rx="4.5" fill={c.visor} />

            {/* Expressive Glowing Joy Eyes */}
            <path
              d="M27.5 28C28.5 25.8 30.8 25.8 31.8 28"
              stroke={c.eye}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M36.2 28C37.2 25.8 39.5 25.8 40.5 28"
              stroke={c.eye}
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Cute Smile Bar */}
            <path
              d="M31 35.5C32.5 36.8 35.5 36.8 37 35.5"
              stroke="#FFD43B"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Compact Cyber Belly with Python Blue+Gold Arc Core */}
            <rect
              x="25"
              y="40.5"
              width="18"
              height="12"
              rx="5"
              fill={c.shell}
              stroke={c.stroke}
              strokeWidth="1.6"
            />
            <circle cx="34" cy="46.5" r="3.1" fill="#3776AB" stroke="#FFD43B" strokeWidth="1.1" />
            <circle cx="34" cy="46.5" r="1.4" fill="#2DD4BF" />

            {/* Articulated Acrobatic Legs + Python Boot Thrusters */}
            <path
              d={isLeaping ? "M28 52.5C22 57 18 61 19 66" : "M29 52.5C28 57 26.5 60 25.5 62"}
              stroke={c.limb}
              strokeWidth="2.7"
              strokeLinecap="round"
            />
            <path
              d={isLeaping ? "M40 52.5C47 55 52 57 54 52" : "M39 52.5C40 57 41.5 60 42.5 62"}
              stroke={c.limb}
              strokeWidth="2.7"
              strokeLinecap="round"
            />
            <circle cx={isLeaping ? 19 : 25} cy={isLeaping ? 67 : 63} r="2.4" fill={c.accent} />
            <circle cx={isLeaping ? 54 : 43} cy={isLeaping ? 52 : 63} r="2.4" fill={c.eye} />

            {isLeaping && (
              <g className="bot-thruster">
                <polygon points="16.5,69 21.5,69 19,77" fill="#2DD4BF" opacity="0.85" />
                <polygon points="52,54 56.5,54 55,61" fill="#FFD43B" opacity="0.85" />
              </g>
            )}
          </g>
        </svg>
      </div>
    </div>
  );

  if (inlineMode) {
    return botContent;
  }

  return (
    <div
      className="relative h-0 w-full z-30 overflow-visible pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className={`absolute top-0 ${alignClass}`}>{botContent}</div>
    </div>
  );
}
