"use client";

import React, { useState, useEffect, useRef } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);

      if (progressRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#EFECE6]/90 backdrop-blur-md border-b border-[#DDD8CE] py-3 shadow-xs"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand & Subtitle */}
          <a href="#hero" className="flex items-center gap-2 group focus:outline-none">
            <span className="font-sans font-bold text-sm sm:text-base tracking-tight text-[#141414]">
              ASHESH THAKUR
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E0533C]" />
            <span className="font-handwriting text-base sm:text-lg text-neutral-600 font-semibold group-hover:text-neutral-900 transition-colors">
              Creative Growth &amp; GTM
            </span>
          </a>

          {/* Minimalist Desk Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            <a
              href="#featured-work"
              className="hover:text-neutral-900 transition-colors relative py-1 hover:underline underline-offset-4 decoration-neutral-400"
            >
              WORK
            </a>
            <a
              href="#about"
              className="hover:text-neutral-900 transition-colors relative py-1 hover:underline underline-offset-4 decoration-neutral-400"
            >
              ABOUT
            </a>
            <a
              href="#builds"
              className="hover:text-neutral-900 transition-colors relative py-1 hover:underline underline-offset-4 decoration-neutral-400"
            >
              BUILDS
            </a>
            <a
              href="#contact"
              className="hover:text-neutral-900 transition-colors relative py-1 hover:underline underline-offset-4 decoration-neutral-400"
            >
              CONTACT
            </a>
          </nav>

          {/* Location & Real-time Availability Indicator */}
          <div className="flex items-center gap-3 text-right">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-600 uppercase tracking-wider">
                <span>DUBAI, UAE</span>
                <span className="text-neutral-300">/</span>
                <span>INDIA</span>
                <span className="relative flex h-2 w-2 ml-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
              </div>
              <span className="font-mono text-[9px] text-neutral-400">
                Available for the right project.
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Editorial Reading Progress Hairline */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E0533C]/70 origin-left pointer-events-none"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
