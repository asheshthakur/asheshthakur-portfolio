"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, Sliders, Check, ExternalLink, Maximize2 } from "lucide-react";
import { creatorData } from "@/data/creator";

export function CreatorModal({ onClose }: { onClose: () => void }) {
  const [activeAsset, setActiveAsset] = useState<number>(0);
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
        className="bg-[#FAF8F5] w-full max-w-4xl rounded-2xl p-5 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto overscroll-contain relative border border-[#DDD8CE] modal-scroll-container my-auto"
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

        {/* Creator Header */}
        <div className="pb-6 mb-6 border-b border-neutral-200">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-red-100 border border-red-200 text-red-800 text-[10px] font-mono tracking-wider uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            <span>THE CREATOR SANDBOX // @ASHNETR &amp; @SIMPLYASHNETR</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-sans font-black text-neutral-900 tracking-tight">
            Understanding Attention from Within
          </h2>

          <p className="font-mono text-xs text-neutral-500 uppercase tracking-wider mt-1">
            23,000+ Audience · 760K+ Views · ₹400K+ Sponsorships · Zero Ad Spend
          </p>

          <div className="mt-4 p-4 rounded-xl bg-white border border-[#E2DDD3] shadow-xs">
            <p className="text-xs sm:text-sm font-sans italic text-neutral-800 leading-relaxed">
              &ldquo;{creatorData.story}&rdquo;
            </p>
          </div>

          {/* Creator Channels & Handles */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {creatorData.channels.map((ch, idx) => (
              <a
                key={idx}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2DDD3] hover:border-neutral-900 text-xs font-mono text-neutral-800 transition-colors shadow-2xs group"
              >
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
                  {ch.platform}
                </span>
                <span className="font-semibold text-neutral-900 group-hover:text-[#E0533C] transition-colors">
                  {ch.handle}
                </span>
                <ExternalLink className="w-3 h-3 text-neutral-400 group-hover:text-neutral-900 transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* 5 Real Creator Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-6">
          {creatorData.stats.map((s, idx) => (
            <div key={idx} className="p-3 bg-white rounded-xl border border-[#E2DDD3]">
              <div className="font-sans font-bold text-xl text-neutral-900">
                {s.metric}
              </div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-600 font-semibold mt-0.5">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Stage for Visual Artifacts (OBS Setup & Thumbnail Case) */}
        <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#E2DDD3] mb-6">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-100">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-800">
              PROOF ARTIFACT // {creatorData.assets[activeAsset].title}
            </span>

            <div className="flex gap-2 font-mono text-xs">
              {creatorData.assets.map((ast, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveAsset(idx)}
                  className={`px-3 py-1 rounded-lg text-[11px] uppercase transition-all ${
                    activeAsset === idx
                      ? "bg-neutral-900 text-white font-semibold"
                      : "bg-neutral-100 hover:bg-neutral-200 text-neutral-700"
                  }`}
                >
                  {ast.type.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div
            onClick={() => setLightboxImage({
              src: creatorData.assets[activeAsset].path,
              title: creatorData.assets[activeAsset].title,
              caption: creatorData.assets[activeAsset].caption,
            })}
            className="relative aspect-16/10 w-full rounded-lg overflow-hidden bg-neutral-950 mb-3 border border-neutral-200 cursor-pointer group"
          >
            <Image
              src={creatorData.assets[activeAsset].path}
              alt={creatorData.assets[activeAsset].title}
              fill
              className="object-contain group-hover:scale-101 transition-transform"
              sizes="(max-width: 900px) 100vw, 850px"
            />
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 hover:bg-black text-white px-2.5 py-1 rounded-md text-[11px] font-mono flex items-center gap-1.5 shadow-md">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Enlarge</span>
            </div>
          </div>

          <p className="font-mono text-xs text-neutral-600 bg-[#FAF8F5] p-2.5 rounded-lg border border-[#E8E4DA]">
            {creatorData.assets[activeAsset].caption}
          </p>
        </div>

        {/* Lightbox for Enlargeable Creator Image */}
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

        {/* 3 Strategic GTM Translations */}
        <div className="space-y-3 mb-6">
          <div className="font-mono text-xs uppercase tracking-widest text-neutral-800 font-bold">
            HOW CREATOR PSYCHOLOGY POWERS B2B GTM
          </div>
          {creatorData.learnings.map((l, idx) => (
            <div key={idx} className="p-4 bg-white rounded-xl border border-[#E2DDD3]">
              <div className="flex items-center gap-2 font-sans font-bold text-sm text-neutral-900 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#E0533C]" />
                <span>{l.title}</span>
              </div>
              <p className="text-xs text-neutral-600 mb-2 leading-relaxed font-sans font-light">
                {l.insight}
              </p>
              <div className="font-mono text-xs text-neutral-800 bg-[#FAF8F5] p-2 rounded border border-[#E8E4DA]">
                <strong className="text-neutral-900">GTM Application:</strong> {l.gtmApplication}
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-neutral-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-neutral-900 text-white font-mono text-xs hover:bg-neutral-800 transition-colors shadow-xs"
          >
            Close Creator Breakdown
          </button>
        </div>

      </div>
    </div>
  );
}
