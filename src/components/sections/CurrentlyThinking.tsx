"use client";

import React, { useState } from "react";
import { thoughts } from "@/data/thoughts";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/canvas/Reveal";

export function CurrentlyThinking() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const currentThought = thoughts[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : thoughts.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < thoughts.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="thinking" className="relative py-16 desk-surface border-t border-[#DDD8CE] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#DCD6C8]">
            <div className="flex items-center gap-3">
              <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#141414]">
                CURRENTLY THINKING ABOUT
              </h2>
              <div className="h-[1px] w-12 sm:w-20 bg-neutral-400" />
              <span className="font-mono text-[11px] text-neutral-500 hidden sm:inline">
                NOTEBOOK DISPATCHES
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-neutral-500 font-semibold tracking-wider">
                {currentThought.index} / 0{thoughts.length}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrev}
                  aria-label="Previous thought"
                  className="w-8 h-8 rounded-full bg-white border border-[#DDD8CE] text-neutral-700 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors flex items-center justify-center cursor-pointer shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next thought"
                  className="w-8 h-8 rounded-full bg-white border border-[#DDD8CE] text-neutral-700 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors flex items-center justify-center cursor-pointer shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* The Open Editorial Thought Stage */}
        <Reveal delay={80}>
          <div className="bg-white p-6 sm:p-10 lg:p-12 rounded-2xl border border-[#DDD8CE] shadow-md relative overflow-hidden transition-all duration-300">
            
            {/* Subtle masking tape corner accent */}
            <div className="absolute -top-3 right-12 w-28 h-5 masking-tape transform rotate-2 z-10" />

            <div key={currentThought.id} className="max-w-3xl mx-auto text-center animate-editorial-fade">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#DDD8CE] font-mono text-[10px] font-semibold tracking-wider uppercase text-neutral-600">
                {currentThought.category}
              </span>
              <span className="font-mono text-xs text-neutral-400">·</span>
              <span className="font-mono text-xs text-[#E0533C] font-semibold">
                THOUGHT {currentThought.index}
              </span>
            </div>

            {/* Core Thought Headline */}
            <blockquote className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 leading-snug tracking-tight mb-6">
              &ldquo;{currentThought.headline}&rdquo;
            </blockquote>

            {/* Analytical Supporting Body */}
            <p className="font-sans text-sm sm:text-base text-neutral-600 leading-relaxed font-light max-w-2xl mx-auto mb-8">
              {currentThought.body}
            </p>

            {/* Context Attribution */}
            <div className="pt-5 border-t border-neutral-100 flex flex-col items-center justify-center gap-4 text-xs font-mono text-neutral-400">
              <div className="flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0" />
                <span>{currentThought.context}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                {thoughts.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Jump to thought ${t.index}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      currentIndex === idx
                        ? "w-8 bg-neutral-900"
                        : "w-2 bg-neutral-200 hover:bg-neutral-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
