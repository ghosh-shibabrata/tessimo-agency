"use client";

import React, { useEffect, useRef } from "react";
import { TessimoIcon } from "./TessimoIcon";

interface GlobalCoreGlobeProps {
  pulsing?: boolean;
}

const CITY_NODES: { label: string; lat: number; lon: number; color: string }[] = [
  { label: "NYC", lat: 40.7, lon: -74.0, color: "#FFD43B" }, // New York
  { label: "SFO", lat: 37.7, lon: -122.4, color: "#2DD4BF" }, // San Francisco
  { label: "LDN", lat: 51.5, lon: -0.1, color: "#FFD43B" }, // London
  { label: "DXB", lat: 25.2, lon: 55.3, color: "#E8900C" }, // Dubai
  { label: "BLR", lat: 22.5, lon: 88.3, color: "#2DD4BF" }, // India HQ
  { label: "SGP", lat: 1.3, lon: 103.8, color: "#FFD43B" }, // Singapore
  { label: "SYD", lat: -33.8, lon: 151.2, color: "#2DD4BF" }, // Sydney
];

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function projectSphere(latDeg: number, lonDeg: number, rotLon: number, tiltX: number, R: number) {
  const lat = degToRad(latDeg);
  const lon = degToRad(lonDeg) + rotLon;

  const x0 = Math.cos(lat) * Math.sin(lon);
  const y0 = -Math.sin(lat);
  const z0 = Math.cos(lat) * Math.cos(lon);

  const cosT = Math.cos(tiltX);
  const sinT = Math.sin(tiltX);
  const y = y0 * cosT - z0 * sinT;
  const z = y0 * sinT + z0 * cosT;

  return {
    x: x0 * R,
    y: y * R,
    z,
    front: z > 0,
  };
}

export function GlobalCoreGlobe({ pulsing = false }: GlobalCoreGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pulsingRef = useRef(pulsing);

  useEffect(() => {
    pulsingRef.current = pulsing;
  }, [pulsing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = 128;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rot = 0.4;
    let rafId = 0;
    let isInView = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        const wasHidden = !isInView;
        isInView = entry.isIntersecting;
        if (wasHidden && isInView && !prefersReduced) {
          rafId = requestAnimationFrame(render);
        }
      },
      { rootMargin: "180px" }
    );
    io.observe(canvas);

    const render = () => {
      rot += prefersReduced ? 0 : pulsingRef.current ? 0.045 : 0.014;
      const cx = size / 2;
      const cy = size / 2;
      const R = size * 0.44;
      const tiltX = 0.24;

      ctx.clearRect(0, 0, size, size);

      // Subtle atmospheric globe radial backdrop inside the core sphere
      const atmo = ctx.createRadialGradient(cx - 10, cy - 10, R * 0.1, cx, cy, R);
      atmo.addColorStop(0, "rgba(45, 212, 191, 0.20)");
      atmo.addColorStop(0.55, "rgba(55, 118, 171, 0.16)");
      atmo.addColorStop(1, "rgba(6, 16, 23, 0.02)");
      ctx.fillStyle = atmo;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // 1. Latitude Parallels (-50, -25, 0 equator, +25, +50)
      const lats = [-52, -26, 0, 26, 52];
      for (const lat of lats) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 12) {
          const p = projectSphere(lat, lon, rot, tiltX, R);
          const sx = cx + p.x;
          const sy = cy + p.y;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        }
        ctx.strokeStyle =
          lat === 0 ? "rgba(255, 212, 59, 0.34)" : "rgba(55, 118, 171, 0.32)";
        ctx.lineWidth = lat === 0 ? 1.0 : 0.75;
        ctx.stroke();
      }

      // 2. Rotating Meridians (every 30 deg)
      for (let lon = 0; lon < 360; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 12) {
          const p = projectSphere(lat, lon, rot, tiltX, R);
          const sx = cx + p.x;
          const sy = cy + p.y;
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        }
        ctx.strokeStyle = "rgba(45, 212, 191, 0.24)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // 3. International Client Connectivity Arcs (India HQ <-> US, EU, MENA, SG)
      const projectedNodes = CITY_NODES.map((n) => ({
        ...n,
        ...projectSphere(n.lat, n.lon, rot, tiltX, R),
      }));

      const hq = projectedNodes[4]; // India HQ
      if (hq) {
        for (let i = 0; i < projectedNodes.length; i++) {
          if (i === 4) continue;
          const target = projectedNodes[i];
          if (!hq.front && !target.front) continue;
          const p0x = cx + hq.x;
          const p0y = cy + hq.y;
          const p1x = cx + target.x;
          const p1y = cy + target.y;
          const midX = cx + (hq.x + target.x) * 0.52;
          const midY = cy + (hq.y + target.y) * 0.52 - 12;

          ctx.beginPath();
          ctx.moveTo(p0x, p0y);
          ctx.quadraticCurveTo(midX, midY, p1x, p1y);
          ctx.strokeStyle =
            hq.front && target.front
              ? "rgba(255, 212, 59, 0.45)"
              : "rgba(45, 212, 191, 0.16)";
          ctx.lineWidth = 0.9;
          ctx.stroke();

          // Live traveling photon packet racing between international hubs
          if (!prefersReduced) {
            const u = (rot * 0.95 + i * 0.31) % 1;
            const inv = 1 - u;
            const px = inv * inv * p0x + 2 * inv * u * midX + u * u * p1x;
            const py = inv * inv * p0y + 2 * inv * u * midY + u * u * p1y;
            ctx.fillStyle = i % 2 === 0 ? "#2DD4BF" : "#FFD43B";
            ctx.beginPath();
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 4. International City Nodes & Micro Beacons on Globe Surface
      ctx.font = "600 6.5px monospace";
      ctx.textAlign = "left";
      for (const node of projectedNodes) {
        if (node.z < -0.15) continue;
        const alpha = node.front ? 0.95 : 0.35;
        const sx = cx + node.x;
        const sy = cy + node.y;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(sx, sy, node.front ? 2.2 : 1.3, 0, Math.PI * 2);
        ctx.fill();

        if (node.front) {
          const ringPulse = 3.8 + Math.sin(rot * 4 + node.lat) * 1.1;
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 0.7;
          ctx.globalAlpha = 0.45;
          ctx.beginPath();
          ctx.arc(sx, sy, ringPulse, 0, Math.PI * 2);
          ctx.stroke();

          ctx.globalAlpha = Math.max(0.25, node.z * 0.82);
          ctx.fillStyle = "#F3EEE4";
          ctx.fillText(node.label, sx + 4.5, sy + 2);
        }
        ctx.restore();
      }

      if (!prefersReduced && isInView) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Live 3D Rotating International Wireframe Globe Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full rounded-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Continuously Spinning Winged 'T' Logo Inside the Globe */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="t-globe-spin drop-shadow-[0_0_16px_rgba(45,212,191,0.75)]">
          <TessimoIcon size={46} variant="teal" />
        </div>
      </div>
    </div>
  );
}
