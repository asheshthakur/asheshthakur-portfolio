"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroWorktable() {
  const heroRef = useRef<HTMLElement>(null);
  const polaroidRef = useRef<HTMLDivElement>(null);
  const backLayerRef = useRef<HTMLDivElement>(null);
  const frontLayerRef = useRef<HTMLDivElement>(null);
  const deskStageRef = useRef<HTMLDivElement>(null);
  const headlineColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Choreographed Opening Timeline
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-name-line", {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
      })
        .from(
          ".hero-meta",
          {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.55"
        )
        .from(
          ".hero-artifact",
          {
            y: 65,
            scale: 0.92,
            opacity: 0,
            duration: 0.85,
            stagger: 0.07,
            ease: "power3.out",
          },
          "-=0.6"
        );

      // 2. Large-Scale Scroll-Linked Multi-Plane Desk Scrub
      if (heroRef.current) {
        gsap.to(headlineColRef.current, {
          y: -70,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.to(deskStageRef.current, {
          y: -110,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.to(".hero-drift-left", {
          y: -50,
          rotation: -9,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.to(".hero-drift-right", {
          y: -140,
          rotation: 7,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    });

    // 3. Interactive Pointer Depth Parallax (fine pointer only)
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !finePointer) {
      return () => mm.revert();
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (backLayerRef.current) {
        backLayerRef.current.style.transform = `translate3d(${currentX * -6}px, ${currentY * -5}px, 0)`;
      }
      if (polaroidRef.current) {
        polaroidRef.current.style.transform = `translate3d(${currentX * 5}px, ${currentY * 4}px, 0)`;
      }
      if (frontLayerRef.current) {
        frontLayerRef.current.style.transform = `translate3d(${currentX * 9}px, ${currentY * 7}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const section = heroRef.current;
    section?.addEventListener("pointermove", handlePointerMove, { passive: true });
    section?.addEventListener("pointerleave", handlePointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      mm.revert();
      section?.removeEventListener("pointermove", handlePointerMove);
      section?.removeEventListener("pointerleave", handlePointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen pt-24 pb-16 md:pt-32 md:pb-24 w-full overflow-hidden desk-surface flex flex-col justify-between"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Main Composition Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[620px] relative">
          
          {/* LEFT: Master Editorial Headline Area (5 cols) */}
          <div ref={headlineColRef} className="lg:col-span-5 flex flex-col justify-center relative z-20 pt-4 lg:pt-0">
            
            {/* "Hey, I'm" handwritten annotation with hand-drawn arrow */}
            <div className="hero-meta relative mb-2 inline-block self-start">
              <div className="flex items-center gap-2">
                <span className="font-handwriting text-3xl sm:text-4xl text-neutral-800 -rotate-6 transform inline-block">
                  Hey, I&rsquo;m
                </span>
                <svg
                  className="w-8 h-8 text-neutral-800 -rotate-12 translate-y-1"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 12 Q 24 10, 26 26" className="animate-draw-arrow" />
                  <path d="M20 23 L 26 28 L 29 20" className="animate-draw-arrow" />
                </svg>
              </div>
            </div>

            {/* Massive Bold Sans Name Display */}
            <h1 className="text-6xl sm:text-8xl xl:text-[92px] font-sans font-black tracking-[-0.04em] text-[#111111] leading-[0.88] uppercase mb-4">
              <span className="block overflow-hidden">
                <span className="hero-name-line block">ASHESH</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-name-line block">THAKUR</span>
              </span>
            </h1>

            {/* Subtitle Badge */}
            <div className="hero-meta font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#141414] mb-3">
              CREATIVE GROWTH &amp; GTM
            </div>

            {/* Disciplines Line */}
            <p className="hero-meta font-mono text-[11px] sm:text-xs text-neutral-500 tracking-wide mb-6 max-w-md leading-relaxed">
              Content / Digital Marketing / Strategy / Product Launches / AI Automation
            </p>

            {/* Core Manifesto with Warm Orange Underline */}
            <div className="hero-meta my-3 relative inline-block self-start">
              <p className="font-handwriting text-3xl sm:text-4xl text-neutral-900 leading-snug transform -rotate-1">
                Give me a problem. I&rsquo;ll figure it out.
              </p>
              {/* Hand-drawn coral/orange underline */}
              <svg
                className="w-full h-3.5 text-[#E0533C] mt-0.5"
                viewBox="0 0 320 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                preserveAspectRatio="none"
              >
                <path d="M2 9 Q 80 3, 160 8 T 318 7" className="animate-draw-underline" />
              </svg>
            </div>

            {/* Action Buttons */}
            <div className="hero-meta mt-8 flex items-center gap-5">
              <a
                href="#featured-work"
                className="inline-flex items-center gap-2.5 bg-[#111111] text-[#FAF8F5] text-xs font-mono font-semibold px-6 py-3.5 rounded-full hover:bg-neutral-800 transition-all shadow-md group"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#featured-work"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-600 hover:text-neutral-950 transition-colors py-2"
              >
                <span>OR SCROLL</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </a>
            </div>

            {/* Flat Vintage Camera on Far Left Desk */}
            <div className="hidden xl:block absolute -left-20 bottom-[-40px] w-28 h-20 pointer-events-none opacity-40 select-none -rotate-12">
              <svg viewBox="0 0 100 70" fill="none" stroke="#222222" strokeWidth="2" className="w-full h-full">
                <rect x="5" y="18" width="90" height="48" rx="6" fill="#2A2A2A" stroke="#111" strokeWidth="2.5" />
                <circle cx="50" cy="42" r="18" fill="#1A1A1A" stroke="#444" strokeWidth="2" />
                <circle cx="50" cy="42" r="10" fill="#333" stroke="#666" strokeWidth="1.5" />
                <rect x="20" y="10" width="18" height="8" rx="2" fill="#333" />
                <rect x="65" y="12" width="12" height="6" rx="2" fill="#555" />
                <circle cx="82" cy="26" r="3" fill="#E0533C" />
              </svg>
            </div>

          </div>

          {/* RIGHT: Master Physical Worktable Layering (7 cols) */}
          <div
            ref={deskStageRef}
            className="lg:col-span-7 relative h-[580px] sm:h-[640px] w-full flex items-center justify-center"
          >
            <div ref={backLayerRef} className="contents lg:block lg:absolute lg:inset-0 pointer-events-none">
              {/* 1. TOP RIGHT SCRIPT: "Better Brands Brighter People" */}
              <div className="hero-artifact absolute top-2 sm:top-6 right-8 sm:right-28 z-10 pointer-events-none select-none">
                <p className="font-handwriting text-2xl sm:text-3xl text-neutral-800 leading-tight text-right transform rotate-2">
                  Better<br />
                  Brands<br />
                  Brighter<br />
                  People
                </p>
              </div>
            </div>

            {/* 2. BLACK SLATE NOTEBOOK (Left of Central Photo) */}
            <div className="hero-artifact hero-drift-left absolute left-0 sm:left-4 top-16 sm:top-24 z-10 w-44 sm:w-52 bg-[#1C1C1C] text-stone-100 p-5 rounded-xl shadow-2xl transform -rotate-6 border border-neutral-700/60 paper-shadow-lift">
              <div className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 mb-3 pb-1.5 border-b border-neutral-700 flex items-center justify-between">
                <span>CHECKLIST</span>
                <span>DAILY</span>
              </div>
              <ul className="space-y-2 font-handwriting text-2xl sm:text-3xl text-stone-200">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 text-lg sm:text-xl font-mono">☑</span>
                  <span>Build</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 text-lg sm:text-xl font-mono">☑</span>
                  <span>Create</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 text-lg sm:text-xl font-mono">☑</span>
                  <span>Launch</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 text-lg sm:text-xl font-mono">☑</span>
                  <span>Grow</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 text-lg sm:text-xl font-mono">☑</span>
                  <span>Repeat.</span>
                </li>
              </ul>

              {/* Luxury metallic fountain pen resting diagonally */}
              <div className="absolute -bottom-6 -right-6 w-36 h-4 pointer-events-none transform -rotate-45 drop-shadow-md">
                <div className="w-full h-3 bg-gradient-to-r from-neutral-900 via-neutral-700 to-amber-300 rounded-full border border-black/40 relative">
                  <div className="absolute left-6 top-0 bottom-0 w-2 bg-amber-400/80" />
                  <div className="absolute right-2 top-0.5 bottom-0.5 w-4 bg-stone-300 rounded-r-full" />
                </div>
              </div>
            </div>

            {/* 3. TORN CRAFT PAPER NOTE (Below Left of Photo) */}
            <div className="hero-artifact hero-drift-left absolute left-6 sm:left-14 bottom-6 sm:bottom-12 z-30 w-36 sm:w-44 bg-[#EDE6D4] text-neutral-900 p-3.5 rounded shadow-lg transform rotate-3 border border-[#DCD3BE]">
              {/* Masking tape piece at top */}
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 masking-tape transform -rotate-2" />
              <p className="font-handwriting text-2xl sm:text-3xl leading-tight text-neutral-800 pt-1">
                Same<br />
                Guy...<br />
                Different<br />
                Projects
              </p>
            </div>

            {/* 4. THE MASTER CENTRAL POLAROID: ASHESH THAKUR */}
            <div ref={polaroidRef} className="hero-artifact relative z-20 will-change-transform">
            <div className="relative w-64 sm:w-80 md:w-[340px] bg-[#FAF8F5] p-3 sm:p-4 pb-8 sm:pb-12 rounded-sm shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] transform rotate-1 hover:rotate-0 transition-transform duration-500 border border-[#E6E1D8] group">
              {/* Masking tape at top of polaroid */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 masking-tape transform rotate-1 z-30" />
              
              <div className="relative aspect-square w-full bg-neutral-900 overflow-hidden shadow-inner">
                <Image
                  src="/assets/personal/polaroid-ashesh.jpg"
                  alt="Ashesh Thakur portrait"
                  fill
                  priority
                  className="object-cover object-top contrast-105"
                  sizes="(max-width: 768px) 280px, 340px"
                />
              </div>

              {/* White Chin Area of Polaroid */}
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                  REF 001 // THE BUILDER
                </span>
                <span className="font-handwriting text-lg text-neutral-700">
                  Ashesh
                </span>
              </div>
            </div>
            </div>

            {/* 5. WHITE SCRAP NOTE (Below Center-Right of Photo) */}
            <div ref={frontLayerRef} className="contents lg:block lg:absolute lg:inset-0 pointer-events-none z-25">
            <div className="hero-artifact absolute left-1/2 translate-x-12 sm:translate-x-16 bottom-2 sm:bottom-6 z-25 w-40 sm:w-48 bg-white/95 p-3 rounded-lg shadow-md transform -rotate-3 border border-neutral-200 pointer-events-auto">
              <div className="font-handwriting text-xl sm:text-2xl text-neutral-800 leading-snug">
                Ideas<br />
                Content<br />
                Strategy<br />
                Execution<br />
                Results
              </div>
              <div className="font-handwriting text-3xl text-neutral-800 text-right -mt-4">
                ☺
              </div>
            </div>
            </div>

            {/* 6. POLAROID TOP-RIGHT: SUNSET PHOTOGRAPH */}
            <div className="hero-artifact hero-drift-right absolute right-0 sm:right-6 top-8 sm:top-14 z-15 w-36 sm:w-44 bg-[#FAF8F5] p-2 sm:p-2.5 pb-6 sm:pb-8 rounded-sm shadow-xl transform rotate-6 hover:rotate-3 transition-transform duration-300 border border-[#E6E1D8]">
              <div className="relative aspect-4/3 w-full bg-neutral-800 overflow-hidden">
                <Image
                  src="/assets/personal/dubai-sunset.jpg"
                  alt="Sunset photograph"
                  fill
                  className="object-cover"
                  sizes="180px"
                />
              </div>
              <p className="font-handwriting text-sm sm:text-base text-neutral-800 leading-tight mt-2 px-0.5">
                Still<br />
                figuring it out...<br />
                And that&rsquo;s the fun.
              </p>
            </div>

            {/* 7. POLAROID CENTER-RIGHT: DUBAI SKYLINE / FRAME */}
            <div className="hero-artifact hero-drift-right absolute right-4 sm:right-12 top-48 sm:top-56 z-20 w-36 sm:w-44 bg-[#FAF8F5] p-2 sm:p-2.5 pb-6 sm:pb-8 rounded-sm shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-300 border border-[#E6E1D8]">
              <div className="relative aspect-3/4 w-full bg-neutral-800 overflow-hidden">
                <Image
                  src="/assets/personal/dubai-frame.jpg"
                  alt="Dubai Frame photograph"
                  fill
                  className="object-cover"
                  sizes="180px"
                />
              </div>
              <p className="font-handwriting text-sm sm:text-base text-neutral-800 mt-2 px-0.5 leading-tight">
                Dubai<br />
                &rarr; Bigger Dreams
              </p>
            </div>

            {/* 8. BLACK TEXTURED CARD: "Marketing x Technology x Human Stories = Impact" */}
            <div className="hero-artifact hero-drift-right absolute right-2 sm:right-10 bottom-4 sm:bottom-12 z-25 w-44 sm:w-52 bg-[#181818] text-stone-100 p-4 rounded-xl shadow-2xl transform rotate-3 border border-neutral-800">
              <div className="font-handwriting text-2xl sm:text-3xl leading-snug text-stone-200">
                Marketing<br />
                <span className="text-neutral-400 font-mono text-xs block my-0.5">&times;</span>
                Technology<br />
                <span className="text-neutral-400 font-mono text-xs block my-0.5">&times;</span>
                Human Stories<br />
                <span className="text-neutral-400 font-mono text-xs block my-0.5">=</span>
                <span className="text-[#E0533C] underline decoration-wavy decoration-[#E0533C]">
                  Impact
                </span>
              </div>
            </div>

            {/* 9. CAMERA ON FAR RIGHT DESK */}
            <div className="hidden xl:block absolute -right-8 bottom-0 w-32 h-28 pointer-events-none opacity-50 select-none rotate-12">
              <svg viewBox="0 0 100 80" fill="none" stroke="#222222" strokeWidth="2" className="w-full h-full">
                <rect x="8" y="24" width="84" height="50" rx="5" fill="#202020" stroke="#111" strokeWidth="2" />
                <rect x="25" y="14" width="30" height="12" rx="3" fill="#333" />
                <circle cx="58" cy="48" r="22" fill="#151515" stroke="#333" strokeWidth="3" />
                <circle cx="58" cy="48" r="14" fill="#0A0A0A" stroke="#555" strokeWidth="1.5" />
                <circle cx="80" cy="34" r="2.5" fill="#E0533C" />
                <text x="14" y="36" fill="#888" fontSize="6" fontFamily="monospace">SONY</text>
              </svg>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
