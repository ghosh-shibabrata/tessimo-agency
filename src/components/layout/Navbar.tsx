"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { TessimoIcon } from "@/components/brand/TessimoIcon";
import { RobotBotIcon } from "@/components/brand/RobotBotIcon";
import { NavPerimeterBots } from "@/components/layout/NavPerimeterBots";

const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Architecture", href: "#architecture" },
  { name: "Why Us", href: "#why-different" },
  { name: "Packages", href: "#packages" },
  { name: "Contact", href: "#contact" },
];

const MENU_ITEMS = [
  { num: "01", title: "Our Architecture", href: "#architecture", roman: "I", swatch: "#D9B878" },
  { num: "02", title: "Why Tessimo", href: "#why-different", roman: "II", swatch: "#E8900C" },
  { num: "03", title: "Products & Services", href: "#services", roman: "III", swatch: "#2DD4BF" },
  { num: "04", title: "Leadership & Disciplines", href: "#disciplines", roman: "IV", swatch: "#12609C" },
  { num: "05", title: "Packages & Industries", href: "#packages", roman: "V", swatch: "#F3EEE4" },
  { num: "06", title: "Capabilities Arena", href: "#capabilities", roman: "VI", swatch: "#12609C" },
  { num: "07", title: "Autonomous Pipeline", href: "#pipeline", roman: "VII", swatch: "#ff2d55" },
  { num: "08", title: "Start a Project", href: "#contact", roman: "VIII", swatch: "#E8900C" },
];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenuIdx, setHoveredMenuIdx] = useState(0);

  // Sliding saffron lamp + navbar ref for 4 perimeter colliding robots
  const navBarRef = useRef<HTMLDivElement>(null);
  const linksWrapRef = useRef<HTMLUListElement>(null);
  const [lampStyle, setLampStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 60);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLinkHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const wrap = linksWrapRef.current;
    if (!wrap) return;
    const linkRect = e.currentTarget.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    setLampStyle({
      left: linkRect.left - wrapRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  };

  const handleLinksLeave = () => {
    setLampStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  const activeSwatch = MENU_ITEMS[hoveredMenuIdx] || MENU_ITEMS[0];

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
          {/* 4 Colliding Outer-Perimeter Walking Robots */}
          <NavPerimeterBots navBarRef={navBarRef} />

          {/* Left: Brand Crest + Wordmark */}
          <Link
            href="#top"
            className="flex items-center gap-2 sm:gap-3 shrink-0 group focus:outline-none"
            aria-label="Tessimo Home"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F3EEE4]/10 border border-[#D9B878]/35 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0">
              <TessimoIcon size={18} variant="teal" />
            </span>
            <b className="d text-[16px] sm:text-[19px] text-[#F3EEE4] tracking-[-0.02em] whitespace-nowrap">
              Tessimo
            </b>
          </Link>

          {/* Center: Links with Sliding Saffron Lamp */}
          <ul
            ref={linksWrapRef}
            onMouseLeave={handleLinksLeave}
            className="nav-links-wrap caps hidden lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.name} className="h-full flex items-center">
                <a href={link.href} onMouseEnter={handleLinkHover}>
                  {link.name}
                </a>
              </li>
            ))}
            <li
              aria-hidden="true"
              className="nav-lamp"
              style={{
                transform: `translateX(${lampStyle.left}px)`,
                width: `${lampStyle.width}px`,
                opacity: lampStyle.opacity,
              }}
            />
          </ul>

          {/* Right Tools: Robot AI Button + WhatsApp + Saffron Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 ml-auto lg:ml-0 shrink-0">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("open-tessimo-ai"));
              }}
              className="group inline-flex items-center gap-1.5 sm:gap-2 h-[36px] sm:h-[40px] px-2.5 sm:px-3.5 border border-[#D9B878]/45 bg-[#060D12]/65 text-[#F3EEE4] hover:border-[#2DD4BF] hover:bg-[#0B1A24] transition-all text-[10px] sm:text-[10.5px] font-bold tracking-[0.14em] uppercase cursor-pointer whitespace-nowrap"
              aria-label="Open Tessimo AI Robot"
            >
              <RobotBotIcon
                size={20}
                className="transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 shrink-0"
              />
              <span className="hidden sm:inline">AI Bot</span>
            </button>

            <a
              href="https://wa.me/917432934247?text=Hi%20Tessimo%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center h-[40px] px-3.5 border border-[#D9B878]/45 text-[#D9B878] hover:bg-[#D9B878] hover:text-[#0B1A24] transition-colors text-[10.5px] font-bold tracking-[0.14em] uppercase whitespace-nowrap"
            >
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="h-[38px] sm:h-[44px] px-3 sm:px-4 bg-[#E8900C] text-[#0B1A24] flex items-center gap-2 sm:gap-2.5 font-bold text-[10px] sm:text-[11px] tracking-[0.18em] uppercase hover:bg-[#F3EEE4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label="Open full site menu"
              aria-expanded={menuOpen}
            >
              <span>Menu</span>
              <span className="grid gap-[4px]">
                <i className="block w-3.5 sm:w-4 h-[2px] bg-current" />
                <i className="block w-3.5 sm:w-4 h-[2px] bg-current" />
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* =================================================================
          FULL-SCREEN CURTAIN MENU OVERLAY
         ================================================================= */}
      <div
        className={`curtain-menu ${menuOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site Menu"
      >
        <div className="wrap h-full grid grid-rows-[auto_1fr_auto] pt-5 sm:pt-6 pb-6 sm:pb-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between h-14">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <TessimoIcon size={24} variant="teal" />
              <b className="d text-[18px] sm:text-[20px] text-[#F3EEE4]">
                Tessimo Technology
              </b>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="caps ul-link text-[#F3EEE4]"
            >
              Close
            </button>
          </div>

          {/* Center Body: Numbered List + Swatch Roman Card */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 sm:gap-10 items-center py-4 sm:py-6 overflow-y-auto">
            <ol className="menu-list-ol list-none space-y-1 sm:space-y-0">
              {MENU_ITEMS.map((item, idx) => (
                <li
                  key={item.num}
                  className="menu-list-item overflow-hidden"
                  style={{ transitionDelay: `${idx * 40}ms` }}
                >
                  <a
                    href={item.href}
                    onMouseEnter={() => setHoveredMenuIdx(idx)}
                    onClick={() => setMenuOpen(false)}
                    style={{ ["--sw" as string]: item.swatch }}
                  >
                    <span className="n caps w-7 sm:w-9 text-[#D9B878] text-[10px] sm:text-[11.5px]">
                      {item.num}
                    </span>
                    <span className="t d text-[clamp(26px,5.2vw,60px)] text-[#F3EEE4] transition-all duration-500">
                      {item.title}
                    </span>
                  </a>
                </li>
              ))}
            </ol>

            {/* Right Dynamic Colored Swatch Card */}
            <div
              className="hidden lg:grid place-items-center aspect-[4/5] max-h-[60vh] w-full max-w-[420px] justify-self-end transition-colors duration-500 relative overflow-hidden"
              style={{ backgroundColor: activeSwatch.swatch }}
            >
              <b
                className="d text-[clamp(120px,16vw,240px)] select-none"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "2px rgba(11, 26, 36, 0.55)",
                }}
              >
                {activeSwatch.roman}
              </b>
              <span className="caps absolute bottom-6 left-6 text-[#0B1A24]/80">
                {activeSwatch.title}
              </span>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-[#AEB4B8] caps border-t border-[#F3EEE4]/15 pt-4 text-[10px] sm:text-[11px]">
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
