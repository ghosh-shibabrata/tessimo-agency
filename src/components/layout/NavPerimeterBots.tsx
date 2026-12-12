"use client";

import React, { useEffect, useRef } from "react";

interface BotAppearance {
  id: string;
  eyeColor: string;
  antennaColor: string;
  legLColor: string;
  legRColor: string;
  initRatio: number;
  initDir: 1 | -1;
  initSpeed: number;
}

const BOT_SPECS: BotAppearance[] = [
  {
    id: "scout-teal",
    eyeColor: "#2DD4BF",
    antennaColor: "#E8900C",
    legLColor: "#D9B878",
    legRColor: "#2DD4BF",
    initRatio: 0.08,
    initDir: 1,
    initSpeed: 64,
  },
  {
    id: "spark-saffron",
    eyeColor: "#E8900C",
    antennaColor: "#2DD4BF",
    legLColor: "#E8900C",
    legRColor: "#D9B878",
    initRatio: 0.24,
    initDir: -1,
    initSpeed: 70,
  },
  {
    id: "unit-champagne",
    eyeColor: "#D9B878",
    antennaColor: "#E8900C",
    legLColor: "#F3EEE4",
    legRColor: "#D9B878",
    initRatio: 0.42,
    initDir: 1,
    initSpeed: 58,
  },
  {
    id: "node-azure",
    eyeColor: "#38BDF8",
    antennaColor: "#D9B878",
    legLColor: "#38BDF8",
    legRColor: "#E8900C",
    initRatio: 0.72,
    initDir: -1,
    initSpeed: 66,
  },
];

function wrapRing(s: number, P: number): number {
  return ((s % P) + P) % P;
}

function getPillPerimeter(W: number, H: number): number {
  const R = H / 2;
  const L = Math.max(0, W - 2 * R);
  return 2 * L + 2 * Math.PI * R;
}

function getEdgeTransform(s: number, W: number, H: number) {
  const R = H / 2;
  const L = Math.max(0, W - 2 * R);
  const arcLen = Math.PI * R;
  const out = 7.5;
  const walkR = R + out;

  // Top straight edge
  if (s < L) {
    return { cx: R + s, cy: -out, angle: 0 };
  }
  // Right semicircular pill end (-90deg to +90deg)
  if (s < L + arcLen) {
    const theta = -Math.PI / 2 + (s - L) / R;
    return {
      cx: W - R + Math.cos(theta) * walkR,
      cy: R + Math.sin(theta) * walkR,
      angle: (theta * 180) / Math.PI + 90,
    };
  }
  // Bottom straight edge
  if (s < 2 * L + arcLen) {
    const d = s - (L + arcLen);
    return { cx: W - R - d, cy: H + out, angle: 180 };
  }
  // Left semicircular pill end (+90deg to +270deg)
  const theta = Math.PI / 2 + (s - (2 * L + arcLen)) / R;
  return {
    cx: R + Math.cos(theta) * walkR,
    cy: R + Math.sin(theta) * walkR,
    angle: (theta * 180) / Math.PI + 90,
  };
}

export function NavPerimeterBots({
  navBarRef,
}: {
  navBarRef: React.RefObject<HTMLDivElement | null>;
}) {
  const botElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sparkElRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const navBar = navBarRef.current;
    if (!navBar) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = navBar.offsetWidth || 960;
    let height = navBar.offsetHeight || 60;
    let perimeter = getPillPerimeter(width, height);

    const bots = BOT_SPECS.map((spec) => ({
      s: spec.initRatio * perimeter,
      dir: spec.initDir as 1 | -1,
      speed: spec.initSpeed,
      hop: 0,
      cooldown: 0,
    }));

    let sparkLife = 0;
    let sparkX = 0;
    let sparkY = 0;

    const ro = new ResizeObserver(() => {
      const nextW = navBar.offsetWidth || width;
      const nextH = navBar.offsetHeight || height;
      const nextP = getPillPerimeter(nextW, nextH);
      if (nextP > 0 && perimeter > 0) {
        const scale = nextP / perimeter;
        bots.forEach((b) => {
          b.s = wrapRing(b.s * scale, nextP);
        });
      }
      width = nextW;
      height = nextH;
      perimeter = nextP;
    });
    ro.observe(navBar);

    const renderBots = () => {
      bots.forEach((b, idx) => {
        const el = botElsRef.current[idx];
        if (!el) return;
        const pos = getEdgeTransform(b.s, width, height);
        const hopLift = b.hop > 0 ? Math.sin(b.hop * Math.PI) * -5 : 0;
        el.style.transform = `translate3d(${(pos.cx - 9).toFixed(1)}px, ${(pos.cy - 9 + hopLift).toFixed(1)}px, 0) rotate(${pos.angle}deg) scaleX(${b.dir})`;
      });

      const sparkEl = sparkElRef.current;
      if (sparkEl) {
        if (sparkLife > 0.02) {
          const progress = 1 - sparkLife;
          const sc = 0.6 + progress * 1.9;
          sparkEl.style.opacity = sparkLife.toFixed(2);
          sparkEl.style.transform = `translate3d(${(sparkX - 11).toFixed(1)}px, ${(sparkY - 11).toFixed(1)}px, 0) scale(${sc.toFixed(2)})`;
        } else {
          sparkEl.style.opacity = "0";
        }
      }
    };

    if (prefersReduced) {
      renderBots();
      return () => ro.disconnect();
    }

    const MIN_GAP = 22;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Move all 4 bots along outer outline
      for (let i = 0; i < bots.length; i++) {
        const b = bots[i];
        b.s = wrapRing(b.s + b.dir * b.speed * dt, perimeter);
        if (b.hop > 0) b.hop = Math.max(0, b.hop - dt * 2.8);
        if (b.cooldown > 0) b.cooldown = Math.max(0, b.cooldown - dt);
      }

      // Collision detection & path reversal
      for (let i = 0; i < bots.length; i++) {
        for (let j = i + 1; j < bots.length; j++) {
          const a = bots[i];
          const b = bots[j];

          let diff = b.s - a.s;
          if (diff > perimeter / 2) diff -= perimeter;
          if (diff < -perimeter / 2) diff += perimeter;

          const dist = Math.abs(diff);
          if (dist < MIN_GAP) {
            const sign = diff >= 0 ? 1 : -1;
            const push = (MIN_GAP - dist) * 0.55;
            a.s = wrapRing(a.s - sign * push, perimeter);
            b.s = wrapRing(b.s + sign * push, perimeter);

            if (a.cooldown <= 0 && b.cooldown <= 0) {
              if (a.dir !== b.dir) {
                // Head-on bounce: both reverse path
                a.dir = (a.dir * -1) as 1 | -1;
                b.dir = (b.dir * -1) as 1 | -1;
              } else {
                // Overtake bump: rear bot bounces back into opposite lane
                if (a.speed >= b.speed) {
                  a.dir = (a.dir * -1) as 1 | -1;
                } else {
                  b.dir = (b.dir * -1) as 1 | -1;
                }
              }

              // Slightly modulate speeds so each collision creates new paths
              a.speed = Math.max(46, Math.min(82, a.speed + (Math.random() * 16 - 8)));
              b.speed = Math.max(46, Math.min(82, b.speed + (Math.random() * 16 - 8)));
              a.hop = 1;
              b.hop = 1;
              a.cooldown = 0.25;
              b.cooldown = 0.25;

              const midS = wrapRing(a.s + diff * 0.5, perimeter);
              const sparkPos = getEdgeTransform(midS, width, height);
              sparkX = sparkPos.cx;
              sparkY = sparkPos.cy;
              sparkLife = 1;
            }
          }
        }
      }

      if (sparkLife > 0) {
        sparkLife = Math.max(0, sparkLife - dt * 2.9);
      }

      renderBots();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [navBarRef]);

  return (
    <div className="nav-patrol-track" aria-hidden="true">
      {/* Collision spark ring */}
      <div
        ref={sparkElRef}
        className="absolute left-0 top-0 w-[22px] h-[22px] rounded-full border-2 border-[#E8900C] shadow-[0_0_12px_#2DD4BF] pointer-events-none opacity-0"
      />

      {BOT_SPECS.map((bot, idx) => (
        <div
          key={bot.id}
          ref={(el) => {
            botElsRef.current[idx] = el;
          }}
          className="nav-patrol-bot"
        >
          <svg viewBox="0 0 28 28" className="w-full h-full overflow-visible" fill="none">
            <g className="bot-torso">
              {/* Dual swept antennae + glowing beacon */}
              <path
                d="M10.5 6.5L8.5 2.5M17.5 6.5L19.5 2.5"
                stroke="#D9B878"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="8.5" cy="2.3" r="1.5" fill={bot.antennaColor} />
              <circle cx="19.5" cy="2.3" r="1.5" fill={bot.eyeColor} />

              {/* Swept wing-fins */}
              <path d="M3.2 10.5L6 9.5V16.5L3.2 15.2V10.5Z" fill={bot.antennaColor} />
              <path d="M24.8 10.5L22 9.5V16.5L24.8 15.2V10.5Z" fill={bot.antennaColor} />

              {/* Chamfered Cyber Helm */}
              <path
                d="M8.5 6H19.5L22.5 9.5V16.5L19.5 19H8.5L5.5 16.5V9.5L8.5 6Z"
                fill="#0B1A24"
                stroke="#D9B878"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Curved Dark OLED Visor + Glowing Eye Slits */}
              <path d="M8.2 10H19.8L20.5 12.2V14.5L19 15.8H9L7.5 14.5V12.2L8.2 10Z" fill="#050A0F" />
              <rect x="9.5" y="11.8" width="3.4" height="2" rx="1" fill={bot.eyeColor} />
              <rect x="15.1" y="11.8" width="3.4" height="2" rx="1" fill={bot.eyeColor} />
              <rect x="12.2" y="16.8" width="3.6" height="1.2" rx="0.6" fill={bot.antennaColor} />
            </g>

            {/* Articulated Strut Walking Limbs */}
            <path
              className="bot-leg-l"
              d="M11 19.2L10 23L11.6 25.5"
              stroke={bot.legLColor}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="bot-leg-r"
              d="M17 19.2L18 23L16.4 25.5"
              stroke={bot.legRColor}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
