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
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Dual Neural Antenna Crown */}
      <path
        d="M15 8L12.5 3.5M25 8L27.5 3.5"
        stroke="#D9B878"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12.5" cy="3.5" r="1.8" fill="#2DD4BF" />
      <circle cx="27.5" cy="3.5" r="1.8" fill="#E8900C" />

      {/* Swept Cyber Side-Fins */}
      <path
        d="M4.5 14L8 12.5V24.5L4.5 22.5C3.6 22 3 21 3 19.8V16.7C3 15.5 3.6 14.5 4.5 14Z"
        fill="#E8900C"
      />
      <path
        d="M35.5 14L32 12.5V24.5L35.5 22.5C36.4 22 37 21 37 19.8V16.7C37 15.5 36.4 14.5 35.5 14Z"
        fill="#E8900C"
      />

      {/* Chamfered Armored Helm Chassis */}
      <path
        d="M11 8.5H29L33 13V26.5L28.5 31.5H11.5L7 26.5V13L11 8.5Z"
        fill="#0B1A24"
        stroke="#D9B878"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />

      {/* Forehead Reactor Trim */}
      <path d="M16 10.5H24" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round" />

      {/* Curved OLED Telemetry Visor */}
      <path
        d="M11 14.5H29L30.5 17.5V21.5L28 24H12L9.5 21.5V17.5L11 14.5Z"
        fill="#050A0F"
        stroke="#2DD4BF"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Kinetic Cyber Optic Slits (Expressive AI Eyes) */}
      <path
        d="M12.5 19.5C13.3 17.8 15.8 17.8 16.8 19.5"
        stroke="#2DD4BF"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M23.2 19.5C24.2 17.8 26.7 17.8 27.5 19.5"
        stroke="#2DD4BF"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="14.7" cy="18.2" r="0.7" fill="#FFFFFF" />
      <circle cx="25.3" cy="18.2" r="0.7" fill="#FFFFFF" />

      {/* Neural Equalizer / Voice Bars */}
      <rect x="15.2" y="26.5" width="1.8" height="2.6" rx="0.9" fill="#E8900C" />
      <rect x="19.1" y="25.8" width="1.8" height="3.6" rx="0.9" fill="#2DD4BF" />
      <rect x="23" y="26.5" width="1.8" height="2.6" rx="0.9" fill="#E8900C" />

      {/* Lower Neck Collar Accent */}
      <path d="M15.5 34.5H24.5" stroke="#D9B878" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
