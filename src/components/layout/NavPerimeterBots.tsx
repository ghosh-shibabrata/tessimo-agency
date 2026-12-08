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

function getEdgeTransform(s: number, W: number, H: number) {
  if (s < W) {
    return { cx: s, cy: -7.5, angle: 0 };
  }
  if (s < W + H) {
    return { cx: W + 7.5, cy: s - W, angle: 90 };
  }
  if (s < 2 * W + H) {
    return { cx: W - (s - W - H), cy: H + 7.5, angle: 180 };
  }
  return { cx: -7.5, cy: H - (s - 2 * W - H), angle: 270 };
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
    let perimeter = 2 * (width + height);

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
      const nextP = 2 * (nextW + nextH);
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
          <svg viewBox="0 0 24 24" className="w-full h-full overflow-visible" fill="none">
            <g className="bot-torso">
              {/* Antenna + glowing beacon */}
              <line x1="12" y1="5" x2="12" y2="1" stroke="#D9B878" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="12" cy="1" r="1.8" fill={bot.antennaColor} />
              {/* Side ears */}
              <rect x="2.5" y="9" width="2" height="4" rx="1" fill={bot.antennaColor} />
              <rect x="19.5" y="9" width="2" height="4" rx="1" fill={bot.antennaColor} />
              {/* Robot Head Chassis */}
              <rect x="4.5" y="5" width="15" height="11" rx="3" fill="#0B1A24" stroke="#D9B878" strokeWidth="1.5" />
              {/* Visor + Glowing Eyes */}
              <rect x="6.8" y="7.5" width="10.4" height="5" rx="1.6" fill="#060D12" />
              <circle cx="9.6" cy="10" r="1.35" fill={bot.eyeColor} />
              <circle cx="14.4" cy="10" r="1.35" fill={bot.eyeColor} />
            </g>
            {/* Animated Walking Legs */}
            <line className="bot-leg-l" x1="9" y1="16" x2="9" y2="23" stroke={bot.legLColor} strokeWidth="2.1" strokeLinecap="round" />
            <line className="bot-leg-r" x1="15" y1="16" x2="15" y2="23" stroke={bot.legRColor} strokeWidth="2.1" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}
