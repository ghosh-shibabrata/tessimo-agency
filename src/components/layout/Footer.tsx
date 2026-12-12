"use client";

import React, { useState, useEffect } from "react";
import {
  WhatsAppLogo,
  InstagramLogo,
  FacebookLogo,
  XLogo,
} from "@/components/brand/SocialIcons";

export function Footer() {
  const [year, setYear] = useState(2026);
  const letters = "TESSIMO".split("");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#0B1A24] text-[#F3EEE4] pt-24 sm:pt-24 pb-0 overflow-hidden scroll-mt-24">
      {/* Top Callout Strip */}
      <div className="wrap pb-12 sm:pb-16 border-b border-[#F3EEE4]/15 flex flex-wrap items-center justify-between gap-6">
        <p className="d text-2xl sm:text-4xl leading-tight">
          Built to replace manual friction.{" "}
          <em className="text-[#E8900C]">Ready to build?</em>
        </p>

        <a
          href="https://wa.me/917432934247?text=Hi%20Tessimo%2C%20I%27d%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ed btn-ivory caps"
        >
          <WhatsAppLogo size={16} branded />
          <span>Chat on WhatsApp</span>
          <span className="ar">→</span>
        </a>
      </div>

      {/* 4-Column Directory */}
      <div className="wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 py-14 sm:py-16">
        <div>
          <p className="d text-[clamp(28px,2.8vw,44px)] leading-[1.04] max-w-[14ch]">
            Less manual.{" "}
            <em className="text-[#E8900C]">More momentum.</em>
          </p>
          <p className="mt-4 text-sm text-[#AEB4B8] max-w-[30ch] leading-relaxed">
            AI &amp; Software Engineering Company building custom software, RAG agents, automation systems &amp; scalable cloud infrastructure.
          </p>
        </div>

        <div>
          <h4 className="caps text-[#D9B878] mb-5">Engineering</h4>
          <ul className="space-y-3 text-[15px] text-[#CFC8BB] font-medium">
            <li><a className="ul-link" href="#architecture">System Architecture</a></li>
            <li><a className="ul-link" href="#why-different">Why Tessimo</a></li>
            <li><a className="ul-link" href="#services">Our Services (06)</a></li>
            <li><a className="ul-link" href="#packages">Engagement Models</a></li>
            <li><a className="ul-link" href="#careers">Careers</a></li>
            <li><a className="ul-link" href="#contact">Start a Project</a></li>
          </ul>
        </div>

        <div>
          <h4 className="caps text-[#D9B878] mb-5">Socials &amp; Links</h4>
          <ul className="space-y-3 text-[15px] text-[#CFC8BB] font-medium">
            <li>
              <a
                className="ul-link inline-flex items-center gap-2.5"
                href="https://www.instagram.com/tessimo.ai/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramLogo size={16} branded />
                <span>Instagram (@tessimo.ai)</span>
              </a>
            </li>
            <li>
              <a
                className="ul-link inline-flex items-center gap-2.5"
                href="https://www.facebook.com/tessimo.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookLogo size={16} branded />
                <span>Facebook (@tessimo.ai)</span>
              </a>
            </li>
            <li>
              <a
                className="ul-link inline-flex items-center gap-2.5"
                href="https://x.com/tessimoai"
                target="_blank"
                rel="noopener noreferrer"
              >
                <XLogo size={14} branded />
                <span>X (@tessimoai)</span>
              </a>
            </li>
            <li>
              <a
                className="ul-link inline-flex items-center gap-2.5"
                href="https://www.linkedin.com/in/shibabrata-ghosh/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className="ul-link"
                href="https://github.com/ghosh-shibabrata"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="caps text-[#D9B878] mb-5">Contact &amp; Support</h4>
          <ul className="space-y-3 text-[15px] text-[#CFC8BB] font-medium">
            <li>
              <a
                className="ul-link text-[#25D366] inline-flex items-center gap-2"
                href="https://wa.me/917432934247"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppLogo size={16} branded />
                <span>+91 74329 34247</span>
              </a>
            </li>
            <li>
              <a className="ul-link" href="mailto:hello@tessimo.in">
                Support: hello@tessimo.in
              </a>
            </li>
            <li>
              <a className="ul-link break-all" href="mailto:shibabrataghosh@tessimo.in">
                shibabrataghosh@tessimo.in
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Giant Cutout Wordmark with Flowing Gradient Behind Letters */}
      <div className="wrap mt-6 overflow-hidden">
        <span className="caps text-[#E8900C] block mb-2">
          Tessimo Technology · Web &amp; AI
        </span>

        <div className="relative inline-block isolate leading-none select-none overflow-hidden max-w-full">
          {/* Flowing atmospheric gradient revealed through white cutout letters */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#12609C] via-[#E8900C] to-[#D9B878] opacity-90"
            aria-hidden="true"
          />
          <span
            className="bigmark-letters d relative bg-[#0B1A24] text-white mix-blend-darken inline-flex text-[clamp(40px,14.8vw,240px)] leading-[0.82] whitespace-nowrap tracking-[-0.03em]"
            aria-hidden="true"
          >
            {letters.map((char, idx) => (
              <span key={`${char}-${idx}`}>{char}</span>
            ))}
          </span>
        </div>
      </div>

      {/* Legal Bottom Bar */}
      <div className="wrap flex flex-wrap items-baseline justify-between gap-4 pt-8 pb-24 sm:pb-8 pr-16 sm:pr-20 mt-8 border-t border-[#F3EEE4]/15 text-[#8E969C] text-xs font-medium">
        <span>© {year} Tessimo Technology. All rights reserved.</span>
        <span>
          Architected &amp; built by <strong className="text-[#F3EEE4]">Shibabrata Ghosh</strong>
        </span>
        <span>hello@tessimo.in · @tessimo.ai · +91 74329 34247</span>
      </div>
    </footer>
  );
}
