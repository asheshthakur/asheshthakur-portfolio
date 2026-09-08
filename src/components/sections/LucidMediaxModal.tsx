"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Check, Presentation, ArrowRight, FolderKanban, Maximize2 } from "lucide-react";
import { agencyProjects, AgencyProject } from "@/data/projects";

export function LucidMediaxModal({
  projectId,
  onClose,
}: {
  projectId?: string;
  onClose: () => void;
}) {
  // If user clicked a specific client like "aatma", start on it; otherwise default to "aatma" or "big-bars"
  const initialId = agencyProjects.some((p) => p.id === projectId) ? projectId! : "aatma";
  const [selectedId, setSelectedId] = useState<string>(initialId);
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string; caption: string } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, lightboxImage]);

  const currentProject = agencyProjects.find((p) => p.id === selectedId) || agencyProjects[0];
  const bigBarsProject = agencyProjects.find((p) => p.id === "big-bars");
  const slides = bigBarsProject?.slides || [];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto overscroll-contain"
      data-lenis-prevent
      style={{ touchAction: "pan-y" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="bg-[#FAF8F5] w-full max-w-5xl rounded-2xl p-5 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto overscroll-contain relative border border-[#DDD8CE] modal-scroll-container my-auto"
        style={{ touchAction: "pan-y", WebkitOverflowScrolling: "touch" }}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 rounded-full bg-neutral-200 hover:bg-neutral-300 text-neutral-800 transition-colors z-30 shadow-xs"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Agency Master Header */}
        <div className="pb-6 mb-6 border-b border-neutral-200">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-black p-1 shrink-0 border border-neutral-800 shadow-md">
              <img
                src="/assets/brand-logos/lmx-logo.jpg"
                alt="LucidMediax Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-neutral-900 text-white text-[10px] font-mono tracking-wider uppercase mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E0533C]" />
                <span>AGENCY ARCHIVE // 2021 - 2024</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-neutral-900 tracking-tight">
                LucidMediax: Selected Client Work
              </h2>
              <p className="font-mono text-xs text-neutral-500 uppercase tracking-wider mt-0.5">
                Digital Marketing / Client Work / Growth · 10 Client Brands
              </p>
            </div>
          </div>
        </div>

        {/* AUTHORITATIVE 10 CLIENTS SELECTOR TRAY */}
        <div className="mb-6">
          <div className="flex items-center justify-between pb-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-800 font-bold">
              CLIENTS I&rsquo;VE WORKED WITH (10)
            </span>
            <span className="font-mono text-[10px] text-neutral-400">
              CLICK ANY BRAND TO INSPECT SERVICES &amp; WORK
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {agencyProjects.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedId(p.id);
                  setSlideIndex(0);
                }}
                className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                  selectedId === p.id
                    ? "bg-[#111111] text-white border-[#111111] shadow-md ring-1 ring-neutral-900"
                    : "bg-white text-neutral-800 border-[#DDD8CE] hover:border-neutral-500 hover:bg-[#FAF8F5]"
                }`}
              >
                <div className="w-7 h-7 rounded-lg overflow-hidden bg-neutral-100 shrink-0 flex items-center justify-center p-0.5 border border-neutral-200">
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-sans font-bold text-xs truncate">
                    {p.name}
                  </div>
                  <div className="font-mono text-[9px] text-neutral-400 truncate">
                    {p.category.split("&")[0]}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* SELECTED CLIENT DEEP DIVE STAGE */}
        <div className="bg-white p-5 sm:p-7 rounded-2xl border border-[#DCD6C8] shadow-md mb-8">
          
          {/* Brand Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-neutral-100">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-neutral-950 p-1.5 flex items-center justify-center shrink-0 border border-neutral-200">
                <img
                  src={currentProject.logo}
                  alt={currentProject.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#E0533C] font-semibold">
                  {currentProject.category} · {currentProject.year}
                </span>
                <h3 className="text-2xl font-sans font-bold text-neutral-900">
                  {currentProject.name}
                </h3>
              </div>
            </div>

            <div className="font-mono text-xs text-neutral-400 self-start sm:self-auto">
              CLIENT IDENTITY &amp; DELIVERABLES
            </div>
          </div>

          <p className="font-sans text-base italic text-neutral-800 mb-3">
            &ldquo;{currentProject.tagline}&rdquo;
          </p>

          <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed mb-6 font-light">
            {currentProject.description}
          </p>

          {/* EXACT SERVICES DELIVERED (From user brief) */}
          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E4E0D6] mb-6">
            <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-2.5">
              SERVICES DELIVERED FOR {currentProject.name.toUpperCase()}
            </div>
            <div className="flex flex-wrap gap-2">
              {currentProject.services.map((service, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-white border border-[#D5D0C5] text-neutral-800 font-medium"
                >
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>{service}</span>
                </span>
              ))}
            </div>
          </div>

          {/* If Big Bars: Show 9-Slide Deck */}
          {selectedId === "big-bars" && slides.length > 0 && (
            <div className="mb-6 p-4 rounded-xl bg-[#111111] text-white border border-neutral-800">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-neutral-200">
                  <Presentation className="w-4 h-4 text-[#E0533C]" />
                  <span>MASTER PITCH DECK // 9 COMPLETE SLIDES</span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-neutral-400 mr-1">
                    SLIDE {slideIndex + 1} / {slides.length}
                  </span>
                  <button
                    onClick={() => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                    className="p-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)}
                    className="p-1.5 rounded bg-white hover:bg-neutral-200 text-black font-semibold"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                onClick={() => setLightboxImage({
                  src: slides[slideIndex].image,
                  title: slides[slideIndex].title,
                  caption: slides[slideIndex].caption,
                })}
                className="relative aspect-16/9 w-full rounded-lg overflow-hidden bg-neutral-950 cursor-pointer group"
              >
                <Image
                  src={slides[slideIndex].image}
                  alt={slides[slideIndex].title}
                  fill
                  className="object-contain group-hover:scale-101 transition-transform"
                  sizes="(max-width: 1000px) 100vw, 920px"
                />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 hover:bg-black text-white px-2.5 py-1 rounded-md text-[11px] font-mono flex items-center gap-1.5 shadow-md">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge</span>
                </div>
                <div className="absolute bottom-0 inset-x-0 bg-black/80 p-3 text-white flex items-center justify-between text-xs font-mono">
                  <span>{slides[slideIndex].title}: {slides[slideIndex].caption}</span>
                  <span className="text-neutral-400">{slideIndex + 1} of 9</span>
                </div>
              </div>
            </div>
          )}

          {/* Lightbox for Enlargeable Slide / Image */}
          {lightboxImage && (
            <div
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 z-60 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            >
              {/* Prominent Fixed Close Button in Top-Right */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxImage(null);
                }}
                className="fixed top-5 right-5 z-70 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white hover:text-white transition-all shadow-xl border border-white/20 flex items-center justify-center cursor-pointer group"
                aria-label="Close image lightbox"
              >
                <X className="w-6 h-6 stroke-[2.5] group-hover:scale-110 transition-transform" />
              </button>

              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-5xl w-full max-h-[88vh] flex flex-col items-center justify-center"
              >
                <div className="relative w-full h-[70vh] sm:h-[76vh]">
                  <Image
                    src={lightboxImage.src}
                    alt={lightboxImage.title}
                    fill
                    className="object-contain"
                    sizes="1200px"
                    priority
                  />
                </div>
                <div className="mt-3 text-center text-white font-mono text-xs max-w-xl bg-black/60 px-4 py-2 rounded-lg border border-white/10">
                  <strong className="text-neutral-200">{lightboxImage.title}</strong>
                  <span className="text-neutral-400 block mt-0.5">{lightboxImage.caption}</span>
                </div>
              </div>
            </div>
          )}

          {/* Narrative Breakdown */}
          {currentProject.narrative && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4E0D6]">
                <span className="font-mono text-[10px] uppercase font-bold text-rose-700 block mb-1">
                  THE CHALLENGE
                </span>
                <p className="text-xs text-neutral-700 font-sans leading-relaxed">
                  {currentProject.narrative.challenge}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4E0D6]">
                <span className="font-mono text-[10px] uppercase font-bold text-blue-700 block mb-1">
                  STRATEGIC SOLUTION
                </span>
                <p className="text-xs text-neutral-700 font-sans leading-relaxed">
                  {currentProject.narrative.solution}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4E0D6]">
                <span className="font-mono text-[10px] uppercase font-bold text-emerald-700 block mb-1">
                  IMPACT &amp; OUTCOME
                </span>
                <p className="text-xs text-neutral-700 font-sans leading-relaxed">
                  {currentProject.narrative.impact}
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
          <span className="font-mono text-xs text-neutral-500">
            LucidMediax Client Archive · All 10 Brand Engagements Active
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-neutral-900 text-white font-mono text-xs hover:bg-neutral-800 transition-colors shadow-xs"
          >
            Close Client Archive
          </button>
        </div>

      </div>
    </div>
  );
}
