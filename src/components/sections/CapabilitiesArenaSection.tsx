"use client";

import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { TessimoIcon } from "@/components/brand/TessimoIcon";
import { X, ArrowUpRight, RotateCcw } from "lucide-react";

interface CapabilityOrb {
  id: string;
  name: string;
  category: string;
  colorClass: string;
  radius: number;
  desc: string;
  deliverable: string;
}

const CAPABILITIES: CapabilityOrb[] = [
  {
    id: "nextjs",
    name: "Next.js 16",
    category: "Web Architecture",
    colorClass: "bg-[#F3EEE4] text-[#0B1A24]",
    radius: 78,
    desc: "Sub-second edge rendering, clean TypeScript architecture, and zero plugin bloat. Built so visitors never wait on mobile networks.",
    deliverable: "Custom App Router + Global CDN Edge Deployment",
  },
  {
    id: "whatsapp",
    name: "WhatsApp AI",
    category: "Instant Messaging",
    colorClass: "bg-[#E8900C] text-[#0B1A24]",
    radius: 82,
    desc: "Automated WhatsApp Business responses that answer client questions, share scope details, and qualify inquiries 24/7.",
    deliverable: "WhatsApp Cloud API + Conversational Flow",
  },
  {
    id: "agents",
    name: "24/7 Agents",
    category: "Autonomous Systems",
    colorClass: "bg-[#0B1A24] text-[#F3EEE4]",
    radius: 76,
    desc: "Always-on AI customer concierge trained strictly on your business documentation—no hallucinations and zero unattended night leads.",
    deliverable: "Custom Knowledge Base + Web & Chat Agent",
  },
  {
    id: "calendar",
    name: "Calendar Sync",
    category: "Scheduling",
    colorClass: "bg-[#D9B878] text-[#0B1A24]",
    radius: 74,
    desc: "Eliminates email ping-pong. Prospects pick available slots directly synced to your Google Calendar or Cal.com with automatic reminders.",
    deliverable: "Cal.com / Google Calendar + Meet Automation",
  },
  {
    id: "crm",
    name: "CRM Sync",
    category: "Data Pipelines",
    colorClass: "bg-[#F3EEE4] text-[#0B1A24]",
    radius: 70,
    desc: "Every lead captured from your website or WhatsApp flows straight into HubSpot, Airtable, Notion, or Google Sheets in real time.",
    deliverable: "Bi-Directional Webhook & Database Sync",
  },
  {
    id: "seo",
    name: "SEO & AEO",
    category: "Discoverability",
    colorClass: "bg-[#E8900C] text-[#0B1A24]",
    radius: 68,
    desc: "Semantic HTML, JSON-LD rich snippets, and clean performance vitals engineered to rank clearly on Google and modern AI search engines.",
    deliverable: "Structured Metadata + Technical Audit",
  },
  {
    id: "mobile",
    name: "Mobile First",
    category: "UX Ergonomics",
    colorClass: "bg-[#0B1A24] text-[#F3EEE4]",
    radius: 74,
    desc: "Crafted specifically for thumb navigation, crystal-clear contrast, and 1-tap WhatsApp actions across all smartphone screen sizes.",
    deliverable: "Responsive Design System + Touch QA",
  },
  {
    id: "ownership",
    name: "100% IP",
    category: "Zero Lock-In",
    colorClass: "bg-[#D9B878] text-[#0B1A24]",
    radius: 66,
    desc: "You own 100% of all source code, GitHub repositories, design assets, and automation blueprints upon handover.",
    deliverable: "Full GitHub Repo + Runbook Handover",
  },
];

export function CapabilitiesArenaSection() {
  const arenaRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selectedCap, setSelectedCap] = useState<CapabilityOrb | null>(null);
  const [resetTick, setResetTick] = useState(0);

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const width = arena.clientWidth || 1000;
    const height = arena.clientHeight || 520;
    const isSmall = width < 640;
    const scaleFactor = isSmall ? 0.68 : 1;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.75, scale: 0.001 },
    });

    // Invisible boundary walls
    const wallThickness = 80;
    const walls = [
      Matter.Bodies.rectangle(width / 2, height + wallThickness / 2 - 2, width + 200, wallThickness, {
        isStatic: true,
        restitution: 0.6,
      }),
      Matter.Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 2, {
        isStatic: true,
        restitution: 0.6,
      }),
      Matter.Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 2, {
        isStatic: true,
        restitution: 0.6,
      }),
      Matter.Bodies.rectangle(width / 2, -wallThickness * 2, width + 200, wallThickness, {
        isStatic: true,
      }),
    ];

    const bodies = CAPABILITIES.map((cap, idx) => {
      const r = cap.radius * scaleFactor;
      const cols = isSmall ? 3 : 4;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const startX = (width / (cols + 1)) * (col + 1) + (Math.random() * 24 - 12);
      const startY = 56 + row * 94;

      return Matter.Bodies.circle(startX, startY, r, {
        restitution: 0.68,
        friction: 0.08,
        frictionAir: 0.014,
        density: 0.002,
        label: cap.id,
      });
    });

    Matter.World.add(engine.world, [...walls, ...bodies]);

    // Mouse / Touch Constraint for dragging & throwing
    const mouse = Matter.Mouse.create(arena);
    // Allow page scroll wheel to pass through unless actively dragging a badge
    mouse.element.removeEventListener("wheel", (mouse as unknown as { mousewheel: EventListener }).mousewheel);

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });
    Matter.World.add(engine.world, mouseConstraint);

    let dragStartPos = { x: 0, y: 0 };
    Matter.Events.on(mouseConstraint, "startdrag", () => {
      dragStartPos = { x: mouse.position.x, y: mouse.position.y };
    });
    Matter.Events.on(mouseConstraint, "enddrag", (ev: Matter.IEvent<Matter.MouseConstraint> & { body?: Matter.Body }) => {
      const dist = Math.hypot(mouse.position.x - dragStartPos.x, mouse.position.y - dragStartPos.y);
      if (dist < 8 && ev.body) {
        const found = CAPABILITIES.find((c) => c.id === ev.body?.label);
        if (found) setSelectedCap(found);
      }
    });

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const delta = Math.min(32, now - lastTime);
      lastTime = now;
      Matter.Engine.update(engine, delta);

      bodies.forEach((body, idx) => {
        const el = badgeRefs.current[idx];
        const cap = CAPABILITIES[idx];
        if (!el || !cap) return;
        const r = cap.radius * scaleFactor;
        const x = body.position.x - r;
        const y = body.position.y - r;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
        el.style.width = `${r * 2}px`;
        el.style.height = `${r * 2}px`;
      });

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    const onResize = () => {
      setResetTick((t) => t + 1);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, [resetTick]);

  return (
    <section
      id="capabilities"
      className="sec bg-[#12609C] text-[#F3EEE4] pt-[clamp(96px,10vw,150px)] pb-0"
    >
      <div className="wrap flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <div className="eyebrow caps text-[#D9B878]">
            IV · Capabilities
          </div>
          <SplitHeadline
            text="Eight pillars."
            emText="Pick one up."
            className="big text-[#F3EEE4] [&_em]:text-[#D9B878]"
          />
        </div>

        <div className="space-y-4">
          <p className="lede text-[#D5E2EC]">
            Every capability ships cleanly inside your Tessimo platform. Grab and throw the badges below with real physics, or click any pillar to inspect its deliverables.
          </p>
          <button
            type="button"
            onClick={() => setResetTick((t) => t + 1)}
            className="inline-flex items-center gap-2 caps text-[#D9B878] hover:text-[#F3EEE4] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Drop Badges Again</span>
          </button>
        </div>
      </div>

      {/* =================================================================
          MATTER.JS PHYSICS ARENA
         ================================================================= */}
      <div
        ref={arenaRef}
        className="relative h-[460px] sm:h-[540px] mt-10 overflow-hidden touch-pan-y select-none"
      >
        <span className="caps absolute left-[var(--g)] top-3 text-[#BFD3E3] pointer-events-none">
          Drag, throw, or click any badge
        </span>

        {CAPABILITIES.map((cap, idx) => (
          <button
            key={`${cap.id}-${resetTick}`}
            ref={(el) => {
              badgeRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => setSelectedCap(cap)}
            className={`absolute left-0 top-0 rounded-full grid place-items-center text-center p-3 select-none will-change-transform shadow-[inset_0_-10px_24px_rgba(0,0,0,0.16)] border-2 border-black/10 cursor-grab active:cursor-grabbing ${cap.colorClass}`}
          >
            <div>
              <b className="d block text-sm sm:text-xl leading-none">
                {cap.name}
              </b>
              <small className="block mt-1.5 text-[9px] sm:text-[10px] font-bold tracking-[0.16em] uppercase opacity-75">
                {cap.category}
              </small>
            </div>
          </button>
        ))}

        {/* Floor Line */}
        <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F3EEE4]/25" />
      </div>

      {/* =================================================================
          SLIDE-OVER CAPABILITY DRAWER (Exact .drawer replica)
         ================================================================= */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-[85] w-[min(460px,92vw)] bg-[#F3EEE4] text-[#0B1A24] rounded-tl-[36px] rounded-bl-[14px] p-8 sm:p-10 pt-24 transition-transform duration-700 flex flex-col gap-6 shadow-[-30px_0_60px_-30px_rgba(0,0,0,0.55)] ${
          selectedCap ? "translate-x-0" : "translate-x-[105%]"
        }`}
        aria-hidden={!selectedCap}
      >
        <button
          type="button"
          onClick={() => setSelectedCap(null)}
          className="absolute top-7 right-8 inline-flex items-center gap-1.5 caps ul-link text-[#0B1A24] cursor-pointer"
        >
          <X className="w-4 h-4" />
          <span>Close</span>
        </button>

        {selectedCap && (
          <>
            <div className="w-24 h-24 bg-[#0B1A24] arch-box-a grid place-items-center border-2 border-[#0B1A24]">
              <TessimoIcon size={48} variant="teal" />
            </div>

            <span className="caps text-[#7A5A1E]">{selectedCap.category}</span>

            <h3 className="d text-5xl sm:text-6xl leading-[0.95]">
              {selectedCap.name}
            </h3>

            <p className="text-[17px] leading-relaxed text-[#3A4852]">
              {selectedCap.desc}
            </p>

            <div className="p-4 border border-[#D5CBB8] bg-[#EAE3D5] arch-sub">
              <span className="caps text-[#7A5A1E] text-[10px] block mb-1">
                Verified Deliverable
              </span>
              <b className="text-sm font-bold text-[#0B1A24]">
                {selectedCap.deliverable}
              </b>
            </div>

            <div className="mt-auto pt-4 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/917432934247?text=${encodeURIComponent(
                  `Hi Tessimo, I'd like to include ${selectedCap.name} in my project.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ed btn-solid caps"
              >
                <span>Request on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={() => setSelectedCap(null)}
                className="btn-ed btn-ink caps"
              >
                <span>Open Brief</span>
              </a>
            </div>
          </>
        )}
      </aside>
    </section>
  );
}
