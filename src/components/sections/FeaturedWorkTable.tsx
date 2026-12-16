"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/canvas/Reveal";

export interface FeaturedWorkItem {
  id: "revent" | "lucidmediax" | "ashnetr";
  name: string;
  category: string;
  image: string;
  tagline: string;
  badge: string;
  highlight: string;
}

export function FeaturedWorkTable({
  onSelectProject,
}: {
  onSelectProject: (id: string) => void;
}) {
  const cards: FeaturedWorkItem[] = [
    {
      id: "revent",
      name: "Revent AI Labs",
      category: "Strategy / GTM / AI / Market Intelligence",
      image: "/assets/work/revent-card-v2.jpg",
      tagline: "GTM penetration framework and headless intelligence engine for enterprise AI automation in the UAE SME sector.",
      badge: "FLAGSHIP GTM",
      highlight: "550K+ UAE SMEs Mapped",
    },
    {
      id: "lucidmediax",
      name: "LucidMediax",
      category: "Digital Marketing / Client Work / Growth",
      image: "/assets/work/lucidmediax-card-v2.jpg",
      tagline: "Independent boutique agency directing brand identity, performance marketing, and creative production across 10 client ecosystems.",
      badge: "AGENCY ARCHIVE",
      highlight: "10 Verified Client Brands",
    },
    {
      id: "ashnetr",
      name: "Ashnetr",
      category: "Creator / Video / Community",
      image: "/assets/creator/creator-obs-setup.jpg",
      tagline: "Understanding attention from the inside out: script pacing, psychological packaging, and live stream retention systems.",
      badge: "CREATOR SANDBOX",
      highlight: "23,000+ Audience · 760K+ Views",
    },
  ];

  return (
    <section id="featured-work" className="relative py-14 desk-surface overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Row */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-4 border-b border-[#DCD6C8]">
            <div className="flex items-center gap-3">
              <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#141414]">
                FEATURED WORK
              </h2>
              <div className="h-[1px] w-12 sm:w-24 bg-neutral-400" />
              <span className="font-mono text-[11px] text-neutral-500 hidden md:inline">
                3 CORE PILLARS
              </span>
            </div>

            <button
              onClick={() => onSelectProject("lucidmediax")}
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-700 hover:text-neutral-950 transition-colors self-start sm:self-auto"
            >
              <span>EXPLORE CLIENT ARCHIVE (10 BRANDS)</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </Reveal>

        {/* 3 Prominent Homepage Featured Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, idx) => (
            <Reveal key={card.id} delay={idx * 70} className="flex">
              <div
                onClick={() => onSelectProject(card.id)}
                data-cursor="VIEW PROJECT →"
                className="bg-white p-3.5 pb-5 rounded-2xl border border-[#D8D2C5] shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between group relative w-full"
              >
              {/* Top Badge */}
              <div className="flex items-center justify-between pb-2.5 mb-2 px-1 border-b border-neutral-100">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-900 text-white uppercase tracking-wider">
                  {card.badge}
                </span>
                <span className="font-mono text-[10px] text-[#E0533C] font-semibold">
                  {card.highlight}
                </span>
              </div>

              {/* Card Creative Project Visual */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-neutral-900 mb-4 border border-neutral-200">
                <Image
                  src={card.image}
                  alt={card.name}
                  fill
                  className="object-cover group-hover:scale-102 transition-transform duration-500 ease-out"
                  sizes="(max-width: 768px) 100vw, 420px"
                />
              </div>

              {/* Title, Category & Description */}
              <div className="px-1 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans font-bold text-xl text-neutral-900 group-hover:text-[#E0533C] transition-colors leading-snug">
                    {card.name}
                  </h3>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500 mt-1 mb-2">
                    {card.category}
                  </p>
                  <p className="text-xs text-neutral-600 font-sans leading-relaxed font-light line-clamp-2">
                    {card.tagline}
                  </p>
                </div>

                {/* Bottom Trigger Action */}
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-neutral-900 font-semibold group-hover:text-[#E0533C] transition-colors">
                  <span>Open Deep Dive</span>
                  <div className="w-7 h-7 rounded-full bg-neutral-100 group-hover:bg-[#111111] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
