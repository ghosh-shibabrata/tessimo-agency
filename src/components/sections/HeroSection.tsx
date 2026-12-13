"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { TessimoIcon } from "@/components/brand/TessimoIcon";
import {
  WhatsAppLogo,
  InstagramLogo,
  FacebookLogo,
  XLogo,
} from "@/components/brand/SocialIcons";

interface SphereVertex {
  ox: number;
  oy: number;
  oz: number;
  sx0: number;
  sy0: number;
  sz0: number;
  size: number;
  tone: "pyblue" | "teal" | "pygold" | "saffron";
  phase: number;
  isRing?: boolean;
  ringTilt?: number;
  ringAngle?: number;
}

/** Sample 3D particle coordinates forming Tessimo's sculpted Winged 'T' emblem */
function sampleWingedTVertex(i: number, total: number): { sx0: number; sy0: number; sz0: number } {
  const frac = i / Math.max(1, total - 1);
  // Deterministic micro-jitter without Math.random so SSR & frames remain silky consistent
  const jx = Math.sin(i * 19.73) * 0.045;
  const jy = Math.cos(i * 31.17) * 0.038;
  const jz = Math.sin(i * 11.41) * 0.14;

  // 52% points sculpt sweeping top Winged crossbar, 48% points sculpt curved vertical Blade
  if (frac < 0.52) {
    const u = frac / 0.52; // 0 -> 1 across curved wing
    const x = -0.82 + u * 1.66 + jx;
    const arch = -0.58 - Math.sin(u * Math.PI) * 0.11 + u * 0.06;
    // Wing thickens in middle and tapers at leading tip
    const thickness = (1 - Math.abs(u - 0.45) * 0.75) * 0.16;
    const band = (((i % 5) - 2) / 2) * thickness;
    return { sx0: x, sy0: arch + band + jy, sz0: jz };
  }

  const v = (frac - 0.52) / 0.48; // 0 -> 1 down stem to curled heel
  const stemCurveX = -0.14 + Math.pow(v, 2.2) * 0.24 - Math.sin(v * Math.PI) * 0.08;
  const y = -0.44 + v * 1.18 + jy;
  const stemWidth = (1 - v * 0.35) * 0.14;
  const side = (((i % 5) - 2) / 2) * stemWidth;
  return { sx0: stemCurveX + side + jx, sy0: y, sz0: jz };
}

const LIVE_FOCUS_TAGS = [
  "AI & Software Engineering Company",
  "Custom AI Agents & RAG Systems",
  "Full-Stack SaaS & Cloud Architecture",
  "24/7 Business & CRM Automation",
];

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroBottomRef = useRef<HTMLDivElement>(null);
  const veilBgRef = useRef<HTMLDivElement>(null);
  const veilWrapRef = useRef<HTMLDivElement>(null);
  const introMarkRef = useRef<HTMLDivElement>(null);
  const introStrokeRef = useRef<SVGPathElement>(null);
  const introWordRef = useRef<HTMLDivElement>(null);
  const introLineRef = useRef<HTMLDivElement>(null);
  const orbitPillsRef = useRef<HTMLDivElement>(null);
  const [tagIndex, setTagIndex] = useState(0);

  // Subtle top focus badge ticker
  useEffect(() => {
    const id = window.setInterval(() => {
      setTagIndex((prev) => (prev + 1) % LIVE_FOCUS_TAGS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  // Fluid Kinetic Brand Stroke & Atmospheric Cloud Reveal (~1.15s, non-blocking)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        if (veilWrapRef.current) veilWrapRef.current.style.display = "none";
        if (veilBgRef.current) veilBgRef.current.style.display = "none";
        if (canvasRef.current) canvasRef.current.style.zIndex = "0";
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (veilWrapRef.current) veilWrapRef.current.style.display = "none";
          if (veilBgRef.current) veilBgRef.current.style.display = "none";
          if (canvasRef.current) canvasRef.current.style.zIndex = "0";
        },
      });

      // Stage 1: Crisp vector Winged 'T' stroke draw + clean Wordmark & hairline gradient bar
      if (introStrokeRef.current) {
        const len = introStrokeRef.current.getTotalLength?.() || 280;
        tl.fromTo(
          introStrokeRef.current,
          { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 },
          { strokeDashoffset: 0, fillOpacity: 1, duration: 0.44, ease: "power3.out" }
        );
      }

      if (introWordRef.current) {
        tl.fromTo(
          introWordRef.current,
          { y: 12, opacity: 0, letterSpacing: "0.08em" },
          { y: 0, opacity: 1, letterSpacing: "-0.025em", duration: 0.36, ease: "power3.out" },
          "-=0.34"
        );
      }

      if (introLineRef.current) {
        tl.fromTo(
          introLineRef.current,
          { scaleX: 0, opacity: 0.6 },
          { scaleX: 1, opacity: 1, duration: 0.32, ease: "power2.out" },
          "-=0.28"
        );
      }

      // Stage 2: Smoothly glide brand caption away & dissolve backing veil as 3D Particles morph into Sphere
      if (introMarkRef.current && veilWrapRef.current) {
        tl.to(
          introMarkRef.current,
          {
            scale: 1.15,
            y: -18,
            opacity: 0,
            duration: 0.45,
            ease: "power3.in",
          },
          "+=0.14"
        )
          .to(
            veilWrapRef.current,
            {
              opacity: 0,
              duration: 0.35,
              ease: "power2.out",
            },
            "-=0.25"
          )
          .add(() => {
            if (canvasRef.current) canvasRef.current.style.zIndex = "0";
          })
          .to(
            veilBgRef.current,
            {
              opacity: 0,
              duration: 0.45,
              ease: "power2.out",
            },
            "<"
          );
      }

      // Stage 3: Smooth stagger reveal right as Hero headline emerges behind newly formed 3D sphere
      if (heroTextRef.current) {
        tl.from(
          heroTextRef.current.children,
          {
            y: 22,
            scale: 0.98,
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.32"
        );
      }
    });
    return () => ctx.revert();
  }, []);

  // Real 3D-Projected Volumetric Fibonacci Hologram Sphere + Orbiting Gyro Rings + Click Wave
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    // Generate 3D Fibonacci Lattice Sphere + 2 Tilted Orbital Rings + Initial T-Crest Morph Positions
    const buildVertices = (): SphereVertex[] => {
      const pts: SphereVertex[] = [];
      const sphereCount = width < 640 ? 220 : 390;
      const ringCount = width < 640 ? 72 : 120;
      const totalVerts = sphereCount + ringCount * 2;
      const goldenRatio = (1 + Math.sqrt(5)) / 2;

      for (let i = 0; i < sphereCount; i++) {
        const t = i / sphereCount;
        const inc = Math.acos(1 - 2 * t);
        const az = (2 * Math.PI * i) / goldenRatio;
        const tonePalette: SphereVertex["tone"][] = ["pyblue", "teal", "pygold", "saffron"];
        const tPos = sampleWingedTVertex(i, totalVerts);
        pts.push({
          ox: Math.sin(inc) * Math.cos(az),
          oy: Math.sin(inc) * Math.sin(az),
          oz: Math.cos(inc),
          sx0: tPos.sx0,
          sy0: tPos.sy0,
          sz0: tPos.sz0,
          size: i % 9 === 0 ? 2.8 : i % 3 === 0 ? 2.0 : 1.4,
          tone: tonePalette[i % tonePalette.length],
          phase: i * 0.23,
        });
      }

      // 2 Orbiting Equatorial Python Energy Rings
      for (let r = 0; r < 2; r++) {
        const tilt = r === 0 ? 0.56 : -0.48;
        const radiusScale = r === 0 ? 1.24 : 1.38;
        for (let i = 0; i < ringCount; i++) {
          const globalIdx = sphereCount + r * ringCount + i;
          const tPos = sampleWingedTVertex(globalIdx, totalVerts);
          const a = (i / ringCount) * Math.PI * 2;
          const x = Math.cos(a) * radiusScale;
          const y0 = 0;
          const z0 = Math.sin(a) * radiusScale;
          const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
          const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
          pts.push({
            ox: x,
            oy: y,
            oz: z,
            sx0: tPos.sx0,
            sy0: tPos.sy0,
            sz0: tPos.sz0,
            size: i % 6 === 0 ? 2.4 : 1.35,
            tone: r === 0 ? (i % 2 === 0 ? "pyblue" : "teal") : i % 2 === 0 ? "pygold" : "saffron",
            phase: a * 2,
            isRing: true,
            ringTilt: r === 0 ? 1 : -1,
            ringAngle: a,
          });
        }
      }
      return pts;
    };

    let vertices = buildVertices();

    interface ClickPulse {
      x: number;
      y: number;
      r: number;
      maxR: number;
      alpha: number;
      shockProgress: number;
    }
    const clickPulses: ClickPulse[] = [];

    let targetRotX = 0.22;
    let targetRotY = 0;
    let rotX = 0.22;
    let rotY = 0;
    let pointerNormX = 0;
    let pointerNormY = 0;

    const onResize = () => {
      setCanvasSize();
      vertices = buildVertices();
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerNormX = (e.clientX / width - 0.5) * 2;
      pointerNormY = (e.clientY / height - 0.5) * 2;
      targetRotX = 0.22 + pointerNormY * 0.42;
      targetRotY = pointerNormX * 0.65;
    };

    const onClick = (e: MouseEvent) => {
      clickPulses.push({
        x: e.clientX,
        y: e.clientY,
        r: 14,
        maxR: Math.max(width, height) * 0.55,
        alpha: 0.78,
        shockProgress: 0,
      });
      if (clickPulses.length > 6) clickPulses.shift();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    canvas.addEventListener("click", onClick);

    let rafId = 0;
    let isInView = true;
    let t = 0;
    const mountMs = performance.now();
    const projected: { sx: number; sy: number; z: number; alpha: number; r: number; tone: string; isFront: boolean }[] = [];

    const io = new IntersectionObserver(
      ([entry]) => {
        const wasHidden = !isInView;
        isInView = entry.isIntersecting;
        if (wasHidden && isInView && !prefersReduced) {
          rafId = requestAnimationFrame(render);
        }
      },
      { rootMargin: "150px" }
    );
    io.observe(canvas);

    const render = () => {
      t += prefersReduced ? 0 : 0.014;
      const elapsedSec = (performance.now() - mountMs) / 1000;
      // 0..0.48s: hold sculpted 3D Particle Winged 'T' emblem -> 0.48..1.28s: spiral morph into 3D Sphere!
      const rawMorph = prefersReduced ? 1 : Math.max(0, Math.min(1, (elapsedSec - 0.48) / 0.8));
      const sphereMorph =
        rawMorph < 0.5
          ? 4 * rawMorph * rawMorph * rawMorph
          : 1 - Math.pow(-2 * rawMorph + 2, 3) / 2;

      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY + t * 0.24 - rotY) * 0.05;
      // During pure T emblem phase, keep slight gentle breathing rotation around facing view
      const activeRotY = rotY * sphereMorph + Math.sin(t * 1.4) * 0.16 * (1 - sphereMorph);
      const activeRotX = rotX * sphereMorph + 0.06 * (1 - sphereMorph);

      // 1. Deep Obsidian Atmosphere Base
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, "#081722");
      bg.addColorStop(0.5, "#0B1A24");
      bg.addColorStop(1, "#050D13");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const sphereRadius = Math.min(width, height) * (width < 640 ? 0.37 : 0.34);
      const fov = sphereRadius * 3.1;

      // 2. Unified Python Blue + Teal + Gold Volumetric Core Halo
      const coreGlow = ctx.createRadialGradient(
        cx + pointerNormX * 45,
        cy + pointerNormY * 35,
        sphereRadius * 0.08,
        cx,
        cy,
        sphereRadius * 1.95
      );
      coreGlow.addColorStop(0, "rgba(45, 212, 191, 0.24)");
      coreGlow.addColorStop(0.32, "rgba(55, 118, 171, 0.24)");
      coreGlow.addColorStop(0.65, "rgba(255, 212, 59, 0.12)");
      coreGlow.addColorStop(1, "rgba(11, 26, 36, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // Update Shock Pulses
      let activeShock = 0;
      for (let i = clickPulses.length - 1; i >= 0; i--) {
        const p = clickPulses[i];
        p.r += 5.4;
        p.alpha *= 0.955;
        p.shockProgress = Math.min(1, p.r / p.maxR);
        activeShock = Math.max(activeShock, (1 - p.shockProgress) * 0.28);
        if (p.alpha < 0.015) clickPulses.splice(i, 1);
      }

      const cosY = Math.cos(activeRotY);
      const sinY = Math.sin(activeRotY);
      const cosX = Math.cos(activeRotX);
      const sinX = Math.sin(activeRotX);

      projected.length = 0;

      // 3. Project All 3D Particles: Winged 'T' Crest -> Morph Helix -> Sphere & Gyro Rings + Quantum Field
      const vortexTwist = Math.sin(sphereMorph * Math.PI) * 1.1;
      for (let i = 0; i < vertices.length; i++) {
        const v = vertices[i];
        const morph = v.isRing
          ? 1 + Math.sin(t * 1.8 + v.phase) * 0.03 + activeShock * 0.65
          : 1 +
            Math.sin(v.ox * 3.4 + t * 1.6) * Math.cos(v.oy * 3.1 - t * 1.2) * 0.075 +
            activeShock;

        let targetX = v.ox * morph;
        let targetY = v.oy * morph;
        let targetZ = v.oz * morph;

        // Extra counter-spin for orbital rings
        if (v.isRing && v.ringTilt) {
          const ra = t * 0.35 * v.ringTilt;
          const cr = Math.cos(ra);
          const sr = Math.sin(ra);
          const rx = targetX * cr - targetZ * sr;
          const rz = targetX * sr + targetZ * cr;
          targetX = rx;
          targetZ = rz;
        }

        // Interpolate cleanly from Sculpted 3D T Crest -> Sphere vertex with subtle spiral vortex
        let x = v.sx0 + (targetX - v.sx0) * sphereMorph;
        let y = v.sy0 + (targetY - v.sy0) * sphereMorph;
        let z = v.sz0 + (targetZ - v.sz0) * sphereMorph;

        if (vortexTwist > 0.01) {
          const spinA = vortexTwist * (v.phase % 2 === 0 ? 1 : -0.8);
          const cs = Math.cos(spinA);
          const ss = Math.sin(spinA);
          const vx = x * cs - z * ss;
          const vz = x * ss + z * cs;
          x = vx;
          z = vz;
        }

        // 3D Y-axis rotation
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        // 3D X-axis rotation
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const wz = z2 * sphereRadius;
        const scale = fov / (fov + wz + sphereRadius * 0.6);
        let sx = cx + x1 * sphereRadius * scale;
        let sy = cy + y2 * sphereRadius * scale;

        // Subtle Quantum Cursor Repulsion Forcefield on Screen Space
        const cursorX = (pointerNormX * 0.5 + 0.5) * width;
        const cursorY = (pointerNormY * 0.5 + 0.5) * height;
        const dxC = sx - cursorX;
        const dyC = sy - cursorY;
        const distC = Math.hypot(dxC, dyC);
        if (sphereMorph > 0.7 && distC > 1 && distC < 120) {
          const push = (1 - distC / 120) * 18 * sphereMorph;
          sx += (dxC / distC) * push;
          sy += (dyC / distC) * push;
        }

        const depthAlpha = Math.max(0.18, Math.min(1, (z2 + 1.15) * 0.52));

        projected.push({
          sx,
          sy,
          z: wz,
          alpha: depthAlpha,
          r: v.size * scale * (1 + (1 - sphereMorph) * 0.25),
          tone: v.tone,
          isFront: z2 > 0.1 || sphereMorph < 0.35,
        });
      }

      // Draw Orbiting 3D Python Energy Strip Beams on Both Gyro Rings (fade in as sphere forms)
      const streamConfigs = [
        { tilt: 0.56, radius: 1.24, speed: 1.35, dir: 1, leadColor: [45, 212, 191], tailColor: [55, 118, 171] },
        { tilt: -0.48, radius: 1.38, speed: 1.15, dir: -1, leadColor: [255, 212, 59], tailColor: [232, 144, 12] },
      ];
      const streamSteps = 34;
      const streamArc = Math.PI * 0.52;
      if (sphereMorph > 0.25) {
        for (const sc of streamConfigs) {
          const headAng = t * sc.speed * sc.dir;
          ctx.save();
          ctx.lineCap = "round";
          for (let k = 0; k < streamSteps - 1; k++) {
            const frac0 = k / (streamSteps - 1);
            const frac1 = (k + 1) / (streamSteps - 1);
            const a0 = headAng - (1 - frac0) * streamArc * sc.dir;
            const a1 = headAng - (1 - frac1) * streamArc * sc.dir;

            const projectRing = (ang: number) => {
              const x0 = Math.cos(ang) * sc.radius;
              const z0 = Math.sin(ang) * sc.radius;
              const y0 = -z0 * Math.sin(sc.tilt);
              const zt = z0 * Math.cos(sc.tilt);
              const ra = t * 0.35 * sc.dir;
              const rx = x0 * Math.cos(ra) - zt * Math.sin(ra);
              const rz = x0 * Math.sin(ra) + zt * Math.cos(ra);
              const x1 = rx * cosY - rz * sinY;
              const z1 = rx * sinY + rz * cosY;
              const y2 = y0 * cosX - z1 * sinX;
              const z2 = y0 * sinX + z1 * cosX;
              const wz = z2 * sphereRadius;
              const scl = fov / (fov + wz + sphereRadius * 0.6);
              return {
                x: cx + x1 * sphereRadius * scl,
                y: cy + y2 * sphereRadius * scl,
                depth: Math.max(0.18, Math.min(1, (z2 + 1.1) * 0.5)),
              };
            };

            const p0 = projectRing(a0);
            const p1 = projectRing(a1);
            const rC = Math.round(sc.tailColor[0] + (sc.leadColor[0] - sc.tailColor[0]) * frac0);
            const gC = Math.round(sc.tailColor[1] + (sc.leadColor[1] - sc.tailColor[1]) * frac0);
            const bC = Math.round(sc.tailColor[2] + (sc.leadColor[2] - sc.tailColor[2]) * frac0);
            const segAlpha = Math.pow(frac0, 0.8) * p0.depth * 0.85 * sphereMorph;

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(${rC}, ${gC}, ${bC}, ${segAlpha.toFixed(3)})`;
            ctx.lineWidth = (1.2 + frac0 * 2.6) * p0.depth;
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Draw geodesic bright arcs across select front surface vertices
      const frontNodes = projected.filter((p) => p.isFront && p.r > 1.75);
      const maxArcDist = width < 640 ? 64 : 86;
      ctx.lineWidth = 0.85;
      for (let i = 0; i < frontNodes.length; i++) {
        const a = frontNodes[i];
        for (let j = i + 1; j < frontNodes.length; j++) {
          const b = frontNodes[j];
          const d = Math.hypot(b.sx - a.sx, b.sy - a.sy);
          if (d < maxArcDist) {
            const lineAlpha = (1 - d / maxArcDist) * 0.34;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle =
              a.tone === "pygold" || a.tone === "saffron"
                ? `rgba(255, 212, 59, ${lineAlpha})`
                : a.tone === "pyblue"
                  ? `rgba(55, 118, 171, ${lineAlpha * 1.15})`
                  : `rgba(45, 212, 191, ${lineAlpha})`;
            ctx.stroke();
          }
        }
      }

      // Draw Depth-Sorted 3D Volumetric Particles
      projected.sort((a, b) => b.z - a.z);
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.r, 0, Math.PI * 2);
        if (p.tone === "saffron") {
          ctx.fillStyle = `rgba(232, 144, 12, ${p.alpha * 0.92})`;
        } else if (p.tone === "pygold") {
          ctx.fillStyle = `rgba(255, 212, 59, ${p.alpha * 0.92})`;
        } else if (p.tone === "pyblue") {
          ctx.fillStyle = `rgba(55, 118, 171, ${p.alpha * 0.95})`;
        } else {
          ctx.fillStyle = `rgba(45, 212, 191, ${p.alpha * 0.95})`;
        }
        ctx.fill();

        if (p.isFront && p.r > 2.3) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, p.r * 2.5, 0, Math.PI * 2);
          ctx.fillStyle =
            p.tone === "pygold" || p.tone === "saffron"
              ? `rgba(255, 212, 59, ${p.alpha * 0.14})`
              : p.tone === "pyblue"
                ? `rgba(55, 118, 171, ${p.alpha * 0.18})`
                : `rgba(45, 212, 191, ${p.alpha * 0.15})`;
          ctx.fill();
        }
      }

      // 4. Interactive Click Sonar Rings (Python Blue+Teal outer & Python Gold inner)
      for (const p of clickPulses) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(45, 212, 191, ${p.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.78, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(55, 118, 171, ${p.alpha * 0.9})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.56, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 212, 59, ${p.alpha * 0.85})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      if (!prefersReduced && isInView) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header
      id="hero"
      className="relative isolate min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0B1A24] text-[#F3EEE4]"
    >
      {/* Solid Obsidian Backing Curtain Above Hero Text (Zero 80ms SSR Flash; Canvas Renders Above at z-[24]) */}
      <div
        ref={veilBgRef}
        className="absolute inset-0 z-[22] bg-[#060E15] pointer-events-none"
        aria-hidden="true"
      />

      {/* Open-Canvas Brand Sub-Caption During 3D Particle Winged-T Morph */}
      <div
        ref={veilWrapRef}
        className="absolute inset-0 z-[26] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          ref={introMarkRef}
          className="absolute left-1/2 bottom-[18vh] -translate-x-1/2 flex flex-col items-center text-center"
        >
          <div className="relative flex items-center gap-3">
            <svg
              width="38"
              height="38"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_0_18px_rgba(45,212,191,0.7)]"
            >
              <defs>
                <linearGradient id="introTGrad" x1="16" y1="20" x2="88" y2="88" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3776AB" />
                  <stop offset="52%" stopColor="#2DD4BF" />
                  <stop offset="100%" stopColor="#FFD43B" />
                </linearGradient>
              </defs>
              <path
                ref={introStrokeRef}
                d="M17 22C34 22 50 22 68 21C78 21 85 25 88 26C82 32 70 35 55 35C44 35 37 40 37 51L37 78C37 83 43 86 49 85C43 87 30 85 28 74L28 43C28 32 22 26 17 22Z"
                fill="url(#introTGrad)"
                stroke="#2DD4BF"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
            <div ref={introWordRef} className="text-left">
              <span className="d block text-[28px] sm:text-[34px] leading-none text-[#F3EEE4] font-semibold">
                Tessimo
              </span>
              <span className="block font-mono text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#FFD43B] mt-1">
                Engineering Intelligence
              </span>
            </div>
          </div>

          <div
            ref={introLineRef}
            className="mt-3.5 w-40 sm:w-48 h-[1.5px] rounded-full bg-gradient-to-r from-[#3776AB] via-[#2DD4BF] to-[#FFD43B] shadow-[0_0_14px_rgba(45,212,191,0.75)] origin-center"
          />
        </div>
      </div>

      {/* 3D Volumetric Hologram Sphere & Neural Torus Canvas (Starts above veilBgRef z-[24], lowers to z-0 on reveal) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[24] w-full h-full block"
        aria-hidden="true"
      />

      {/* Soft Radial Contrast Scrim Behind Headline (Preserves 3D Sphere Luminance Around Edges) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 56% 48% at 50% 48%, rgba(8, 22, 31, 0.72) 0%, rgba(8, 22, 31, 0.25) 68%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Ambient Dual Python Orbital Rings + Subtle Brand Watermark */}
      <div
        className="absolute left-1/2 top-1/2 w-[min(78vw,660px)] h-[min(78vw,660px)] rounded-full border border-[#3776AB]/22 pointer-events-none hero-orbit-cw"
        aria-hidden="true"
      >
        <span className="absolute -top-1 left-1/2 w-2.5 h-2.5 rounded-full bg-[#2DD4BF]/85 shadow-[0_0_14px_#2DD4BF]" />
        <span className="absolute -bottom-1 left-1/2 w-2 h-2 rounded-full bg-[#FFD43B]/85 shadow-[0_0_12px_#FFD43B]" />
      </div>
      <div
        className="absolute left-1/2 top-1/2 w-[min(92vw,840px)] h-[min(92vw,840px)] rounded-full border border-[#FFD43B]/10 pointer-events-none hero-orbit-ccw"
        aria-hidden="true"
      >
        <span className="absolute top-1/2 -right-1 w-2 h-2 rounded-full bg-[#3776AB]/90 shadow-[0_0_12px_#3776AB]" />
      </div>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.035] pointer-events-none"
        aria-hidden="true"
      >
        <TessimoIcon size={600} variant="solid" />
      </div>

      {/* Salesforce-Style Floating Orbital Telemetry Nodes (XL Desktop Perimeter Only) */}
      <div
        ref={orbitPillsRef}
        className="hidden xl:block absolute inset-0 z-10 pointer-events-none"
        aria-hidden="true"
      >
        <a
          href="#services"
          className="pointer-events-auto absolute left-10 top-[29%] w-[210px] p-3 bg-[#08131B]/85 backdrop-blur-md border border-[#3776AB]/45 arch-box-a hero-float-a hover:border-[#2DD4BF] transition-colors"
        >
          <span className="block font-mono text-[9px] tracking-[0.18em] text-[#2DD4BF] uppercase">
            01 // AI Core
          </span>
          <span className="block text-xs font-semibold text-[#F3EEE4] mt-0.5">
            Autonomous RAG Agents
          </span>
        </a>

        <a
          href="#architecture"
          className="pointer-events-auto absolute right-10 top-[29%] w-[210px] p-3 bg-[#08131B]/85 backdrop-blur-md border border-[#FFD43B]/45 arch-box-b hero-float-b hover:border-[#FFD43B] transition-colors"
        >
          <span className="block font-mono text-[9px] tracking-[0.18em] text-[#FFD43B] uppercase">
            02 // Architecture
          </span>
          <span className="block text-xs font-semibold text-[#F3EEE4] mt-0.5">
            Custom SaaS Platforms
          </span>
        </a>

        <a
          href="#services"
          className="pointer-events-auto absolute left-14 top-[60%] w-[205px] p-3 bg-[#08131B]/85 backdrop-blur-md border border-[#2DD4BF]/40 arch-sub hero-float-b hover:border-[#2DD4BF] transition-colors"
        >
          <span className="block font-mono text-[9px] tracking-[0.18em] text-[#3776AB] uppercase">
            03 // Automation
          </span>
          <span className="block text-xs font-semibold text-[#F3EEE4] mt-0.5">
            WhatsApp & CRM Flows
          </span>
        </a>

        <a
          href="#packages"
          className="pointer-events-auto absolute right-14 top-[60%] w-[205px] p-3 bg-[#08131B]/85 backdrop-blur-md border border-[#E8900C]/45 arch-sub hero-float-a hover:border-[#E8900C] transition-colors"
        >
          <span className="block font-mono text-[9px] tracking-[0.18em] text-[#E8900C] uppercase">
            04 // Cloud Ops
          </span>
          <span className="block text-xs font-semibold text-[#F3EEE4] mt-0.5">
            Full-Stack & DevOps
          </span>
        </a>
      </div>

      {/* Center Editorial Focal Monument */}
      <div
        ref={heroTextRef}
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 sm:px-14 text-center pointer-events-none pt-28 sm:pt-28 pb-4 sm:pb-5"
      >
        <div className="mb-4 sm:mb-5 inline-flex items-center gap-2.5 sm:gap-3 px-4 py-1.5 rounded-full border border-[#3776AB]/45 bg-[#08131B]/85 backdrop-blur-md shadow-[0_0_24px_rgba(45,212,191,0.18)] python-pill-ring">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8900C] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E8900C]" />
          </span>
          <span
            key={tagIndex}
            className="caps text-[#D9B878] text-[10px] sm:text-[11px] animate-[panelSwap_0.35s_ease-out]"
          >
            {LIVE_FOCUS_TAGS[tagIndex]}
          </span>
        </div>

        <h2 className="d text-[clamp(34px,7.1vw,104px)] text-[#F3EEE4] leading-[0.94] tracking-[-0.025em] max-w-[14ch]">
          Engineering <em className="text-[#E8900C]">intelligence.</em>{" "}
          Building <em className="text-[#D9B878]">what&apos;s next.</em>
        </h2>

        <p className="mt-5 sm:mt-6 max-w-[56ch] text-[14px] sm:text-[18px] text-[#E5DFD5] leading-relaxed font-normal pointer-events-auto">
          We build intelligent software, custom web and SaaS platforms, AI agents, and business automation systems that help ambitious organizations scale beyond manual operations.
        </p>

        {/* Pointer interactive CTAs */}
        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pointer-events-auto w-full max-w-xs sm:max-w-none">
          <span className="python-pill-ring inline-flex rounded-[16px_4px_16px_4px] w-full sm:w-auto">
            <a
              href="#services"
              className="btn-ed btn-ivory caps w-full sm:w-auto justify-center rounded-[16px_4px_16px_4px]"
            >
              <span>Explore Capabilities</span>
              <span className="ar">→</span>
            </a>
          </span>
          <a
            href="#contact"
            className="caps ul-link text-[#D9B878] px-3 py-2"
          >
            Start a Project
          </a>
        </div>
      </div>

      {/* =================================================================
          HERO BOTTOM BAR (Explicit right margin clears flush AI dock 100%)
         ================================================================= */}
      <div
        ref={heroBottomRef}
        className="relative z-20 px-0 pt-4 pb-8 sm:pb-10 bg-gradient-to-t from-[#060E15]/95 via-[#060E15]/55 to-transparent pointer-events-none"
      >
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-[1.35fr_0.5fr_1.15fr] items-end gap-5 pr-16 sm:pr-24 md:pr-24">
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

            <div className="hidden md:flex flex-col gap-2 justify-self-end text-right pointer-events-auto">
              <span className="caps text-[10.5px] text-[#F3EEE4]">
                AI AGENTS · CUSTOM SOFTWARE · AUTOMATION
              </span>
              <div className="flex items-center justify-end gap-2.5">
                <a
                  href="https://wa.me/917432934247"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Tessimo"
                  className="w-7 h-7 rounded-full border border-[#F3EEE4]/20 bg-[#08131B]/80 hover:border-[#25D366] flex items-center justify-center transition-colors"
                >
                  <WhatsAppLogo size={14} branded />
                </a>
                <a
                  href="https://www.instagram.com/tessimo.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @tessimo.ai"
                  className="w-7 h-7 rounded-full border border-[#F3EEE4]/20 bg-[#08131B]/80 hover:border-[#DD2A7B] flex items-center justify-center transition-colors"
                >
                  <InstagramLogo size={14} branded />
                </a>
                <a
                  href="https://www.facebook.com/tessimo.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook @tessimo.ai"
                  className="w-7 h-7 rounded-full border border-[#F3EEE4]/20 bg-[#08131B]/80 hover:border-[#1877F2] flex items-center justify-center transition-colors"
                >
                  <FacebookLogo size={14} branded />
                </a>
                <a
                  href="https://x.com/tessimoai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X @tessimoai"
                  className="w-7 h-7 rounded-full border border-[#F3EEE4]/20 bg-[#08131B]/80 hover:border-[#F3EEE4] flex items-center justify-center transition-colors text-[#F3EEE4]"
                >
                  <XLogo size={12} branded />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
