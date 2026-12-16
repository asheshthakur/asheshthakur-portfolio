"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/data/profile";
import { trajectoryMilestones, galleryPhotos, GalleryPhoto } from "@/data/trajectory";
import { MapPin, ArrowRight, Check, X, Camera } from "lucide-react";
import { Reveal } from "@/components/canvas/Reveal";

gsap.registerPlugin(ScrollTrigger);

export function AboutNotebook() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const lucyFrameRef = useRef<HTMLDivElement>(null);
  const lucyImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (lucyFrameRef.current && lucyImgRef.current) {
        gsap.fromTo(
          lucyFrameRef.current,
          { clipPath: "inset(14% 0% 14% 0% round 12px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: lucyFrameRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          lucyImgRef.current,
          { scale: 1.14 },
          {
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: lucyFrameRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  React.useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPhoto(null);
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
  }, [selectedPhoto]);

  return (
    <section id="about" className="relative py-20 desk-surface border-t border-[#DDD8CE] overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal>
          <div className="flex items-center justify-between gap-4 pb-8 mb-4 border-b border-[#DCD6C8]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-semibold mb-1">
                THE OPEN NOTEBOOK // PERSONAL ARCHIVE
              </div>
              <h2 className="text-4xl sm:text-5xl font-sans font-black tracking-tight text-[#111111]">
                About &amp; Trajectory
              </h2>
            </div>

            <div className="hidden md:flex items-center gap-2 text-right font-handwriting text-2xl text-neutral-600 rotate-1">
              <span>Same guy. Different projects.</span>
            </div>
          </div>
        </Reveal>

        {/* Top Grid: Open Notebook Bio Left + Evolution Timeline Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start my-8">
          
          {/* Left Column: Notebook Page with Portrait & Bio (6 cols) */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#DDD8CE] shadow-lg relative">
            
            {/* Masking tape top accent */}
            <div className="absolute -top-3 left-10 w-24 h-5 masking-tape transform -rotate-1 z-10" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 mb-6 border-b border-neutral-100">
              <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-neutral-900 shrink-0 border-2 border-white shadow-md rotate-[-2deg]">
                <Image
                  src="/assets/personal/polaroid-ashesh.jpg"
                  alt="Ashesh Thakur"
                  fill
                  className="object-cover object-top"
                  sizes="100px"
                />
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-sans font-bold text-neutral-900">
                  Ashesh Thakur
                </h3>
                <p className="font-mono text-xs text-[#E0533C] font-semibold uppercase tracking-wider mt-0.5">
                  Creative Growth &amp; GTM Operator
                </p>
                <p className="font-handwriting text-xl text-neutral-600 mt-1">
                  &ldquo;Give me a problem. I&rsquo;ll figure it out.&rdquo;
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-neutral-700 font-sans leading-relaxed">
              {profile.bioFull.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Core Capabilities & Skills Chips */}
            <div className="mt-8 pt-6 border-t border-neutral-100">
              <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-3">
                CORE CAPABILITIES &amp; SOFTWARE STACK (24)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {profile.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded text-[11px] font-mono bg-[#FAF8F5] border border-[#E0DDD5] text-neutral-800 hover:border-neutral-900 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Evolution Timeline (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-semibold mb-2 px-1">
              THE CAREER PROGRESSION // OPERATIONAL CHAPTERS
            </div>

            {trajectoryMilestones.map((m, idx) => (
              <Reveal key={idx} delay={idx * 50}>
                <div
                  className="bg-white p-5 sm:p-6 rounded-xl border border-[#DDD8CE] shadow-sm hover:shadow-md transition-shadow relative group"
                >
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-neutral-100">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#111111] text-white">
                      {m.era}
                    </span>
                    <span className="font-sans font-bold text-base text-neutral-900">
                      {m.title}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-neutral-400">
                    {m.location}
                  </span>
                </div>

                <div className="font-mono text-xs text-neutral-500 font-medium mb-2">
                  {m.role}
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4 font-light">
                  {m.summary}
                </p>

                <div className="bg-[#FAF8F5] p-2.5 rounded-lg border border-[#E8E4DA] text-[11px] font-mono text-neutral-700 flex items-start gap-2">
                  <span className="text-[#E0533C] font-bold">&rarr;</span>
                  <span><strong>Takeaway:</strong> &ldquo;{m.takeaway}&rdquo;</span>
                </div>
              </div>
              </Reveal>
            ))}
          </div>

        </div>

        {/* Bottom Section: The Inspiration Behind LucidMediax */}
        <div className="mt-14 pt-10 border-t border-[#DDD8CE]">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#E0533C]" />
                <h3 className="font-sans font-bold text-xl text-neutral-900">
                  The Story Behind LucidMediax
                </h3>
              </div>
              <span className="font-mono text-xs text-neutral-500 uppercase tracking-wider">
                PERSONAL NOTE // LUCY
              </span>
            </div>
          </Reveal>

          {galleryPhotos[0] && (
            <Reveal delay={70}>
              <div className="bg-white p-5 sm:p-8 rounded-2xl border border-[#DDD8CE] shadow-md relative">
                <div className="absolute -top-3 right-12 w-24 h-5 masking-tape transform rotate-1 z-10" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Large Feature Image */}
                  <div
                    onClick={() => setSelectedPhoto(galleryPhotos[0])}
                    data-cursor="OPEN IMAGE"
                    className="lg:col-span-5 group cursor-pointer"
                  >
                    <div
                      ref={lucyFrameRef}
                      className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-xl overflow-hidden bg-neutral-100 border border-[#E8E4DA] shadow-sm"
                    >
                      <div ref={lucyImgRef} className="relative w-full h-full">
                        <Image
                          src={galleryPhotos[0].src}
                          alt={galleryPhotos[0].title}
                          fill
                          className="object-cover object-center group-hover:scale-102 transition-transform duration-500 ease-out"
                          sizes="(max-width: 1024px) 100vw, 460px"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Story & Metadata */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-neutral-500">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#DDD8CE] font-semibold text-neutral-800">
                        {galleryPhotos[0].location}
                      </span>
                      <span>·</span>
                      <span className="text-[#E0533C] font-semibold">
                        {galleryPhotos[0].year}
                      </span>
                    </div>

                    <h4 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
                      {galleryPhotos[0].title}
                    </h4>

                    <p className="text-sm sm:text-base text-neutral-700 font-sans leading-relaxed">
                      Lucy came into our lives on May 28, 2017, when she was three months old, and stayed with us until March 9, 2025. She was my constant partner through every high and low, and the heart of our family.
                    </p>

                    <p className="text-sm sm:text-base text-neutral-700 font-sans leading-relaxed">
                      Before any medical test caught it, she refused to leave my father&rsquo;s side, sensing something was wrong until we pushed for repeated tests and discovered his cancer early enough for him to survive. When I started my agency, I named <strong className="font-semibold text-neutral-900">LucidMediax</strong> after her so her name and what she meant to us would live on in everything I build.
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedPhoto(galleryPhotos[0])}
                        className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-neutral-800 hover:text-[#E0533C] transition-colors cursor-pointer"
                      >
                        <span>View Full Photograph</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div 
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 modal-scroll-container overscroll-contain"
          onClick={() => setSelectedPhoto(null)}
        >
          {/* Prominent Fixed Close Button */}
          <button
            onClick={() => setSelectedPhoto(null)}
            className="fixed top-5 right-5 z-70 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 shadow-2xl transition-all hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          <div 
            className="bg-white max-w-lg w-full p-5 rounded-2xl relative shadow-2xl animate-fadeIn border border-neutral-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-neutral-900 mb-4">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                fill
                className="object-contain"
                sizes="500px"
              />
            </div>

            <div className="font-mono text-xs text-neutral-400 mb-1">
              LOCATION: <span className="text-neutral-900 font-bold">{selectedPhoto.location}</span> · {selectedPhoto.year}
            </div>
            <h3 className="font-sans text-xl font-bold text-neutral-900">
              {selectedPhoto.title}
            </h3>
            <p className="text-xs text-neutral-600 mt-2 font-mono leading-relaxed">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
