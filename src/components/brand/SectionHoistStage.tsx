"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHangBot, HangPose, SurfaceTone } from "./SectionHangBot";

export type RidgeShape = "wave" | "chamfer" | "cantilever" | "peaks" | "arch" | "bevel";

interface SectionHoistStageProps {
  children: React.ReactNode;
  shape: RidgeShape;
  fillColor: string;
  accentColor?: string;
  pose?: HangPose;
  surface?: SurfaceTone;
  tag: string;
  alignClass?: string;
  delaySec?: number;
  tiltDir?: 1 | -1;
  preserveSticky?: boolean;
}

const RIDGE_PATHS: Record<RidgeShape, { fill: string; stroke: string }> = {
  wave: {
    fill: "M0,56 C240,12 420,68 720,38 C980,14 1180,8 1440,34 L1440,140 L0,140 Z",
    stroke: "M0,56 C240,12 420,68 720,38 C980,14 1180,8 1440,34",
  },
  chamfer: {
    fill: "M0,48 L340,48 L410,18 L920,18 L980,44 L1210,10 L1440,26 L1440,140 L0,140 Z",
    stroke: "M0,48 L340,48 L410,18 L920,18 L980,44 L1210,10 L1440,26",
  },
  cantilever: {
    fill: "M0,64 L520,26 L760,46 L1160,10 L1440,22 L1440,140 L0,140 Z",
    stroke: "M0,64 L520,26 L760,46 L1160,10 L1440,22",
  },
  peaks: {
    fill: "M0,52 Q180,18 360,44 T740,32 T1160,14 T1440,40 L1440,140 L0,140 Z",
    stroke: "M0,52 Q180,18 360,44 T740,32 T1160,14 T1440,40",
  },
  arch: {
    fill: "M0,62 C360,54 780,6 1190,14 C1310,17 1390,32 1440,44 L1440,140 L0,140 Z",
    stroke: "M0,62 C360,54 780,6 1190,14 C1310,17 1390,32 1440,44",
  },
  bevel: {
    fill: "M0,30 L280,58 L640,28 L1040,50 L1240,12 L1440,32 L1440,140 L0,140 Z",
    stroke: "M0,30 L280,58 L640,28 L1040,50 L1240,12 L1440,32",
  },
};

/** Compute approximate SVG Y coordinate (0..70) along each irregular ridge for xNorm in 0..1 */
function sampleRidgeY(shape: RidgeShape, xNorm: number): number {
  const x = xNorm * 1440;
  switch (shape) {
    case "wave":
      return 34 + Math.sin(xNorm * Math.PI * 2.4) * 18 - xNorm * 16;
    case "chamfer":
      if (x < 340) return 48;
      if (x < 410) return 48 - ((x - 340) / 70) * 30;
      if (x < 920) return 18;
      if (x < 980) return 18 + ((x - 920) / 60) * 26;
      if (x < 1210) return 44 - ((x - 980) / 230) * 34;
      return 10 + ((x - 1210) / 230) * 16;
    case "cantilever":
      if (x < 520) return 64 - (x / 520) * 38;
      if (x < 760) return 26 + ((x - 520) / 240) * 20;
      if (x < 1160) return 46 - ((x - 760) / 400) * 36;
      return 10 + ((x - 1160) / 280) * 12;
    case "peaks":
      return 34 - Math.sin(xNorm * Math.PI * 3.5) * 16;
    case "arch":
      return 58 - Math.sin(xNorm * Math.PI * 0.85) * 44;
    case "bevel":
      if (x < 280) return 30 + (x / 280) * 28;
      if (x < 640) return 58 - ((x - 280) / 360) * 30;
      if (x < 1040) return 28 + ((x - 640) / 400) * 22;
      if (x < 1240) return 50 - ((x - 1040) / 200) * 38;
      return 12 + ((x - 1240) / 200) * 20;
  }
}

export function SectionHoistStage({
  children,
  shape,
  fillColor,
  accentColor = "#D9B878",
  pose = "hoist",
  surface = "dark",
  tag,
  delaySec = 0,
  tiltDir = 1,
  preserveSticky = false,
}: SectionHoistStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const ridgeRef = useRef<HTMLDivElement>(null);
  const botScrollRef = useRef<HTMLDivElement>(null);
  const botHopRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const [isLeaping, setIsLeaping] = useState(false);

  const curve = RIDGE_PATHS[shape];

  // Scroll-scrubbed irregular ridge + hoisting illusion
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (ridgeRef.current) {
        gsap.fromTo(
          ridgeRef.current,
          { y: 26, scaleY: 0.78 },
          {
            y: 0,
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 95%",
              end: "top 35%",
              scrub: 0.6,
            },
          }
        );
      }

      if (botScrollRef.current) {
        gsap.fromTo(
          botScrollRef.current,
          { y: 24 },
          {
            y: -4,
            ease: "none",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 95%",
              end: "top 30%",
              scrub: 0.65,
            },
          }
        );
      }

      if (bodyRef.current) {
        gsap.fromTo(
          bodyRef.current,
          {
            y: preserveSticky ? 20 : 34,
            rotate: preserveSticky ? 0 : tiltDir * 0.45,
          },
          {
            y: 0,
            rotate: 0,
            ease: "none",
            clearProps: "transform",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 95%",
              end: "top 42%",
              scrub: 0.65,
            },
          }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [tiltDir, preserveSticky]);

  // Acrobatic End-to-End Monkey-Bot Leaping Choreography across Each Ridge
  useEffect(() => {
    const hopEl = botHopRef.current;
    const rippleEl = rippleRef.current;
    const stageEl = stageRef.current;
    if (!hopEl || !stageEl) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minX = 0.06;
    const maxX = 0.88;
    const span = maxX - minX;
    const hopCount = 4; // 4 bouncy parabolic parkour leaps end-to-end
    const oneWaySec = 5.8;
    let accumSec = delaySec * 2.4;
    let lastTime = performance.now();
    let rafId = 0;
    let lastLeapFlag = false;
    let isInView = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        const wasHidden = !isInView;
        isInView = entry.isIntersecting;
        if (wasHidden && isInView && !prefersReduced) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "240px" }
    );
    io.observe(stageEl);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!prefersReduced && !isHoveredRef.current) {
        accumSec += dt;
      }

      const stageW = stageEl.clientWidth || 1200;
      const isDesktop = stageW >= 640;
      const ridgeH = isDesktop ? 126 : 94;
      const ridgeTopOffset = isDesktop ? -68 : -46;

      // Ping-pong progress 0 -> 1 -> 0 across ends
      const totalCycle = oneWaySec * 2;
      const cyclePos = (accumSec % totalCycle) / oneWaySec; // 0..2
      const goingRight = cyclePos < 1;
      const u = goingRight ? cyclePos : 2 - cyclePos; // 0..1

      // Brief playful stance at each end before vaulting back
      const edgePausedU = Math.min(1, Math.max(0, (u - 0.05) / 0.90));
      const xNorm = minX + edgePausedU * span;

      // Parabolic jump arc + Squash-and-Stretch parkour physics
      const leapPhase = (edgePausedU * hopCount) % 1;
      const inEdgeRest = u < 0.05 || u > 0.95;
      const sinArc = inEdgeRest ? 0 : Math.sin(leapPhase * Math.PI);
      const jumpLift = Math.pow(sinArc, 0.88) * (isDesktop ? 52 : 34);
      const midAir = sinArc > 0.16;

      // Landing / takeoff squash vs mid-air elongation
      let scaleY = 1;
      let scaleX = 1;
      if (!inEdgeRest) {
        if (sinArc < 0.14) {
          const squashAmt = 1 - sinArc / 0.14;
          scaleY = 1 - 0.14 * squashAmt;
          scaleX = 1 + 0.12 * squashAmt;
        } else if (sinArc > 0.2 && sinArc < 0.65) {
          const stretchAmt = Math.sin(((sinArc - 0.2) / 0.45) * Math.PI);
          scaleY = 1 + 0.09 * stretchAmt;
          scaleX = 1 - 0.06 * stretchAmt;
        }
      }

      if (midAir !== lastLeapFlag) {
        lastLeapFlag = midAir;
        setIsLeaping(midAir);
      }

      // Compute exact ridge surface Y under xNorm
      const ridgeY = sampleRidgeY(shape, xNorm);
      const ridgeSurfacePx = ridgeTopOffset + (ridgeY / 140) * ridgeH;
      const botFootY = ridgeSurfacePx - (isDesktop ? 76 : 62) - jumpLift;
      const botX = xNorm * stageW - (isDesktop ? 38 : 30);

      // Athletic pitch angle matching ascent / peak / descent
      const dir = goingRight ? 1 : -1;
      const leapTilt = inEdgeRest ? 0 : Math.cos(leapPhase * Math.PI) * -17 * dir;

      hopEl.style.transform = `translate3d(${botX.toFixed(1)}px, ${botFootY.toFixed(1)}px, 0) rotate(${leapTilt.toFixed(1)}deg) scaleX(${(dir * scaleX).toFixed(3)}) scaleY(${scaleY.toFixed(3)})`;

      // Update glowing touchdown ripple on the ridge when landing/pushing off
      if (rippleEl) {
        const rippleFade = inEdgeRest ? 0 : Math.max(0, 1 - sinArc / 0.48);
        const rippleScale = 0.55 + (1 - rippleFade) * 1.15;
        rippleEl.style.opacity = (rippleFade * 0.85).toFixed(2);
        rippleEl.style.transform = `translate3d(${(xNorm * stageW).toFixed(1)}px, ${ridgeSurfacePx.toFixed(1)}px, 0) translate(-50%, -50%) scale(${rippleScale.toFixed(2)})`;
      }

      if (!prefersReduced && isInView) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (prefersReduced) {
      const stageW = stageEl.clientWidth || 1200;
      const ridgeY = sampleRidgeY(shape, 0.86);
      const ridgeSurfacePx = -68 + (ridgeY / 140) * 126;
      hopEl.style.transform = `translate3d(${(0.86 * stageW - 38).toFixed(1)}px, ${(ridgeSurfacePx - 76).toFixed(1)}px, 0)`;
    } else {
      // Initial rest placement before intersection triggers continuous rAF
      const stageW = stageEl.clientWidth || 1200;
      const isDesktop = stageW >= 640;
      const ridgeY = sampleRidgeY(shape, 0.06);
      const ridgeSurfacePx = (isDesktop ? -68 : -46) + (ridgeY / 140) * (isDesktop ? 126 : 94);
      hopEl.style.transform = `translate3d(${(0.06 * stageW - (isDesktop ? 38 : 30)).toFixed(1)}px, ${(ridgeSurfacePx - (isDesktop ? 76 : 62)).toFixed(1)}px, 0)`;
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [shape, delaySec]);

  return (
    <div ref={stageRef} className="relative w-full">
      {/* Overlapping Irregular Architectural Crest + Leaping End-to-End Monkey-Bot */}
      <div className="relative h-0 w-full z-30 pointer-events-none">
        <div
          ref={ridgeRef}
          className="absolute inset-x-0 -top-[46px] sm:-top-[68px] h-[94px] sm:h-[126px] origin-bottom will-change-transform"
        >
          <svg
            viewBox="0 0 1440 140"
            preserveAspectRatio="none"
            className="w-full h-full block drop-shadow-[0_-6px_14px_rgba(6,13,18,0.2)]"
            aria-hidden="true"
          >
            <path d={curve.fill} fill={fillColor} />
            <path
              d={curve.stroke}
              fill="none"
              stroke={accentColor}
              strokeWidth="2.5"
              strokeOpacity="0.7"
            />
          </svg>
        </div>

        {/* Touchdown Python Shock Ripple + Monkey Robot Leaping Peak-to-Peak */}
        <div ref={botScrollRef} className="relative z-40 will-change-transform">
          <div
            ref={rippleRef}
            className="absolute left-0 top-0 w-14 h-4 rounded-full border border-[#2DD4BF]/80 shadow-[0_0_14px_rgba(255,212,59,0.65)] bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.35),rgba(255,212,59,0.12)_55%,transparent_80%)] pointer-events-none opacity-0"
            aria-hidden="true"
          />
          <div
            ref={botHopRef}
            className="monkey-leap-runner absolute left-0 top-0 origin-bottom will-change-transform"
          >
            <SectionHangBot
              inlineMode
              pose={pose}
              surface={surface}
              tag={tag}
              delaySec={delaySec}
              withHoistCables={!isLeaping}
              isLeaping={isLeaping}
              onHoverChange={(h) => {
                isHoveredRef.current = h;
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Section Content Hoisted by the Ridge */}
      <div
        ref={bodyRef}
        className="relative z-10 will-change-transform"
        style={{ backgroundColor: fillColor }}
      >
        {children}
      </div>
    </div>
  );
}
