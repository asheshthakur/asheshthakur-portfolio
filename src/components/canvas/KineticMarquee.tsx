"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function KineticMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      if (!track) return;

      const tween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 350, 4);
          const dir = self.direction === -1 ? -1 : 1;
          gsap.to(tween, {
            timeScale: (1 + velocity) * dir,
            duration: 0.35,
            overwrite: true,
          });
        },
      });
    });

    return () => mm.revert();
  }, []);

  const items = [
    "CREATIVE GROWTH",
    "GO-TO-MARKET STRATEGY",
    "AI AUTOMATION",
    "CONTENT ARCHITECTURE",
    "PRODUCT LAUNCHES",
    "MARKET INTELLIGENCE",
  ];

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden border-y border-[#DCD6C8] bg-[#141414] text-[#FAF8F5] py-4 sm:py-5 select-none"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {items.map((label, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span className="font-sans font-black text-xl sm:text-3xl tracking-tight uppercase px-5 sm:px-8">
                  {label}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#E0533C] shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
