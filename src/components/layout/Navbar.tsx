"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { TessimoIcon } from "@/components/brand/TessimoIcon";
import { RobotBotIcon } from "@/components/brand/RobotBotIcon";
import { NavPythonSerpent } from "@/components/layout/NavPythonSerpent";
import {
  WhatsAppLogo,
  InstagramLogo,
  FacebookLogo,
  XLogo,
} from "@/components/brand/SocialIcons";

const NAV_LINKS = [
  { name: "Architecture", href: "#architecture" },
  { name: "Services", href: "#services" },
  { name: "Packages", href: "#packages" },
  { name: "Careers", href: "#careers" },
  { name: "Contact", href: "#contact" },
];

const MENU_ITEMS = [
  { num: "01", title: "Our Architecture", subtitle: "Platform foundations & core stack", href: "#architecture" },
  { num: "02", title: "Why Tessimo", subtitle: "Speed, ownership & direct engineering", href: "#why-different" },
  { num: "03", title: "Services & Blueprints", subtitle: "6 Practices, Recurring Care & Custom Solutions", href: "#services" },
  { num: "04", title: "Leadership & Disciplines", subtitle: "Founder-led engineering methodology", href: "#disciplines" },
  { num: "05", title: "Packages & Industries", subtitle: "Tailored scope & target sectors", href: "#packages" },
  { num: "06", title: "Capabilities Arena", subtitle: "Interactive technical pillars", href: "#capabilities" },
  { num: "07", title: "Autonomous Pipeline", subtitle: "24/7 inbound workflow automation", href: "#pipeline" },
  { num: "08", title: "Careers", subtitle: "Open engineering, AI & design tracks", href: "#careers" },
  { num: "09", title: "Start a Project", subtitle: "Direct WhatsApp & architecture brief", href: "#contact" },
];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#architecture");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Sliding saffron lamp + refs for Python Perimeter Serpent morphing into Tessimo crest
  const navBarRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLSpanElement>(null);
  const linksWrapRef = useRef<HTMLUListElement>(null);
  const linkElsRef = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [lampStyle, setLampStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const positionLampToEl = (el: HTMLAnchorElement | null) => {
    const wrap = linksWrapRef.current;
    if (!wrap || !el) return;
    const linkRect = el.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    setLampStyle({
      left: linkRect.left - wrapRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0);

      // Determine active section based on scroll position
      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = link.href;
          }
        }
      }
      if (current) {
        setActiveHref(current);
      } else if (y < 220) {
        setActiveHref("");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!activeHref) {
      setLampStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const targetEl = linkElsRef.current[activeHref] || null;
    positionLampToEl(targetEl);
  }, [activeHref, solid]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleLinkHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    positionLampToEl(e.currentTarget);
  };

  const handleLinksLeave = () => {
    if (activeHref && linkElsRef.current[activeHref]) {
      positionLampToEl(linkElsRef.current[activeHref]);
    } else {
      setLampStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <>
      {/* =================================================================
          FLOATING GLASS ISLAND NAVBAR + OUTER PERIMETER WALKING ROBOT
         ================================================================= */}
      <nav
        className={`nav-island ${solid ? "solid" : ""}`}
        aria-label="Main Navigation"
      >
        <div ref={navBarRef} className="nav-bar">
          {/* Python-themed perimeter serpent gliding around the pill to form the Tessimo T crest */}
          <NavPythonSerpent navBarRef={navBarRef} crestRef={crestRef} />

          {/* Bottom Scroll Progress Hairline Clipped Cleanly Inside Pill Border */}
          <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none" aria-hidden="true">
            <div
              className="absolute bottom-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-[#3776AB] via-[#2DD4BF] to-[#FFD43B] origin-left transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>

          {/* Left: Brand Crest + Wordmark + AI & Software Micro Tag */}
          <Link
            href="#top"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus:outline-none"
            aria-label="Tessimo Home"
          >
            <span
              ref={crestRef}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#060D12] border border-[#D9B878]/45 group-hover:border-[#2DD4BF] flex items-center justify-center transition-all duration-300 group-hover:scale-105 shadow-[0_0_16px_rgba(45,212,191,0.16)] shrink-0"
            >
              <TessimoIcon size={18} variant="teal" />
            </span>
            <span className="flex flex-col leading-none">
              <b className="d text-[16px] sm:text-[18px] text-[#F3EEE4] tracking-[-0.02em] whitespace-nowrap">
                Tessimo
              </b>
              <span className="hidden xl:block text-[8px] font-mono uppercase tracking-[0.22em] text-[#2DD4BF] mt-0.5 whitespace-nowrap">
                AI &amp; Software
              </span>
            </span>
          </Link>

          {/* Center: Links with Scroll-Spy Active State + Sliding Saffron Lamp */}
          <ul
            ref={linksWrapRef}
            onMouseLeave={handleLinksLeave}
            className="nav-links-wrap caps hidden lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.name} className="h-full flex items-center">
                  <a
                    ref={(el) => {
                      linkElsRef.current[link.href] = el;
                    }}
                    href={link.href}
                    onMouseEnter={handleLinkHover}
                    className={isActive ? "on" : undefined}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
            <li
              aria-hidden="true"
              className="nav-lamp"
              style={{
                transform: `translateX(${lampStyle.left}px)`,
                width: `${lampStyle.width}px`,
                opacity: lampStyle.opacity,
              }}
            />
            <li
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-0 h-8 rounded-full bg-[#2DD4BF]/10 border border-[#2DD4BF]/25 transition-all duration-300 ease-out"
              style={{
                transform: `translate3d(${Math.max(0, lampStyle.left - 10)}px, -50%, 0)`,
                width: `${Math.max(0, lampStyle.width + 20)}px`,
                opacity: lampStyle.opacity * 0.9,
              }}
            />
          </ul>

          {/* Right Tools: Upgraded Cyber AI Bot + WhatsApp + Saffron Pill Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 ml-auto lg:ml-0 shrink-0">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("open-tessimo-ai"));
              }}
              className="group relative inline-flex items-center gap-1.5 sm:gap-2 h-[38px] sm:h-[42px] px-3 sm:px-4 rounded-full border border-[#D9B878]/45 bg-[#060D12]/80 text-[#F3EEE4] hover:border-[#2DD4BF] hover:bg-[#0E2230] transition-all text-[10px] sm:text-[10.5px] font-bold tracking-[0.14em] uppercase cursor-pointer whitespace-nowrap"
              aria-label="Open Tessimo AI Robot"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse shrink-0" />
              <RobotBotIcon
                size={21}
                className="transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 shrink-0"
              />
              <span className="hidden sm:inline">AI Core</span>
            </button>

            <a
              href="https://wa.me/917432934247?text=Hi%20Tessimo%20Technology%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-2 h-[42px] px-4 rounded-full border border-[#D9B878]/45 text-[#F3EEE4] hover:border-[#25D366] hover:bg-[#0E2230] transition-colors text-[10.5px] font-bold tracking-[0.14em] uppercase whitespace-nowrap"
            >
              <WhatsAppLogo size={14} branded />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="group h-[38px] sm:h-[44px] px-4 sm:px-5 rounded-full bg-[#E8900C] text-[#0B1A24] flex items-center gap-2 sm:gap-2.5 font-bold text-[10px] sm:text-[11px] tracking-[0.18em] uppercase hover:bg-[#F3EEE4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label="Open full site menu"
              aria-expanded={menuOpen}
            >
              <span>Menu</span>
              <span className="grid gap-[4px]">
                <i className="block w-3.5 sm:w-4 h-[2px] bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                <i className="block w-2.5 sm:w-3 h-[2px] bg-current justify-self-end transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* =================================================================
          PLAIN CLEAN SITE MENU OVERLAY
         ================================================================= */}
      <div
        className={`curtain-menu ${menuOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site Menu"
      >
        <div className="wrap h-full flex flex-col justify-between pt-5 sm:pt-6 pb-6 sm:pb-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between h-14 border-b border-[#F3EEE4]/12 pb-3 shrink-0">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <TessimoIcon size={22} variant="teal" />
              <span className="font-semibold text-[16px] sm:text-[18px] text-[#F3EEE4] tracking-tight">
                Tessimo Technology
              </span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="px-3.5 py-1.5 border border-[#F3EEE4]/25 text-[#F3EEE4] hover:bg-[#E8900C] hover:text-[#0B1A24] hover:border-[#E8900C] transition-colors caps text-[10.5px] cursor-pointer"
            >
              Close ×
            </button>
          </div>

          {/* Center Body: Plain Structured Menu + Direct Actions */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-8 lg:gap-12 items-start lg:items-center py-5 sm:py-8 overflow-y-auto no-scrollbar">
            <nav aria-label="All Sections">
              <ol className="list-none divide-y divide-[#F3EEE4]/10 border-y border-[#F3EEE4]/10">
                {MENU_ITEMS.map((item) => (
                  <li key={item.num}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between gap-4 py-3 sm:py-3.5 px-1 transition-colors hover:bg-[#F3EEE4]/[0.04]"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="font-mono text-xs text-[#D9B878] shrink-0">
                          {item.num}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-lg sm:text-2xl font-medium text-[#F3EEE4] group-hover:text-[#E8900C] transition-colors">
                            {item.title}
                          </span>
                          <span className="block text-xs text-[#8E969C] mt-0.5 truncate">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>
                      <span className="text-sm text-[#D9B878]/60 group-hover:text-[#E8900C] group-hover:translate-x-1 transition-all shrink-0">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Right Column: Clean Monochrome Direct Channels Box */}
            <div className="border border-[#D9B878]/25 bg-[#08131B] p-6 space-y-5">
              <div>
                <span className="caps text-[10px] text-[#2DD4BF] block mb-1">
                  Direct Channels
                </span>
                <p className="text-sm text-[#C9C4B9] leading-relaxed">
                  Reach us directly for project inquiries, custom architecture quotes, or technical audits.
                </p>
              </div>

              <div className="space-y-2.5 text-sm border-t border-[#F3EEE4]/10 pt-4">
                <div>
                  <span className="caps text-[9.5px] text-[#8E969C] block">
                    Support Desk
                  </span>
                  <a
                    href="mailto:hello@tessimo.in"
                    className="text-[#F3EEE4] hover:text-[#E8900C] transition-colors"
                  >
                    hello@tessimo.in
                  </a>
                </div>
                <div>
                  <span className="caps text-[9.5px] text-[#8E969C] block">
                    Founder Direct
                  </span>
                  <a
                    href="mailto:shibabrataghosh@tessimo.in"
                    className="text-[#F3EEE4] hover:text-[#E8900C] transition-colors break-all"
                  >
                    shibabrataghosh@tessimo.in
                  </a>
                </div>
                <div>
                  <span className="caps text-[9.5px] text-[#8E969C] block mb-2">
                    Socials
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="https://wa.me/917432934247"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#F3EEE4]/15 bg-[#0B1A24] hover:border-[#25D366] text-xs text-[#F3EEE4]"
                    >
                      <WhatsAppLogo size={13} branded />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href="https://www.instagram.com/tessimo.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#F3EEE4]/15 bg-[#0B1A24] hover:border-[#DD2A7B] text-xs text-[#F3EEE4]"
                    >
                      <InstagramLogo size={13} branded />
                      <span>Instagram</span>
                    </a>
                    <a
                      href="https://www.facebook.com/tessimo.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#F3EEE4]/15 bg-[#0B1A24] hover:border-[#1877F2] text-xs text-[#F3EEE4]"
                    >
                      <FacebookLogo size={13} branded />
                      <span>Facebook</span>
                    </a>
                    <a
                      href="https://x.com/tessimoai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#F3EEE4]/15 bg-[#0B1A24] hover:border-[#F3EEE4] text-xs text-[#F3EEE4]"
                    >
                      <XLogo size={12} branded />
                      <span>@tessimoai</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-2">
                <a
                  href="https://wa.me/917432934247?text=Hi%20Tessimo%2C%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-[#E8900C] text-[#0B1A24] hover:bg-[#F3EEE4] transition-colors text-center caps text-[10.5px] font-bold"
                >
                  WhatsApp: +91 74329 34247
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    window.dispatchEvent(new CustomEvent("open-tessimo-ai"));
                  }}
                  className="w-full py-2.5 px-4 border border-[#D9B878]/35 text-[#F3EEE4] hover:border-[#2DD4BF] hover:text-[#2DD4BF] transition-colors caps text-[10.5px] cursor-pointer"
                >
                  Open Tessimo Bot
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-[#AEB4B8] caps border-t border-[#F3EEE4]/12 pt-4 text-[10px] sm:text-[11px] shrink-0">
            <a href="mailto:hello@tessimo.in" className="text-[#D9B878] hover:underline">
              hello@tessimo.in
            </a>
            <a
              href="https://www.instagram.com/tessimo.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3EEE4]"
            >
              IG &amp; FB: @tessimo.ai
            </a>
            <a
              href="https://wa.me/917432934247"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8900C] hover:underline"
            >
              WA: +91 74329 34247
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
