"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BrandItem {
  name: string;
  category: string;
  logo: string;
  scaleClass: string;
  invert?: boolean;
}

export function BrandsWorkedWith() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".brand-tile", {
        y: 36,
        scale: 0.94,
        opacity: 0,
        duration: 0.7,
        stagger: { amount: 0.45, from: "start" },
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const brands: BrandItem[] = [
    {
      name: "Revent",
      category: "AI & GTM Automation",
      logo: "/assets/brand-logos/revent-logo-white.png",
      scaleClass: "h-11 sm:h-12 w-auto max-w-[180px]",
    },
    {
      name: "LucidMediax",
      category: "Digital Marketing & Growth",
      logo: "/assets/brand-logos/lmx-logo.jpg",
      scaleClass: "h-14 sm:h-16 w-auto rounded-lg",
    },
    {
      name: "AATMA",
      category: "Mind-Body Medicine",
      logo: "/assets/brand-logos/aatma-logo.png",
      scaleClass: "h-14 sm:h-16 w-auto p-1 bg-white/95 rounded-lg",
    },
    {
      name: "Rediscover Health",
      category: "Metabolic Health",
      logo: "/assets/brand-logos/rediscover-health-logo.png",
      scaleClass: "h-12 sm:h-13 w-auto px-2 py-1 bg-white/95 rounded-lg",
    },
    {
      name: "Team TxT",
      category: "Esports & Gaming",
      logo: "/assets/brand-logos/teamtxt-logo.jpg",
      scaleClass: "h-14 sm:h-16 w-auto rounded-lg",
    },
    {
      name: "Big Bars",
      category: "Luxury Hampers",
      logo: "/assets/brand-logos/bigbars-logo.jpg",
      scaleClass: "h-14 sm:h-16 w-auto rounded-full bg-white/95",
    },
    {
      name: "Teach For India",
      category: "Educational Equity",
      logo: "/assets/brand-logos/teach-for-india-logo.png",
      scaleClass: "h-14 sm:h-16 w-auto rounded-lg",
    },
    {
      name: "Moustache",
      category: "Experiential Stays",
      logo: "/assets/lucidmediax/moustache-logo.png",
      scaleClass: "h-8 sm:h-9 w-auto max-w-[150px]",
    },
    {
      name: "Shahi Enterprises",
      category: "Industrial Supplies",
      logo: "/assets/brand-logos/shahi-enterprises-logo.png",
      scaleClass: "h-12 sm:h-14 w-auto",
    },
    {
      name: "Glitz & Gloss",
      category: "Auto Detailing & PPF",
      logo: "/assets/lucidmediax/glitz-gloss-logo.png",
      scaleClass: "h-11 sm:h-12 w-auto",
    },
    {
      name: "Express Yours",
      category: "Express Logistics",
      logo: "/assets/brand-logos/express-yours-logo.jpg",
      scaleClass: "h-14 sm:h-16 w-auto rounded-lg",
    },
    {
      name: "The Unplugged",
      category: "Trust in Nature & Science",
      logo: "/assets/brand-logos/the-unplugged-logo.webp",
      scaleClass: "h-14 sm:h-16 w-auto rounded-lg",
    },
  ];

  return (
    <div ref={sectionRef} className="relative w-full bg-[#111111] text-[#FAF8F5] pt-16 pb-14 overflow-hidden">
      
      {/* Torn paper edge transition running along top */}
      <div className="absolute top-0 inset-x-0 -translate-y-[98%] w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg
          className="w-full h-10 sm:h-14 text-[#111111] fill-current"
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
        >
          <path d="M0,40 L0,18 Q40,6 80,22 T160,14 T240,28 T320,10 T400,24 T480,12 T560,30 T640,16 T720,26 T800,8 T880,24 T960,14 T1040,28 T1120,12 L1200,22 L1200,40 Z" />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with Handwritten Callout */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-neutral-800">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-400 font-bold">
              BRANDS I&rsquo;VE WORKED WITH
            </div>
            <p className="font-mono text-[11px] text-neutral-500 mt-1">
              12 Client Ecosystems Across Enterprise AI, Healthcare, Logistics, Hospitality &amp; Culture
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="font-handwriting text-2xl sm:text-3xl text-neutral-300 rotate-1">
              Many Projects One Direction
            </span>
            <svg
              className="w-6 h-6 text-neutral-400 rotate-45 -translate-y-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* 2-Row Generous & Art-Directed Logo Grid (6 cols on lg, 3 on sm, 2 on mobile) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 items-stretch">
          {brands.map((b, idx) => (
            <div
              key={idx}
              className="brand-tile min-h-[110px] sm:min-h-[125px] p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-neutral-600 transition-all flex flex-col items-center justify-between text-center group"
            >
              {/* Logo Stage */}
              <div className="w-full flex-1 flex items-center justify-center py-1">
                <img
                  src={b.logo}
                  alt={`${b.name} logo`}
                  className={`${b.scaleClass} object-contain transition-opacity ${
                    b.invert ? "filter invert brightness-125" : ""
                  } opacity-85 group-hover:opacity-100`}
                />
              </div>

              {/* Brand Label Underneath for 100% Instant Clarity */}
              <div className="mt-2 pt-2 border-t border-neutral-800/60 w-full">
                <div className="font-sans font-semibold text-xs text-neutral-300 group-hover:text-white transition-colors truncate">
                  {b.name}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 truncate">
                  {b.category}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Colophon Bar */}
        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-neutral-400">
          
          <div>
            &copy; 2025 ASHESH THAKUR. ALL RIGHTS RESERVED.
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6 text-neutral-300">
            <a
              href="https://www.linkedin.com/in/asheshthakur/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
              </svg>
            </a>

            <a
              href="mailto:work.asheshthakur@gmail.com"
              className="hover:text-white transition-colors"
              aria-label="Email"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>

            <a
              href="https://youtube.com/@ashnetr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73z" />
              </svg>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
            </a>
          </div>

          {/* Right Action CTA */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-mono text-xs text-white hover:text-[#E0533C] transition-colors group uppercase tracking-wider"
          >
            <span>LET&rsquo;S MAKE SOMETHING MOVE.</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>

        </div>

      </div>
    </div>
  );
}
