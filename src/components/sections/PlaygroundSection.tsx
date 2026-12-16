"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { playgroundItems, PlaygroundItem } from "@/data/playground";
import { ArrowUpRight, X, FlaskConical, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/canvas/Reveal";

export function PlaygroundSection() {
  const [selectedItem, setSelectedItem] = useState<PlaygroundItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    (window as any).lenis?.stop();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      (window as any).lenis?.start();
    };
  }, [selectedItem]);

  const getStatusBadge = (status: PlaygroundItem["status"]) => {
    switch (status) {
      case "LIVE SYSTEM":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "INTERNAL TOOL":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "AUTOMATION":
        return "bg-amber-100 text-amber-800 border-amber-200";
      default:
        return "bg-neutral-100 text-neutral-700 border-neutral-200";
    }
  };

  return (
    <section id="builds" className="relative py-16 desk-surface border-t border-[#DDD8CE] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#DCD6C8]">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#141414]">
                  BUILDS
                </h2>
                <div className="h-[1px] w-12 sm:w-20 bg-neutral-400" />
                <span className="font-mono text-[11px] text-[#E0533C] font-semibold">
                  REAL SYSTEMS &amp; PROTOTYPES
                </span>
              </div>
              <p className="font-handwriting text-2xl text-neutral-600 mt-1">
                &ldquo;Working systems, internal tools, and automation pipelines I&rsquo;ve built.&rdquo;
              </p>
            </div>

            <a
              href="https://github.com/asheshthakur"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-700 hover:text-neutral-950 transition-colors self-start sm:self-auto"
            >
              <span>VIEW ON GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </Reveal>

        {/* Builds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {playgroundItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70} className="flex">
              <div
                onClick={() => setSelectedItem(item)}
                data-cursor="INSPECT BUILD →"
                className="bg-white p-5 sm:p-6 rounded-2xl border border-[#DDD8CE] shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 group flex flex-col justify-between cursor-pointer w-full"
              >
              <div>
                {/* Card Top Metadata */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-neutral-100">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400">
                      {item.date}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
                    {item.type}
                  </span>
                </div>

                {/* Card Preview Thumbnail */}
                {item.image && (
                  <div className="relative aspect-16/10 w-full rounded-xl overflow-hidden bg-neutral-900 mb-4 border border-neutral-200">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-top group-hover:scale-102 transition-transform duration-500 ease-out"
                      sizes="(max-width: 768px) 100vw, 420px"
                    />
                  </div>
                )}

                {/* Title & Description */}
                <h3 className="font-sans font-bold text-lg text-neutral-900 group-hover:text-[#E0533C] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 font-sans font-light leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div>
                {/* Notes Heuristic */}
                {item.notes && (
                  <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#E8E4DA] text-[11px] font-mono text-neutral-700 mb-4 flex items-start gap-2">
                    <span className="text-neutral-400 font-bold">&rarr;</span>
                    <span><strong>Observation:</strong> {item.notes}</span>
                  </div>
                )}

                {/* Bottom Tags & Run Trigger */}
                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-50 text-neutral-600 border border-neutral-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItem(item);
                    }}
                    aria-label={`Inspect ${item.title}`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-neutral-900 font-semibold group-hover:text-[#E0533C] transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>

      </div>

      {/* Experiment Inspector Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          data-lenis-prevent
          style={{ touchAction: "pan-y" }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto overscroll-contain"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            style={{ touchAction: "pan-y", WebkitOverflowScrolling: "touch" }}
            className="bg-[#FAF8F5] w-full max-w-2xl rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto overscroll-contain relative border border-[#DDD8CE] modal-scroll-container my-auto animate-editorial-fade"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close experiment inspector"
              className="absolute top-5 right-5 p-2 rounded-full bg-neutral-200 hover:bg-neutral-300 text-neutral-800 transition-colors z-20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="border-b border-neutral-200 pb-5 mb-6 pr-10">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${getStatusBadge(selectedItem.status)}`}>
                  {selectedItem.status}
                </span>
                <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider">
                  {selectedItem.type} · {selectedItem.date}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-sans font-bold text-neutral-900 tracking-tight">
                {selectedItem.title}
              </h3>
            </div>

            <div className="space-y-5">
              {selectedItem.image && (
                <div className="relative aspect-16/10 w-full rounded-xl overflow-hidden bg-neutral-900 border border-[#DDD8CE] shadow-xs">
                  <Image
                    src={selectedItem.image}
                    alt={`${selectedItem.title} preview`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 680px"
                  />
                </div>
              )}

              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-1.5">
                  OVERVIEW
                </div>
                <p className="text-sm sm:text-base text-neutral-700 font-sans leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>

              {selectedItem.hypothesis && (
                <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#DDD8CE]">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#E0533C] font-semibold mb-2">
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>WORKING HYPOTHESIS</span>
                  </div>
                  <p className="text-sm text-neutral-800 font-sans leading-relaxed">
                    {selectedItem.hypothesis}
                  </p>
                </div>
              )}

              {selectedItem.howItWorks && selectedItem.howItWorks.length > 0 && (
                <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#DDD8CE]">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-3">
                    MECHANICS &amp; APPROACH
                  </div>
                  <ul className="space-y-2.5">
                    {selectedItem.howItWorks.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                        <span className="font-mono text-[11px] font-bold text-neutral-400 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedItem.notes && (
                <div className="p-3.5 rounded-xl bg-white border border-[#E8E4DA] text-xs font-mono text-neutral-700 flex items-start gap-2">
                  <span className="text-[#E0533C] font-bold">&rarr;</span>
                  <span><strong>Observation:</strong> {selectedItem.notes}</span>
                </div>
              )}

              <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded text-[11px] font-mono bg-white text-neutral-700 border border-[#DDD8CE]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedItem.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white font-mono text-xs font-semibold hover:bg-neutral-800 transition-colors shrink-0 shadow-xs"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
