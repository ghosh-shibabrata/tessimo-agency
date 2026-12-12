"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { TessimoIcon } from "@/components/brand/TessimoIcon";

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroTextRef.current) {
        gsap.from(heroTextRef.current.children, {
          y: 22,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const ripples: Ripple[] = [];
    let pointerX = width * 0.5;
    let pointerY = height * 0.45;
    let lastRippleTime = 0;

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnRipple = (x: number, y: number, strong = false) => {
      ripples.push({
        x,
        y,
        r: strong ? 12 : 4,
        maxR: strong ? 340 : 210,
        alpha: strong ? 0.55 : 0.3,
        color: strong ? "#E8900C" : "#D9B878",
      });
      if (ripples.length > 24) ripples.shift();
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      const now = performance.now();
      if (now - lastRippleTime > 120) {
        spawnRipple(pointerX, pointerY, false);
        lastRippleTime = now;
      }
    };

    const onClick = (e: MouseEvent) => {
      spawnRipple(e.clientX, e.clientY, true);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    canvas.addEventListener("click", onClick);

    let rafId = 0;
    let t = 0;

    const render = () => {
      t += prefersReduced ? 0 : 0.008;

      // Deep ocean-slate gradient atmospheric canvas
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, "#0E2330");
      bg.addColorStop(0.5, "#0B1A24");
      bg.addColorStop(1, "#071219");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Ambient warm golden dawn glow following cursor subtly
      const halo = ctx.createRadialGradient(
        pointerX * 0.3 + width * 0.35,
        pointerY * 0.3 + height * 0.22,
        20,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.65
      );
      halo.addColorStop(0, "rgba(232, 144, 12, 0.14)");
      halo.addColorStop(0.35, "rgba(18, 96, 156, 0.18)");
      halo.addColorStop(1, "rgba(11, 26, 36, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Architectural wave contour lines (mangrove water ripples)
      const waveCount = 14;
      for (let i = 0; i < waveCount; i++) {
        const yBase = height * 0.2 + (i / waveCount) * (height * 0.65);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          const distToMouse = Math.hypot(x - pointerX, yBase - pointerY);
          const mouseLift = Math.max(0, 1 - distToMouse / 320) * 18;
          const waveY =
            yBase +
            Math.sin(x * 0.004 + t * 1.4 + i * 0.5) * 14 +
            Math.cos(x * 0.008 - t + i) * 6 -
            mouseLift;
          if (x === 0) ctx.moveTo(x, waveY);
          else ctx.lineTo(x, waveY);
        }
        ctx.strokeStyle =
          i % 4 === 0
            ? "rgba(217, 184, 120, 0.13)"
            : "rgba(243, 238, 228, 0.045)";
        ctx.lineWidth = i % 4 === 0 ? 1.4 : 1;
        ctx.stroke();
      }

      // Draw interactive ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.6;
        rp.alpha *= 0.968;
        if (rp.alpha < 0.01 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = rp.alpha;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0B1A24] text-[#F3EEE4]"
    >
      {/* Interactive Water / Topographic Ripple Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        aria-hidden="true"
      />

      {/* Center Editorial Focal Monument */}
      <div
        ref={heroTextRef}
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 sm:px-6 text-center pointer-events-none pt-24 sm:pt-24 pb-4 sm:pb-5"
      >
        <div className="mb-4 sm:mb-5 inline-flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-1.5 border border-[#D9B878]/35 bg-[#0B1A24]/60 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#E8900C]" />
          <span className="caps text-[#D9B878] text-[10px] sm:text-[11.5px]">
            AI &amp; Software Engineering Company
          </span>
        </div>

        <h2 className="d text-[clamp(34px,7.1vw,104px)] text-[#F3EEE4] leading-[0.94] tracking-[-0.025em] max-w-[14ch]">
          Engineering <em className="text-[#E8900C]">intelligence.</em>{" "}
          Building <em className="text-[#D9B878]">what&apos;s next.</em>
        </h2>

        <p className="mt-5 sm:mt-6 max-w-[56ch] text-[14px] sm:text-[18px] text-[#CFC8BB] leading-relaxed font-normal pointer-events-auto">
          We build intelligent software, custom web and SaaS platforms, AI agents, and business automation systems that help ambitious organizations scale beyond manual operations.
        </p>

        {/* Pointer interactive CTAs */}
        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pointer-events-auto w-full max-w-xs sm:max-w-none">
          <a href="#contact" className="btn-ed btn-ivory caps w-full sm:w-auto justify-center">
            <span>Start a project</span>
            <span className="ar">→</span>
          </a>
          <a
            href="#why-different"
            className="caps ul-link text-[#D9B878] px-3 py-2"
          >
            Why Tessimo
          </a>
        </div>
      </div>

      {/* Subtle Floating Emblem Top-Center Background Accent */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none"
        aria-hidden="true"
      >
        <TessimoIcon size={640} variant="solid" />
      </div>

      {/* =================================================================
          HERO BOTTOM ARCHITECTURAL FOOTER BAR (No overlap on any height)
         ================================================================= */}
      <div className="relative z-20 px-0 pt-4 pb-6 sm:pb-8 bg-gradient-to-t from-[#071219]/90 via-[#071219]/45 to-transparent pointer-events-none">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr_1.1fr] items-end gap-6 pr-16 sm:pr-20 md:pr-48 lg:pr-56">
            <div>
              <h1 className="caps text-[#D9B878] mb-1.5">
                Tessimo Technology · Beyond Software. Into Intelligence.
              </h1>
              <p className="d italic text-[clamp(20px,2.2vw,34px)] text-[#F3EEE4] leading-[1.06]">
                Less manual. More momentum.
              </p>
            </div>

            <a
              href="#architecture"
              className="hidden md:flex flex-col items-center gap-3 justify-self-center caps text-[#F3EEE4] pointer-events-auto"
            >
              <i className="hero-drip block" aria-hidden="true" />
              <span>Scroll</span>
            </a>

            <div className="hidden md:flex flex-col gap-1.5 justify-self-end text-right caps text-[#F3EEE4]">
              <span>AI AGENTS · CUSTOM SOFTWARE · AUTOMATION</span>
              <small className="text-[11px] tracking-[0.06em] opacity-80 font-medium normal-case">
                hello@tessimo.in · @tessimo.ai · +91 74329 34247
              </small>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
