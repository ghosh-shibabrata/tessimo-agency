"use client";

import React from "react";

interface RobotBotIconProps {
  size?: number;
  className?: string;
}

export function RobotBotIcon({ size = 24, className = "" }: RobotBotIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Antenna Stem & Glowing Beacon */}
      <line x1="18" y1="3.5" x2="18" y2="8.5" stroke="#D9B878" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="3" r="2.2" fill="#E8900C" />

      {/* Side Ear Pods */}
      <rect x="2.5" y="14.5" width="3" height="8" rx="1.5" fill="#D9B878" />
      <rect x="30.5" y="14.5" width="3" height="8" rx="1.5" fill="#D9B878" />

      {/* Robot Chassis Head */}
      <rect
        x="5.5"
        y="8.5"
        width="25"
        height="21"
        rx="6"
        fill="#0B1A24"
        stroke="#D9B878"
        strokeWidth="1.75"
      />

      {/* Visor Screen */}
      <rect x="8.5" y="12.5" width="19" height="10" rx="3.5" fill="#060D12" />

      {/* Expressive Glowing Robot Eyes */}
      <circle cx="14" cy="17.5" r="2.3" fill="#2DD4BF" />
      <circle cx="22" cy="17.5" r="2.3" fill="#2DD4BF" />
      <circle cx="14.6" cy="16.8" r="0.7" fill="#FFFFFF" />
      <circle cx="22.6" cy="16.8" r="0.7" fill="#FFFFFF" />

      {/* Subtle Mouth Speaker Bar */}
      <rect x="13" y="25" width="10" height="1.8" rx="0.9" fill="#E8900C" />
    </svg>
  );
}
