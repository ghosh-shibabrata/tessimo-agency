"use client";

import React, { useEffect, useRef, useState } from "react";

interface SplitHeadlineProps {
  text: string;
  emText?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SplitHeadline({
  text,
  emText,
  as: Tag = "h2",
  className = "",
}: SplitHeadlineProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.15 && rect.bottom >= -120) {
        setInView(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "220px 0px 120px 0px", threshold: 0.01 }
    );

    io.observe(el);

    const onScroll = () => {
      if (checkVisible()) {
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Safety fallback so headings are never trapped hidden on slow devices
    const timer = setTimeout(() => setInView(true), 900);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  const primaryWords = text.split(" ");
  const emWords = emText ? emText.split(" ") : [];

  return (
    <Tag ref={ref} className={`d split ${inView ? "in" : ""} ${className}`}>
      {primaryWords.map((word, idx) => (
        <React.Fragment key={`w-${idx}`}>
          <span className="wd">
            <span style={{ ["--d" as string]: idx }}>{word}</span>
          </span>
          {idx < primaryWords.length - 1 || emWords.length > 0 ? " " : ""}
        </React.Fragment>
      ))}
      {emWords.length > 0 && (
        <em>
          {emWords.map((word, idx) => (
            <React.Fragment key={`em-${idx}`}>
              <span className="wd">
                <span style={{ ["--d" as string]: primaryWords.length + idx }}>
                  {word}
                </span>
              </span>
              {idx < emWords.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
        </em>
      )}
    </Tag>
  );
}
