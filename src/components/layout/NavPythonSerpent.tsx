"use client";

import React, { useEffect, useRef } from "react";

interface NavPythonSerpentProps {
  navBarRef: React.RefObject<HTMLDivElement | null>;
  crestRef: React.RefObject<HTMLSpanElement | null>;
}

const STRIP_SEGMENTS = 44;
const CYCLE_SEC = 8.4;
const CANVAS_PAD = 11;

function getPillPerimeter(W: number, H: number): number {
  const R = H / 2;
  const L = Math.max(0, W - 2 * R);
  return 2 * L + 2 * Math.PI * R;
}

/** Sample point (x, y) hugging directly along the rounded pill capsule outline */
function samplePillEdge(sRaw: number, W: number, H: number, out = 0.8) {
  const R = H / 2;
  const L = Math.max(0, W - 2 * R);
  const arcLen = Math.PI * R;
  const P = 2 * L + 2 * arcLen;
  const s = ((sRaw % P) + P) % P;
  const walkR = R + out;

  if (s < L) {
    return { x: R + s, y: -out, angle: 0 };
  }
  if (s < L + arcLen) {
    const theta = -Math.PI / 2 + (s - L) / R;
    return {
      x: W - R + Math.cos(theta) * walkR,
      y: R + Math.sin(theta) * walkR,
      angle: theta + Math.PI / 2,
    };
  }
  if (s < 2 * L + arcLen) {
    const d = s - (L + arcLen);
    return { x: W - R - d, y: H + out, angle: Math.PI };
  }
  const theta = Math.PI / 2 + (s - (2 * L + arcLen)) / R;
  return {
    x: R + Math.cos(theta) * walkR,
    y: R + Math.sin(theta) * walkR,
    angle: theta + Math.PI / 2,
  };
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * clamp01(t)) - 1) / 2;
}

export function NavPythonSerpent({ navBarRef, crestRef }: NavPythonSerpentProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const navBar = navBarRef.current;
    const canvas = canvasRef.current;
    if (!navBar || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = navBar.offsetWidth || 960;
    let height = navBar.offsetHeight || 60;
    let crestCx = 32;
    let crestCy = height / 2;
    let crestSize = 24;

    const measure = () => {
      width = navBar.offsetWidth || 960;
      height = navBar.offsetHeight || 60;
      const barRect = navBar.getBoundingClientRect();
      if (crestRef.current) {
        const cr = crestRef.current.getBoundingClientRect();
        crestCx = cr.left - barRect.left + cr.width / 2;
        crestCy = cr.top - barRect.top + cr.height / 2;
        crestSize = Math.max(20, cr.width * 0.85);
      } else {
        crestCx = height / 2;
        crestCy = height / 2;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = width + CANVAS_PAD * 2;
      const ch = height + CANVAS_PAD * 2;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
      ctx.setTransform(dpr, 0, 0, dpr, CANVAS_PAD, CANVAS_PAD);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(navBar);

    const startMs = performance.now();
    let rafId = 0;

    const drawFrame = (now: number) => {
      if (navBar.offsetWidth !== width || navBar.offsetHeight !== height) {
        measure();
      }
      const elapsedSec = prefersReduced ? 6.4 : ((now - startMs) / 1000) % CYCLE_SEC;
      const cycle = elapsedSec / CYCLE_SEC;
      const isCompact = width < 640;
      const edgeOut = isCompact ? -0.4 : 0.4;

      ctx.clearRect(-CANVAS_PAD, -CANVAS_PAD, width + CANVAS_PAD * 2, height + CANVAS_PAD * 2);

      const P = getPillPerimeter(width, height);
      const R = height / 2;
      const L = Math.max(0, width - 2 * R);
      // Exit cleanly from the left crest aperture -> orbit clockwise -> re-enter right into left crest center
      const entryS = 2 * L + Math.PI * R + Math.PI * R * 0.48;
      const stripLen = Math.min(185, P * 0.175);
      const enterDiveSpan = Math.min(145, stripLen * 0.88);

      // Cycle timeline:
      // 0.00 -> 0.58 : Sleek Python light strip travels smoothly around the pill outline toward crest
      // 0.48 -> 0.66 : Head + body curve smoothly INSIDE into the Tessimo circular logo core
      // 0.60 -> 0.94 : Full outer navbar perimeter lights up with flowing Python color effect
      // 0.94 -> 1.00 : Smooth breath decay before next seamless launch from crest

      const travelProgress = clamp01(cycle / 0.63);
      const headS = entryS - P + travelProgress * (P + enterDiveSpan);

      // Crest absorption flash intensity (peaks as strip pours into the logo center)
      let logoPulse = 0;
      if (cycle >= 0.50 && cycle < 0.78) {
        logoPulse = Math.sin(((cycle - 0.50) / 0.28) * Math.PI);
      }

      // Full-pill outer Python perimeter effect envelope
      let pillGlow = prefersReduced ? 0.85 : 0;
      let pillSweepProgress = prefersReduced ? 1 : 0;
      if (!prefersReduced) {
        if (cycle >= 0.60 && cycle < 0.72) {
          const u = (cycle - 0.60) / 0.12;
          pillSweepProgress = easeOutCubic(u);
          pillGlow = easeOutCubic(u);
        } else if (cycle >= 0.72 && cycle < 0.91) {
          pillSweepProgress = 1;
          pillGlow = 1;
        } else if (cycle >= 0.91) {
          const u = (cycle - 0.91) / 0.09;
          pillSweepProgress = 1;
          pillGlow = 1 - easeInOutSine(u);
        }
      }

      // ------------------------------------------------------------------
      // 1. FULL NAVBAR OUTER PYTHON COLOR EFFECT (Silky Conic Gradient Pill)
      // ------------------------------------------------------------------
      if (pillGlow > 0.015) {
        const phaseShift = elapsedSec * 0.42;
        const out = edgeOut;
        const px = -out;
        const py = -out;
        const pw = width + out * 2;
        const ph = height + out * 2;
        const pr = ph / 2;

        ctx.save();

        // Smooth circular expansion wave bursting outward from Tessimo crest
        if (pillSweepProgress < 0.999) {
          const revealR = Math.max(24, pillSweepProgress * (width + 80));
          ctx.beginPath();
          ctx.arc(crestCx, crestCy, revealR, 0, Math.PI * 2);
          ctx.clip();
        }

        const makePythonConic = (alphaScale: number) => {
          const grad = ctx.createConicGradient(phaseShift, width / 2, height / 2);
          grad.addColorStop(0.0, `rgba(55, 118, 171, ${(0.95 * alphaScale).toFixed(3)})`);
          grad.addColorStop(0.22, `rgba(45, 212, 191, ${(0.95 * alphaScale).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(255, 212, 59, ${(0.95 * alphaScale).toFixed(3)})`);
          grad.addColorStop(0.68, `rgba(232, 144, 12, ${(0.9 * alphaScale).toFixed(3)})`);
          grad.addColorStop(0.84, `rgba(45, 212, 191, ${(0.92 * alphaScale).toFixed(3)})`);
          grad.addColorStop(1.0, `rgba(55, 118, 171, ${(0.95 * alphaScale).toFixed(3)})`);
          return grad;
        };

        // Soft diffused atmospheric halo around the closed pill capsule (fits safely inside mobile gutter)
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, pr);
        ctx.strokeStyle = makePythonConic(0.24 * pillGlow);
        ctx.lineWidth = isCompact ? 5.2 : 6.8;
        ctx.stroke();

        // Crisp continuous Python spectrum border highlight
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, pr);
        ctx.strokeStyle = makePythonConic(0.92 * pillGlow);
        ctx.lineWidth = 1.85;
        ctx.stroke();

        ctx.restore();
      }

      // ------------------------------------------------------------------
      // 2. PYTHON COLOR ENERGY STRIP TRAVELING EDGE -> INTO TESSIMO LOGO
      // ------------------------------------------------------------------
      if (!prefersReduced && cycle < 0.67) {
        const pts: { x: number; y: number; alpha: number; width: number; colorT: number }[] = [];

        for (let i = 0; i < STRIP_SEGMENTS; i++) {
          const tSeg = i / (STRIP_SEGMENTS - 1); // 0 = trailing tail, 1 = leading beam
          const segS = headS - (1 - tSeg) * stripLen;

          // How deep this segment has entered inside the crest zone
          const rawDive = (segS - entryS) / enterDiveSpan;
          if (rawDive >= 1.0) continue; // Already absorbed inside logo core

          const dive = clamp01(rawDive);
          const edgePt = samplePillEdge(segS, width, height, edgeOut);

          let x = edgePt.x;
          let y = edgePt.y;

          if (dive > 0) {
            // Smooth fluid arc spiraling cleanly INSIDE the circular Tessimo badge center
            const inward = easeInOutSine(dive);
            const dx = crestCx - edgePt.x;
            const dy = crestCy - edgePt.y;
            const swirlAngle = (1 - inward) * 0.95 * Math.sin(dive * Math.PI);
            const midArcX = edgePt.x + dx * inward - dy * swirlAngle * 0.28;
            const midArcY = edgePt.y + dy * inward + dx * swirlAngle * 0.28;
            x = midArcX;
            y = midArcY;
          }

          // Smooth fade-in at launch + crisp taper & absorption fade at core
          const launchFade = clamp01(cycle / 0.055);
          const tailFade = Math.pow(tSeg, 0.65);
          const absorbFade = dive > 0.72 ? 1 - (dive - 0.72) / 0.28 : 1;

          pts.push({
            x,
            y,
            alpha: launchFade * tailFade * absorbFade,
            width: 1.5 + Math.sin(tSeg * Math.PI * 0.85) * 2.2,
            colorT: tSeg,
          });
        }

        if (pts.length >= 2) {
          ctx.save();
          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          // Soft ambient light glow under the strip
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length - 1; i++) {
            const mx = (pts[i].x + pts[i + 1].x) * 0.5;
            const my = (pts[i].y + pts[i + 1].y) * 0.5;
            ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
          }
          ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);

          const beamGrad = ctx.createLinearGradient(
            pts[0].x,
            pts[0].y,
            pts[pts.length - 1].x,
            pts[pts.length - 1].y
          );
          beamGrad.addColorStop(0, "rgba(255, 212, 59, 0.06)");
          beamGrad.addColorStop(0.35, "rgba(232, 144, 12, 0.25)");
          beamGrad.addColorStop(0.7, "rgba(55, 118, 171, 0.42)");
          beamGrad.addColorStop(1, "rgba(45, 212, 191, 0.55)");
          ctx.strokeStyle = beamGrad;
          ctx.lineWidth = isCompact ? 5.2 : 6.8;
          ctx.stroke();

          // Sharp luminous Python color core ribbon (Gold tail -> Python Blue mid -> Teal head)
          for (let i = 0; i < pts.length - 1; i++) {
            const a = pts[i];
            const b = pts[i + 1];
            const mixAlpha = Math.min(a.alpha, b.alpha);
            if (mixAlpha <= 0.02) continue;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.lineWidth = a.width;

            if (a.colorT > 0.66) {
              ctx.strokeStyle = `rgba(45, 212, 191, ${(0.96 * mixAlpha).toFixed(3)})`;
            } else if (a.colorT > 0.34) {
              ctx.strokeStyle = `rgba(55, 118, 171, ${(0.96 * mixAlpha).toFixed(3)})`;
            } else {
              ctx.strokeStyle = `rgba(255, 212, 59, ${(0.95 * mixAlpha).toFixed(3)})`;
            }
            ctx.stroke();
          }

          // Pure glowing light-tip bead (compact radius stays safely inside mobile safe margins)
          const tip = pts[pts.length - 1];
          const tipR = isCompact ? 5.8 : 7.5;
          const tipGlow = ctx.createRadialGradient(tip.x, tip.y, 0.4, tip.x, tip.y, tipR);
          tipGlow.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * tip.alpha).toFixed(3)})`);
          tipGlow.addColorStop(0.35, `rgba(45, 212, 191, ${(0.85 * tip.alpha).toFixed(3)})`);
          tipGlow.addColorStop(0.7, `rgba(255, 212, 59, ${(0.4 * tip.alpha).toFixed(3)})`);
          tipGlow.addColorStop(1, "rgba(45, 212, 191, 0)");
          ctx.fillStyle = tipGlow;
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, tipR, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      }

      // ------------------------------------------------------------------
      // 3. LOGO CORE IGNITION RING WHEN STRIP ENTERS TESSIMO EMBLEM
      // ------------------------------------------------------------------
      if (logoPulse > 0.02) {
        ctx.save();
        const outerR = crestSize * (0.72 + logoPulse * 0.45);
        const coreGlow = ctx.createRadialGradient(
          crestCx,
          crestCy,
          outerR * 0.08,
          crestCx,
          crestCy,
          outerR * 1.45
        );
        coreGlow.addColorStop(0, `rgba(45, 212, 191, ${(0.5 * logoPulse).toFixed(3)})`);
        coreGlow.addColorStop(0.5, `rgba(255, 212, 59, ${(0.32 * logoPulse).toFixed(3)})`);
        coreGlow.addColorStop(1, "rgba(55, 118, 171, 0)");
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(crestCx, crestCy, outerR * 1.45, 0, Math.PI * 2);
        ctx.fill();

        // Crisp concentric Python dual ring around emblem
        ctx.strokeStyle = `rgba(45, 212, 191, ${(0.75 * logoPulse).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(crestCx, crestCy, crestSize * 0.56 + logoPulse * 4, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 212, 59, ${(0.6 * logoPulse).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(crestCx, crestCy, crestSize * 0.72 + logoPulse * 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [navBarRef, crestRef]);

  return (
    <canvas
      ref={canvasRef}
      className="nav-python-serpent pointer-events-none"
      style={{
        position: "absolute",
        top: `-${CANVAS_PAD}px`,
        left: `-${CANVAS_PAD}px`,
        zIndex: 4,
      }}
      aria-hidden="true"
    />
  );
}
