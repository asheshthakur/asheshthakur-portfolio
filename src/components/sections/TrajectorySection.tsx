"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  MapPin, 
  Calendar, 
  ArrowUpRight, 
  Compass, 
  Camera, 
  X,
  Maximize2
} from "lucide-react";
import { trajectoryMilestones, galleryPhotos, GalleryPhoto } from "@/data/trajectory";

export function TrajectorySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section id="trajectory" className="relative py-20 md:py-28 border-b border-[#E8E5DF] bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E8E5DF]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-200 text-neutral-900 text-[10px] font-mono tracking-wider uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-900" />
              <span>THE TRAJECTORY // CHRONOLOGY &amp; DISCIPLINE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#141414] tracking-tight">
              Evolution of an Operator
            </h2>
            <p className="mt-2 font-mono text-xs sm:text-sm text-neutral-500 uppercase tracking-wider">
              From Teenage Creator to Agency Founder, to Dubai Enterprise AI GTM
            </p>
          </div>

          <div className="text-xs font-mono text-neutral-500 max-w-xs text-left md:text-right">
            Every chapter builds on the previous: video editing gave visual taste, agency taught business survival, and Dubai scaled strategic systems.
          </div>
        </div>

        {/* Milestone Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-12">
          {trajectoryMilestones.map((m, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-[#E5E2DA] shadow-xs flex flex-col justify-between group hover:border-neutral-900 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-neutral-100">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-neutral-100 text-neutral-800">
                    {m.era}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-400">
                    PHASE 0{idx + 1}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-500 mb-2">
                  <MapPin className="w-3 h-3 text-neutral-400" />
                  <span>{m.location}</span>
                </div>

                <h3 className="font-serif text-xl font-bold text-neutral-900 mb-1">
                  {m.title}
                </h3>
                <p className="font-mono text-[11px] text-neutral-500 mb-4">
                  {m.role}
                </p>

                <p className="text-xs text-neutral-600 leading-relaxed mb-6 font-light">
                  {m.summary}
                </p>
              </div>

              <div>
                {/* Skills tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {m.skills.map((s, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#FAF8F5] border border-[#ECE9E2] text-neutral-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Bottom takeaway */}
                <div className="pt-3 border-t border-neutral-100 text-[11px] font-mono text-neutral-700 bg-stone-50 p-2.5 rounded-lg border border-stone-200/60">
                  <span className="text-neutral-400 uppercase text-[9px] block">CORE LESSON:</span>
                  &ldquo;{m.takeaway}&rdquo;
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Photo Gallery */}
        <div className="mt-16 pt-10 border-t border-[#E8E5DF]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-1">
                <Camera className="w-3.5 h-3.5 text-neutral-600" />
                <span>ENVIRONMENT &amp; EDITORIAL ARCHIVE</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900">
                Behind the Work: Moments &amp; Environments
              </h3>
            </div>
            <span className="font-mono text-xs text-neutral-500 hidden sm:inline">
              Click any photograph to inspect details
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="bg-white p-3 rounded-2xl border border-[#E5E2DA] shadow-xs group cursor-pointer hover:border-neutral-900 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-neutral-900 mb-3">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    className="object-cover group-hover:scale-103 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs bg-white/20 backdrop-blur-xs px-2.5 py-1 rounded-full">
                      <Maximize2 className="w-3 h-3" />
                      <span>Inspect Frame</span>
                    </span>
                  </div>
                </div>

                <div className="px-1 py-1">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-1">
                    <span>{photo.location}</span>
                    <span>{photo.year}</span>
                  </div>
                  <h4 className="font-serif text-lg font-bold text-neutral-900 group-hover:text-blue-700 transition-colors">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-neutral-600 font-light mt-1 line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Photo */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl p-4 sm:p-6 shadow-2xl relative animate-fadeIn border border-[#E5E2DA]">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-neutral-700 transition-colors shadow-sm"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-3/4 w-full rounded-xl overflow-hidden bg-neutral-950 mb-4">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                fill
                className="object-contain"
                sizes="600px"
              />
            </div>

            <div className="px-2">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-1">
                <span>{selectedPhoto.location}</span>
                <span>{selectedPhoto.year}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-neutral-900">
                {selectedPhoto.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 font-mono leading-relaxed">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
